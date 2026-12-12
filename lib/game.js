import { createHmac } from "crypto";
import * as db from "./store";
import { ROLE_BY_ID, activeRoleIds, KILLER_IDS } from "./story";
import { PLAYERS, GENDER, NEVER_KILLER } from "./config";

// ---------------------------------------------------------------------------
// Rollenverteilung: zufällig, aber fest aus einem Seed berechnet. Dadurch hängt
// ein Dossier nie vom Speicher ab – wer seinen Link hat, sieht immer seine Rolle.
// ---------------------------------------------------------------------------

const SECRET = process.env.LINK_SECRET || process.env.HOST_PIN || "krimi-dev";
const nameKey = (n) => `name:${String(n).trim().toLowerCase()}`;
const slug = (n) => String(n).trim().toLowerCase();

function sign(s) {
  return createHmac("sha256", SECRET).update(s).digest("base64url").slice(0, 12);
}
export function tokenFor(name) {
  return `${slug(name)}-${sign(slug(name))}`;
}
function nameFromToken(token) {
  const m = /^(.+)-([A-Za-z0-9_-]{12})$/.exec(String(token || ""));
  if (!m || sign(m[1]) !== m[2]) return null;
  return PLAYERS.find((p) => slug(p) === m[1]) || null;
}

function rng(seedStr) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function getSeed() {
  return String((await db.get("seed")) ?? process.env.ROLE_SEED ?? "weihnachten");
}

function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Frauen bekommen Frauenrollen, Männer Männerrollen – innerhalb davon zufällig.
// Passen die Zahlen nicht zusammen, wird komplett zufällig verteilt.
async function assignment() {
  const roles = activeRoleIds(PLAYERS.length);
  const rand = rng(await getSeed());
  const byGender = (g) => ({
    players: PLAYERS.filter((p) => GENDER[p] === g),
    roles: roles.filter((r) => ROLE_BY_ID[r].gender === g),
  });
  const w = byGender("w"), m = byGender("m");
  if (w.players.length === w.roles.length && m.players.length === m.roles.length) {
    const out = {};
    for (const grp of [w, m]) {
      const sh = shuffle(grp.roles, rand);
      grp.players.forEach((p, i) => (out[p] = sh[i]));
    }
    return out;
  }
  const sh = shuffle(roles, rand);
  return Object.fromEntries(PLAYERS.map((p, i) => [p, sh[i]]));
}

// Der Täter hängt ebenfalls nur vom Seed ab – neu mischen = neuer Täter.
// Nur Rollen, die im Spiel sind und nicht von NEVER_KILLER gespielt werden.
export async function getKiller() {
  const map = await assignment();
  const excluded = new Set(NEVER_KILLER.map((n) => map[n]));
  const inPlay = new Set(Object.values(map));
  const pool = KILLER_IDS.filter((k) => inPlay.has(k) && !excluded.has(k));
  const rand = rng("killer:" + (await getSeed()));
  rand();
  const list = pool.length ? pool : KILLER_IDS;
  return list[Math.floor(rand() * list.length)];
}

// ---------------------------------------------------------------------------

export async function getPhase() {
  return Number((await db.get("phase")) ?? 0);
}
export async function setPhase(p) {
  await db.set("phase", Math.max(0, Math.min(5, Number(p) || 0)));
}
export async function getPlayerCount() {
  return PLAYERS.length;
}

export async function listPlayers() {
  const map = await assignment();
  const joined = await Promise.all(PLAYERS.map((p) => db.get(nameKey(p))));
  return PLAYERS.map((name, i) => ({
    token: tokenFor(name),
    name,
    roleId: map[name],
    joined: !!joined[i],
    joinedAt: Number(joined[i]) || 0,
  }));
}

export async function getPlayer(token) {
  const name = nameFromToken(token);
  if (!name) return null;
  const map = await assignment();
  return { token, name, roleId: map[name] };
}

export async function takenRoleIds() {
  return new Set(Object.values(await assignment()));
}

export async function join(name) {
  name = String(name || "").trim();
  const listed = PLAYERS.find((p) => p.toLowerCase() === name.toLowerCase());
  if (!listed) throw new Error("Dieser Name steht nicht auf der Gästeliste.");
  if (!(await db.setNX(nameKey(listed), Date.now())))
    throw new Error(`${listed} hat schon ein Dossier. Falls der Link weg ist: Alice fragen.`);
  const map = await assignment();
  return { token: tokenFor(listed), roleId: map[listed] };
}

// Gibt einen Namen wieder frei (z. B. falls jemand sich verklickt hat).
export async function unlockPlayer(token) {
  const name = nameFromToken(token);
  if (name) await db.del(nameKey(name));
}

// Neues Spiel: alles zurücksetzen und die Rollen neu mischen.
export async function resetGame() {
  await db.del("votes", "phase", "bell", ...PLAYERS.map(nameKey));
  await db.set("seed", `${Date.now()}-${Math.random()}`);
}

export async function vote(token, roleId) {
  if ((await getPhase()) !== 4) throw new Error("Die Abstimmung ist gerade nicht offen.");
  const p = await getPlayer(token);
  if (!p) throw new Error("Unbekannter Spieler.");
  if (!ROLE_BY_ID[roleId]) throw new Error("Unbekannte Rolle.");
  await db.hset("votes", p.name, roleId);
}

export async function getVotes() {
  return await db.hgetall("votes");
}
export async function myVote(token) {
  const name = nameFromToken(token);
  return name ? await db.hget("votes", name) : null;
}

export async function ringBell(msg) {
  msg = String(msg || "").trim().slice(0, 140);
  if (msg) await db.set("bell", { msg, ts: Date.now() });
}
export async function getBell() {
  return (await db.get("bell")) || null;
}

export function checkPin(pin) {
  const expected = process.env.HOST_PIN || "krimi";
  return typeof pin === "string" && pin === expected;
}
export const usingDefaultPin = !process.env.HOST_PIN;
