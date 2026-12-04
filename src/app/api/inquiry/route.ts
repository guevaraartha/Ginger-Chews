/**
 * POST /api/inquiry: business inquiry from the contact form.
 *
 * Flow: content-type + size guard → JSON parse → same-origin check → honeypot (silently dropped)
 * → shared validation (422 + field codes) → per-IP rate limit → forward to INQUIRY_WEBHOOK_URL.
 *
 * Response: JSON `InquiryApiResponse` ({ ok, error?, fields?, delivered? }). User input is never
 * echoed back; errors are fixed machine codes. The webhook URL never leaves the server.
 */
import {
  isHoneypotFilled,
  validateInquiry,
  type InquiryApiResponse,
  type InquiryData,
} from "@/lib/validation";

// POST handlers are never cached; Node runtime for the in-memory rate limit map.
export const runtime = "nodejs";

/** Bodies above this are rejected (the longest valid inquiry is ~3 KB). */
const MAX_BODY_BYTES = 10 * 1024;
const WEBHOOK_TIMEOUT_MS = 10_000;

/**
 * Best-effort rate limit, counting ACCEPTED inquiries only (valid, not honeypot):
 * - 5 per client per 10 minutes, and 30 per server instance per 10 minutes overall.
 * In-memory, so it is per instance: on serverless (Vercel) each warm instance keeps its own
 * counters and a cold start resets them. Good enough to stop casual floods; use a shared store
 * (e.g. Upstash/KV) if real abuse shows up.
 */
const RATE_LIMIT = 5;
const GLOBAL_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60 * 1000;
/** Prune expired clients above this size; refuse NEW clients while still at the hard cap. */
const MAP_PRUNE_AT = 1000;
const MAP_HARD_CAP = 5000;
const FULL_RETRY_AFTER_S = 60;
const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function json(status: number, body: InquiryApiResponse, headers: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers },
  });
}

/** Proxy headers are only trustworthy behind a proxy that overwrites them (Vercel sets x-forwarded-for). */
const TRUST_PROXY_HEADERS = process.env.VERCEL === "1" || process.env.TRUST_PROXY_HEADERS === "1";

/** Rate-limit key: the client IP behind a trusted proxy, otherwise one shared "untrusted" bucket. */
function clientKey(request: Request): string {
  if (!TRUST_PROXY_HEADERS) return "untrusted";
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
  return ip.slice(0, 64);
}

const retryAfter = (oldest: number, now: number) => Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));

/** Returns seconds to wait when limited, or 0 when the request may proceed (and records it). */
function rateLimit(key: string, now = Date.now()): number {
  if (hits.size > MAP_PRUNE_AT) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
    }
  }
  if (hits.size >= MAP_HARD_CAP && !hits.has(key)) return FULL_RETRY_AFTER_S;

  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent);
    return retryAfter(recent[0]!, now);
  }

  globalHits = globalHits.filter((t) => now - t < RATE_WINDOW_MS);
  if (globalHits.length >= GLOBAL_LIMIT) return retryAfter(globalHits[0]!, now);

  recent.push(now);
  hits.set(key, recent);
  globalHits.push(now);
  return 0;
}

/** Read the body as text, giving up as soon as it exceeds `limit` bytes. Null = too large. */
async function readBody(request: Request, limit: number): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

/** Browsers send Origin on POST; reject cross-site posts. Non-browser clients (no Origin) pass. */
function isCrossOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

function webhookUrl(): URL | null {
  const raw = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const allowHttp = process.env.NODE_ENV !== "production";
    if (url.protocol === "https:" || (allowHttp && url.protocol === "http:")) return url;
  } catch {
    // fall through
  }
  console.error("[inquiry] INQUIRY_WEBHOOK_URL is not a valid https URL; treating it as not configured.");
  return null;
}

async function deliver(url: URL, fields: InquiryData): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ fields, submittedAt: new Date().toISOString(), source: "website" }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) console.error(`[inquiry] Webhook responded with HTTP ${res.status}.`);
    return res.ok;
  } catch (error) {
    const reason = error instanceof Error && error.name === "AbortError" ? "timed out" : "request failed";
    console.error(`[inquiry] Webhook ${reason}.`);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.startsWith("application/json")) {
    return json(415, { ok: false, error: "unsupported_media_type" });
  }

  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: "payload_too_large" });
  }

  if (isCrossOrigin(request)) {
    return json(403, { ok: false, error: "forbidden" });
  }

  const text = await readBody(request, MAX_BODY_BYTES);
  if (text === null) return json(413, { ok: false, error: "payload_too_large" });

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return json(400, { ok: false, error: "invalid_json" });
  }

  // Bot filled the hidden field: answer exactly like a real success, deliver nothing.
  if (isHoneypotFilled(body)) {
    console.info("[inquiry] honeypot hit");
    return json(200, { ok: true, delivered: webhookUrl() !== null });
  }

  const result = validateInquiry(body);
  if (!result.ok) return json(422, { ok: false, error: "validation", fields: result.errors });

  const wait = rateLimit(clientKey(request));
  if (wait > 0) {
    return json(429, { ok: false, error: "rate_limited" }, { "Retry-After": String(wait) });
  }

  const url = webhookUrl();
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      // Development only: no destination yet, so show the inquiry in the terminal.
      console.info("[inquiry] INQUIRY_WEBHOOK_URL not set. Inquiry logged, not delivered:", {
        fields: result.data,
        submittedAt: new Date().toISOString(),
        source: "website",
      });
      return json(200, { ok: true, delivered: false });
    }
    console.error("[inquiry] INQUIRY_WEBHOOK_URL not set in production. Inquiry rejected.");
    return json(503, { ok: false, error: "not_configured" });
  }

  const delivered = await deliver(url, result.data);
  if (!delivered) return json(502, { ok: false, error: "delivery_failed" });
  return json(200, { ok: true, delivered: true });
}
