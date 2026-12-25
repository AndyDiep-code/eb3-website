// Shared subscriber storage for the email-alert API routes.
//
// Layout in the EMAIL_SUBSCRIBERS KV namespace: one key per subscriber
// (`sub:<email>`, value = ISO subscribe date). The previous design kept every
// subscriber in one JSON array under "subscribers", which loses writes when
// two requests overlap (KV has no atomic update) and would eventually hit
// KV's 25 MiB value limit. Per-key writes cannot clobber each other.
//
// The unsubscribe token is an HMAC of the email, so nothing but the key needs
// to be stored.

export interface KvList {
  keys: { name: string }[];
  list_complete: boolean;
  cursor?: string;
}

export interface SubscriberKv {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(options?: { prefix?: string; cursor?: string; limit?: number }): Promise<KvList>;
}

declare global {
  interface CloudflareEnv {
    EMAIL_SUBSCRIBERS: SubscriberKv;
    RESEND_API_KEY: string;
    VB_ALERT_SECRET: string;
  }
}

const PREFIX = "sub:";
const LEGACY_KEY = "subscribers";
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_EMAIL_LEN = 254;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export async function hmacToken(email: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(email));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Constant-time string comparison (avoids leaking token prefix via timing). */
export function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

/**
 * One-time, idempotent move of the legacy single-array record into per-key
 * storage. Safe to call on every request and safe if two calls overlap.
 */
export async function migrateLegacy(kv: SubscriberKv): Promise<void> {
  const raw = await kv.get(LEGACY_KEY);
  if (!raw) return;
  let legacy: { email?: string; subscribedAt?: string }[] = [];
  try {
    legacy = JSON.parse(raw) as typeof legacy;
  } catch {
    console.error("subscribers: legacy array is not valid JSON; leaving it in place");
    return;
  }
  for (const s of legacy) {
    if (!s.email) continue;
    const key = PREFIX + normalizeEmail(s.email);
    if ((await kv.get(key)) === null) {
      await kv.put(key, s.subscribedAt ?? new Date().toISOString());
    }
  }
  await kv.delete(LEGACY_KEY);
}

export async function isSubscribed(kv: SubscriberKv, email: string): Promise<boolean> {
  return (await kv.get(PREFIX + email)) !== null;
}

export async function addSubscriber(kv: SubscriberKv, email: string): Promise<void> {
  await kv.put(PREFIX + email, new Date().toISOString());
}

export async function removeSubscriber(kv: SubscriberKv, email: string): Promise<void> {
  await kv.delete(PREFIX + email);
}

/** All subscriber emails, sorted (stable order so batch progress can resume). */
export async function listSubscribers(kv: SubscriberKv): Promise<string[]> {
  const emails: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await kv.list({ prefix: PREFIX, cursor });
    for (const k of page.keys) emails.push(k.name.slice(PREFIX.length));
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return emails.sort();
}

/**
 * Best-effort per-IP rate limit (KV is eventually consistent, so this stops
 * casual floods, not a determined attacker; put Cloudflare Turnstile / WAF
 * rate limiting in front for that).
 */
export async function rateLimited(
  kv: SubscriberKv,
  ip: string,
  limit: number,
  windowSec = 3600,
): Promise<boolean> {
  const bucket = Math.floor(Date.now() / (windowSec * 1000));
  const key = `rl:${ip}:${bucket}`;
  const count = parseInt((await kv.get(key)) ?? "0", 10);
  if (count >= limit) return true;
  // KV minimum expirationTtl is 60s.
  await kv.put(key, String(count + 1), { expirationTtl: Math.max(60, windowSec * 2) });
  return false;
}
