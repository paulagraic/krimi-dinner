import { NextResponse } from "next/server";
import { vote } from "@/lib/game";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { token, roleId } = await req.json();
    await vote(token, roleId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
