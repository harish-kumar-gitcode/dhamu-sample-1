import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { role, passcode } = await req.json();

    if (role === "admin") {
      const expected = process.env.ADMIN_PASSCODE || "dhamu2026";
      if (passcode === expected) {
        return NextResponse.json({ authorized: true });
      }
    }

    if (role === "master") {
      const expected = process.env.MASTER_PASSCODE || "vault_master_9x";
      if (passcode === expected) {
        return NextResponse.json({ authorized: true });
      }
    }

    return NextResponse.json({ authorized: false, error: "Invalid passcode" }, { status: 401 });
  } catch {
    return NextResponse.json({ authorized: false, error: "Bad request" }, { status: 400 });
  }
}
