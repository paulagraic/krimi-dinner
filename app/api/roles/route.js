import { NextResponse } from "next/server";
import { ROLES, publicRoleCard, activeRoleIds, TITLE, SUBTITLE, TEASER } from "@/lib/story";
import { getPlayerCount, takenRoleIds, getPhase } from "@/lib/game";

export const dynamic = "force-dynamic";

export async function GET() {
  const [count, taken, phase] = await Promise.all([getPlayerCount(), takenRoleIds(), getPhase()]);
  const active = activeRoleIds(count);
  const roles = ROLES.filter((r) => active.includes(r.id)).map((r) => ({ ...publicRoleCard(r), taken: taken.has(r.id) }));
  return NextResponse.json({ title: TITLE, subtitle: SUBTITLE, teaser: TEASER, count, phase, roles });
}
