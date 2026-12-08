// Speicher: Upstash Redis auf Vercel (über die Marketplace-Integration),
// lokal ohne Konfiguration ein In-Memory-Fallback.
import { Redis } from "@upstash/redis";

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;
export const hasDb = !!redis;

const P = "krimi:";
const mem = (globalThis.__krimiMem ||= { kv: new Map(), h: new Map() });
const hash = (k) => {
  if (!mem.h.has(k)) mem.h.set(k, new Map());
  return mem.h.get(k);
};

export async function get(key) {
  if (redis) return await redis.get(P + key);
  return mem.kv.has(key) ? mem.kv.get(key) : null;
}
export async function set(key, val) {
  if (redis) return void (await redis.set(P + key, val));
  mem.kv.set(key, val);
}
export async function setNX(key, val) {
  if (redis) return (await redis.set(P + key, val, { nx: true })) === "OK";
  if (mem.kv.has(key)) return false;
  mem.kv.set(key, val);
  return true;
}
export async function del(...keys) {
  if (!keys.length) return;
  if (redis) return void (await redis.del(...keys.map((k) => P + k)));
  keys.forEach((k) => (mem.kv.delete(k), mem.h.delete(k)));
}
export async function hset(h, field, val) {
  if (redis) return void (await redis.hset(P + h, { [field]: val }));
  hash(h).set(field, val);
}
export async function hget(h, field) {
  if (redis) return await redis.hget(P + h, field);
  return hash(h).get(field) ?? null;
}
export async function hgetall(h) {
  if (redis) return (await redis.hgetall(P + h)) || {};
  return Object.fromEntries(hash(h));
}
export async function hdel(h, field) {
  if (redis) return void (await redis.hdel(P + h, field));
  hash(h).delete(field);
}
