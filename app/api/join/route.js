import { NextResponse } from "next/server";
import { join } from "@/lib/game";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { name, roleId } = await req.json();
    return NextResponse.json(await join(name, roleId));
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
