import { randomBytes } from "crypto";
import * as db from "./store";
import { ROLES, ROLE_BY_ID, activeRoleIds } from "./story";

export async function getPhase() {
  return Number((await db.get("phase")) ?? 0);
}
export async function setPhase(p) {
  await db.set("phase", Math.max(0, Math.min(5, Number(p) || 0)));
}
export async function getPlayerCount() {
  return Number((await db.get("count")) ?? 8);
}
export async function setPlayerCount(n) {
  await db.set("count", Number(n) === 7 ? 7 : 8);
}

export async function listPlayers() {
  const raw = await db.hgetall("players");
  return Object.entries(raw).map(([token, v]) => ({ token, ...(typeof v === "string" ? JSON.parse(v) : v) }));
}

export async function getPlayer(token) {
  if (!token) return null;
  const v = await db.hget("players", token);
  if (!v) return null;
  return { token, ...(typeof v === "string" ? JSON.parse(v) : v) };
}

export async function takenRoleIds() {
  return new Set((await listPlayers()).map((p) => p.roleId));
}

export async function join(name, wanted) {
  name = String(name || "").trim().slice(0, 40);
  if (!name) throw new Error("Bitte gib deinen Namen ein.");
  const count = await getPlayerCount();
  const active = activeRoleIds(count);
  const taken = await takenRoleIds();
  const token = randomBytes(12).toString("base64url");

  let candidates;
  if (wanted && wanted !== "random") {
    if (!active.includes(wanted)) throw new Error("Diese Rolle gibt es in dieser Runde nicht.");
    if (taken.has(wanted)) throw new Error("Diese Rolle ist leider schon vergeben.");
    candidates = [wanted];
  } else {
    const free = active.filter((id) => !taken.has(id));
    // Zufall: Pflichtrollen zuerst, die optionale Rolle erst ganz zum Schluss.
    const core = free.filter((id) => !ROLE_BY_ID[id].optional);
    candidates = (core.length ? core : free).sort(() => Math.random() - 0.5);
  }
  if (!candidates.length) throw new Error("Alle Rollen sind schon vergeben.");

  for (const roleId of candidates) {
    if (await db.setNX(`role:${roleId}`, token)) {
      await db.hset("players", token, { name, roleId, joinedAt: Date.now() });
      return { token, roleId };
    }
  }
  throw new Error("Die Rolle wurde gerade vergeben – bitte noch einmal versuchen.");
}

export async function removePlayer(token) {
  const p = await getPlayer(token);
  if (!p) return;
  await db.hdel("players", token);
  await db.hdel("votes", token);
  if ((await db.get(`role:${p.roleId}`)) === token) await db.del(`role:${p.roleId}`);
}

export async function resetGame() {
  await db.del("players", "votes", "phase", ...ROLES.map((r) => `role:${r.id}`));
}

export async function vote(token, roleId) {
  if ((await getPhase()) !== 4) throw new Error("Die Abstimmung ist gerade nicht offen.");
  const p = await getPlayer(token);
  if (!p) throw new Error("Unbekannter Spieler.");
  if (!ROLE_BY_ID[roleId]) throw new Error("Unbekannte Rolle.");
  await db.hset("votes", token, roleId);
}

export async function getVotes() {
  return await db.hgetall("votes");
}

export function checkPin(pin) {
  const expected = process.env.HOST_PIN || "krimi";
  return typeof pin === "string" && pin === expected;
}
export const usingDefaultPin = !process.env.HOST_PIN;
