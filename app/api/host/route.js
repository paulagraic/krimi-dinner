import { NextResponse } from "next/server";
import { ROLES, PHASES, activeRoleIds, publicRoleCard } from "@/lib/story";
import {
  checkPin, usingDefaultPin, getPhase, setPhase, getPlayerCount, setPlayerCount,
  listPlayers, removePlayer, resetGame, getVotes, ringBell, getBell,
} from "@/lib/game";
import { PLAYERS, HOST, BELL_PRESETS } from "@/lib/config";
import { hasDb } from "@/lib/store";

export const dynamic = "force-dynamic";

async function state() {
  const [phase, count, players, votes, bell] = await Promise.all([getPhase(), getPlayerCount(), listPlayers(), getVotes(), getBell()]);
  const active = activeRoleIds(count);
  const roles = ROLES.filter((r) => active.includes(r.id)).map((r) => ({
    ...publicRoleCard(r),
    player: players.find((p) => p.roleId === r.id) || null,
  }));
  const tally = {};
  Object.values(votes).forEach((v) => (tally[v] = (tally[v] || 0) + 1));
  return {
    phase, count, phases: PHASES, roles,
    players: players.sort((a, b) => a.joinedAt - b.joinedAt),
    votesCast: Object.keys(votes).length,
    tally: phase >= 5 ? tally : null,
    hasDb, usingDefaultPin, bell, host: HOST, bellPresets: BELL_PRESETS,
    missing: PLAYERS.filter((n) => !players.some((p) => p.name.toLowerCase() === n.toLowerCase())),
  };
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (!checkPin(body.pin)) return NextResponse.json({ error: "Falsche PIN." }, { status: 401 });
  switch (body.action) {
    case "setPhase": await setPhase(body.phase); break;
    case "setCount": await setPlayerCount(body.count); break;
    case "remove": await removePlayer(body.token); break;
    case "reset": await resetGame(); break;
    case "bell": await ringBell(body.msg); break;
  }
  return NextResponse.json(await state());
}
