import { NextResponse } from "next/server";
import { ROLES, PHASES, activeRoleIds, publicRoleCard, VICTIM, solutionFor, roundIntro, shortName } from "@/lib/story";
import {
  checkPin, usingDefaultPin, getPhase, setPhase, getPlayerCount,
  listPlayers, unlockPlayer, resetGame, getVotes, ringBell, getBell, getKiller,
} from "@/lib/game";
import { PLAYERS, HOST, BELL_PRESETS } from "@/lib/config";
import { hasDb } from "@/lib/store";

export const dynamic = "force-dynamic";

async function state() {
  const [phase, count, players, votes, bell, killer] = await Promise.all([getPhase(), getPlayerCount(), listPlayers(), getVotes(), getBell(), getKiller()]);
  const active = activeRoleIds(count);
  const roles = ROLES.filter((r) => active.includes(r.id)).map((r) => ({
    ...publicRoleCard(r),
    player: players.find((p) => p.roleId === r.id) || null,
  }));
  const names = Object.fromEntries(ROLES.map((r) => {
    const p = players.find((x) => x.roleId === r.id);
    return [r.id, p ? `${shortName(r)} (${p.name})` : shortName(r)];
  }));
  const tally = {};
  Object.values(votes).forEach((v) => (tally[v] = (tally[v] || 0) + 1));
  return {
    phase, count, phases: PHASES, roles,
    players,
    votesCast: Object.keys(votes).length,
    tally: phase >= 5 ? tally : null,
    hasDb, usingDefaultPin, victim: VICTIM,
    intros: [1, 2, 3, 4, 5].filter((p) => p <= Math.max(1, phase)).map((p) => roundIntro(p, killer, names)),
    solution: phase >= 5 ? solutionFor(killer) : null, bell, host: HOST, bellPresets: BELL_PRESETS,
    missing: players.filter((p) => !p.joined).map((p) => p.name),
  };
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  if (!checkPin(body.pin)) return NextResponse.json({ error: "Falsche PIN." }, { status: 401 });
  switch (body.action) {
    case "setPhase": await setPhase(body.phase); break;
    case "unlock": await unlockPlayer(body.token); break;
    case "reset": await resetGame(); break;
    case "bell": await ringBell(body.msg); break;
  }
  return NextResponse.json(await state());
}
