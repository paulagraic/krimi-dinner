// Speicher-Backends, in dieser Reihenfolge:
// 1. Upstash Redis (KV_REST_API_URL/TOKEN)
// 2. Vercel Blob (BLOB_STORE_ID per OIDC oder BLOB_READ_WRITE_TOKEN): der ganze
//    Spielstand liegt in einer JSON-Datei, Schreibzugriffe sind per ETag gegen
//    Konflikte abgesichert, Lesezugriffe werden kurz zwischengespeichert.
// 3. Arbeitsspeicher (nur lokal sinnvoll)
import { Redis } from "@upstash/redis";
import { get as blobGet, put as blobPut } from "@vercel/blob";

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;
const useBlob = !redis && !!(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
export const hasDb = !!redis || useBlob;
export const backend = redis ? "redis" : useBlob ? "blob" : "memory";

const P = "krimi:";

// ----------------------------- Dokument-Backends ----------------------------
// Blob und Arbeitsspeicher arbeiten auf einem Dokument { kv: {}, h: {} }.

const mem = (globalThis.__krimiMem ||= { doc: { kv: {}, h: {} } });

const BLOB_PATH = "krimi/state.json";
const READ_TTL = 4000; // ms – spart Blob-Operationen beim Polling
let cache = globalThis.__krimiBlobCache || null; // { doc, etag, at }

async function blobRead(fresh = false) {
  if (!fresh && cache && Date.now() - cache.at < READ_TTL) return cache;
  const r = await blobGet(BLOB_PATH, { access: "private", useCache: false });
  let doc = { kv: {}, h: {} };
  let etag = null;
  if (r && r.statusCode === 200) {
    doc = JSON.parse(await new Response(r.stream).text());
    etag = r.blob.etag;
  }
  cache = globalThis.__krimiBlobCache = { doc, etag, at: Date.now() };
  return cache;
}

async function readDoc() {
  return useBlob ? (await blobRead()).doc : mem.doc;
}

async function mutate(fn) {
  if (!useBlob) return fn(mem.doc);
  let lastErr;
  for (let i = 0; i < 6; i++) {
    const { doc, etag } = await blobRead(true);
    const next = structuredClone(doc);
    const result = fn(next);
    try {
      const res = await blobPut(BLOB_PATH, JSON.stringify(next), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        cacheControlMaxAge: 60,
        ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
      });
      cache = globalThis.__krimiBlobCache = { doc: next, etag: res.etag ?? null, at: Date.now() };
      return result;
    } catch (e) {
      lastErr = e; // jemand anderes hat gleichzeitig geschrieben → neu lesen und wiederholen
      await new Promise((r) => setTimeout(r, 80 + Math.random() * 200));
    }
  }
  throw lastErr;
}

// ----------------------------------- API ------------------------------------

export async function get(key) {
  if (redis) return await redis.get(P + key);
  return (await readDoc()).kv[key] ?? null;
}
export async function set(key, val) {
  if (redis) return void (await redis.set(P + key, val));
  await mutate((d) => void (d.kv[key] = val));
}
export async function setNX(key, val) {
  if (redis) return (await redis.set(P + key, val, { nx: true })) === "OK";
  return await mutate((d) => {
    if (key in d.kv) return false;
    d.kv[key] = val;
    return true;
  });
}
export async function del(...keys) {
  if (!keys.length) return;
  if (redis) return void (await redis.del(...keys.map((k) => P + k)));
  await mutate((d) => keys.forEach((k) => (delete d.kv[k], delete d.h[k])));
}
export async function hset(h, field, val) {
  if (redis) return void (await redis.hset(P + h, { [field]: val }));
  await mutate((d) => void ((d.h[h] ||= {})[field] = val));
}
export async function hget(h, field) {
  if (redis) return await redis.hget(P + h, field);
  return (await readDoc()).h[h]?.[field] ?? null;
}
export async function hgetall(h) {
  if (redis) return (await redis.hgetall(P + h)) || {};
  return { ...((await readDoc()).h[h] || {}) };
}
export async function hdel(h, field) {
  if (redis) return void (await redis.hdel(P + h, field));
  await mutate((d) => void delete d.h[h]?.[field]);
}
