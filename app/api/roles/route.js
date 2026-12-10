import { NextResponse } from "next/server";
import { TITLE, SUBTITLE, TEASER, PROLOG, VICTIM } from "@/lib/story";
import { listPlayers, getPhase } from "@/lib/game";
import { PLAYERS, HOST } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const [players, phase] = await Promise.all([listPlayers(), getPhase()]);
  const joined = new Set(players.filter((p) => p.joined).map((p) => p.name.toLowerCase()));
  return NextResponse.json({
    title: TITLE, subtitle: SUBTITLE, teaser: TEASER, prolog: PROLOG, victim: VICTIM, phase, host: HOST,
    guests: PLAYERS.map((name) => ({ name, joined: joined.has(name.toLowerCase()) })),
  });
}
