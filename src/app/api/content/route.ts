import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { SiteContent } from "@/models/SiteContent";
import { DEFAULT_SITE_CONTENT, SiteContentData } from "@/lib/defaultContent";

let memoryContent: SiteContentData = { ...DEFAULT_SITE_CONTENT };

export async function GET() {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json(memoryContent);
    }

    let content = await SiteContent.findOne().lean();
    if (!content) {
      content = await SiteContent.create(DEFAULT_SITE_CONTENT);
    }
    return NextResponse.json(content);
  } catch (err) {
    console.error("[GET /api/content]", err);
    return NextResponse.json(DEFAULT_SITE_CONTENT);
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const db = await connectDB();

    if (!db) {
      memoryContent = { ...memoryContent, ...body };
      return NextResponse.json(memoryContent);
    }

    let content = await SiteContent.findOne();
    if (!content) {
      content = await SiteContent.create({ ...DEFAULT_SITE_CONTENT, ...body });
    } else {
      Object.assign(content, body);
      await content.save();
    }
    return NextResponse.json(content);
  } catch (err) {
    console.error("[PUT /api/content]", err);
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
