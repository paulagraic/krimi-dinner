import { NextResponse } from "next/server";
import { buildPlayerView, ROLES, publicRoleCard } from "@/lib/story";
import { getPlayer, getPhase, takenRoleIds, getVotes, listPlayers, getBell, myVote, getKiller } from "@/lib/game";
import { HOST, isHost } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const token = new URL(req.url).searchParams.get("t");
  const player = await getPlayer(token);
  if (!player) return NextResponse.json({ error: "Dieses Dossier gibt es nicht (mehr)." }, { status: 404 });
  const [phase, taken, bell, killer] = await Promise.all([getPhase(), takenRoleIds(), getBell(), getKiller()]);
  const view = buildPlayerView(player.roleId, phase, taken.has("aunt"), killer);
  const out = { player: { name: player.name, roleId: player.roleId, isHost: isHost(player.name) }, host: HOST, bell, ...view };
  {
    // Wer spielt wen – damit man am Tisch weiß, wer wer ist.
    const players = await listPlayers();
    out.cast = ROLES.filter((r) => taken.has(r.id)).map((r) => ({
      ...publicRoleCard(r),
      playedBy: players.find((p) => p.roleId === r.id)?.name,
    }));
  }
  if (phase >= 4) {
    const votes = await getVotes();
    out.myVote = (await myVote(token)) ?? null;
    if (phase >= 5) {
      const tally = {};
      Object.values(votes).forEach((v) => (tally[v] = (tally[v] || 0) + 1));
      out.tally = tally;
    }
  }
  return NextResponse.json(out);
}
