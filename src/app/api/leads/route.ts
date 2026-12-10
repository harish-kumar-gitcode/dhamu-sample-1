import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";

// In-memory fallback when MONGODB_URI is not configured yet
const memoryLeads: Array<Record<string, unknown>> = [];

export async function GET() {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json(memoryLeads);
    }
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(leads);
  } catch (err) {
    console.error("[GET /api/leads]", err);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = await connectDB();

    if (!db) {
      const mock = {
        _id: `local_${Date.now()}`,
        ...body,
        status: "New",
        createdAt: new Date().toISOString(),
      };
      memoryLeads.unshift(mock);
      return NextResponse.json(mock, { status: 201 });
    }

    const lead = await Lead.create(body);
    return NextResponse.json(lead, { status: 201 });
  } catch (err) {
    console.error("[POST /api/leads]", err);
    return NextResponse.json({ error: "Failed to save booking" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status, notes } = await req.json();
    const db = await connectDB();

    if (!db) {
      const item = memoryLeads.find((l) => l._id === id);
      if (item) {
        if (status) item.status = status;
        if (notes !== undefined) item.notes = notes;
      }
      return NextResponse.json(item || { ok: true });
    }

    const update: Record<string, unknown> = {};
    if (status) update.status = status;
    if (notes !== undefined) update.notes = notes;

    const updated = await Lead.findByIdAndUpdate(id, update, { new: true });
    return NextResponse.json(updated);
  } catch (err) {
    console.error("[PATCH /api/leads]", err);
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    const db = await connectDB();

    if (!db) {
      const idx = memoryLeads.findIndex((l) => l._id === id);
      if (idx !== -1) memoryLeads.splice(idx, 1);
      return NextResponse.json({ deleted: true });
    }

    await Lead.findByIdAndDelete(id);
    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error("[DELETE /api/leads]", err);
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}
