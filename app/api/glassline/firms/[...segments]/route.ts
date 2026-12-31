import { NextRequest, NextResponse } from "next/server";

/**
 * Glassline OSINT — cached NASA FIRMS proxy.
 *
 * The iOS app never ships a FIRMS MAP_KEY. It calls this route; the server adds the key from
 * process.env.FIRMS_MAP_KEY, fetches the FIRMS area CSV, and lets the Vercel CDN cache it.
 * Same pattern as app/api/glassline/ucdp/route.ts.
 *
 * App request shape (FIRMSParser.requestURL):
 *   GET /api/glassline/firms/<SOURCE>/<west,south,east,north>/<dayRange>
 * Upstream:
 *   https://firms.modaps.eosdis.nasa.gov/api/area/csv/<MAP_KEY>/<SOURCE>/<AREA>/<DAY_RANGE>
 *
 * FIRMS allows 5,000 transactions per 10 minutes per MAP_KEY.
 * Data: NASA FIRMS, NASA ESDIS (CC0 unless marked otherwise). Acknowledge NASA; no implied endorsement.
 *
 * Areas are rounded outward to whole degrees. Regional areas may span at most 90 degrees in
 * longitude and 90 degrees in latitude after rounding. The exact world area is also allowed because the iOS app
 * requests it by default. Areas must not cross the antimeridian; split those into two requests.
 *
 * Rate limits and the normalized cache live in process memory. Vercel can run several instances
 * and can restart them, so these limits are per instance, not global across all instances.
 * Requests served directly by the Vercel CDN do not reach this handler. A shared store or a
 * Vercel WAF rate-limit rule would be needed for a limit enforced across every instance.
 */

export const runtime = "nodejs";

const UPSTREAM = "https://firms.modaps.eosdis.nasa.gov/api/area/csv";
const CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_HEADER = "public, s-maxage=1800, stale-while-revalidate=3600";
const SOURCES = new Set(["VIIRS_NOAA20_NRT", "VIIRS_NOAA21_NRT", "VIIRS_SNPP_NRT"]);

const MAX_REGION_LON_SPAN = 90;
const MAX_REGION_LAT_SPAN = 90;
const WINDOW_MS = 10 * 60 * 1000;
const CLIENT_LIMIT = 60;
const REGIONAL_UPSTREAM_LIMIT = 300;
const TOTAL_UPSTREAM_LIMIT = 500;
const MAX_CLIENTS = 5000;
const MAX_CACHE_ENTRIES = 64;
const MAX_CACHE_CHARS = 8 * 1024 * 1024;

type Window = { count: number; resetAt: number };
type Cached = { text: string; expiresAt: number };
type UpstreamResult = { ok: true; text: string } | { ok: false; error: string; status: number };

const clients = new Map<string, Window>();
const cache = new Map<string, Cached>();
const inflight = new Map<string, Promise<UpstreamResult>>();
let cachedChars = 0;
let upstreamWindow: Window = { count: 0, resetAt: 0 };
let regionalUpstreamCount = 0;
let lastClientSweep = 0;

function fail(error: string, status: number, retryAfter?: number) {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
    "X-Glassline-Source": "NASA FIRMS",
  };
  if (retryAfter !== undefined) headers["Retry-After"] = String(retryAfter);
  return NextResponse.json({ error }, { status, headers });
}

function secondsUntil(resetAt: number, now: number): number {
  return Math.max(1, Math.ceil((resetAt - now) / 1000));
}

function clientIp(request: NextRequest): string {
  // On Vercel these headers are set by the platform, which overwrites client-supplied values.
  const raw =
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for") ||
    "";
  const ip = raw.split(",")[0].trim().toLowerCase();
  if (!ip) return "unknown";
  return ip.slice(0, 64);
}

function limitClient(request: NextRequest, now: number): number | null {
  const ip = clientIp(request);
  const current = clients.get(ip);
  if (current && current.resetAt > now) {
    if (current.count >= CLIENT_LIMIT) return secondsUntil(current.resetAt, now);
    current.count += 1;
    return null;
  }

  clients.delete(ip);
  if (clients.size >= MAX_CLIENTS) {
    // Sweep at most once per second so a full table cannot make every request scan it.
    if (now - lastClientSweep >= 1000) {
      lastClientSweep = now;
      clients.forEach((window, key) => {
        if (window.resetAt <= now) clients.delete(key);
      });
    }
    // Do not evict an active client, which would reset its limit.
    if (clients.size >= MAX_CLIENTS) return 60;
  }
  clients.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  return null;
}

// Decimal coordinates, including the exponent form Swift can produce for very small numbers.
const DECIMAL = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

type AreaResult = { area: string; world: boolean } | { error: "bad_area" | "area_too_large" };

function snap(low: number, high: number, min: number, max: number): [number, number] {
  let a = Math.floor(low);
  let b = Math.ceil(high);
  // Give a point on a grid line a nonzero bounding box.
  if (a === b) {
    if (b < max) b += 1;
    else a -= 1;
  }
  return [a === 0 ? 0 : a, b === 0 ? 0 : b];
}

function parseArea(raw: string): AreaResult {
  if (raw.length > 200) return { error: "bad_area" };
  const parts = raw.split(",").map((p) => p.trim());
  if (parts.length !== 4) return { error: "bad_area" };
  if (parts.some((p) => !DECIMAL.test(p))) return { error: "bad_area" };
  const nums = parts.map(Number);
  if (nums.some((n) => !Number.isFinite(n))) return { error: "bad_area" };
  const [west, south, east, north] = nums;
  if (
    west < -180 || west > 180 || east < -180 || east > 180 ||
    south < -90 || south > 90 || north < -90 || north > 90
  ) {
    return { error: "bad_area" };
  }
  if (west > east || south > north) return { error: "bad_area" };

  const world = west === -180 && south === -90 && east === 180 && north === 90;
  if (world) return { area: "-180,-90,180,90", world: true };

  const [w, e] = snap(west, east, -180, 180);
  const [s, n] = snap(south, north, -90, 90);
  // Apply the cap to the area actually sent upstream, after rounding outward.
  if (e - w > MAX_REGION_LON_SPAN || n - s > MAX_REGION_LAT_SPAN) {
    return { error: "area_too_large" };
  }
  return { area: [w, s, e, n].map(String).join(","), world: false };
}

function deleteCached(id: string) {
  const entry = cache.get(id);
  if (entry) {
    cachedChars -= entry.text.length;
    cache.delete(id);
  }
}

function storeCached(id: string, text: string, now: number) {
  deleteCached(id);
  if (text.length > MAX_CACHE_CHARS) return;
  cache.forEach((entry, key) => {
    if (entry.expiresAt <= now) deleteCached(key);
  });
  while (
    cache.size > 0 &&
    (cache.size >= MAX_CACHE_ENTRIES || cachedChars + text.length > MAX_CACHE_CHARS)
  ) {
    const oldest = cache.keys().next().value as string;
    deleteCached(oldest);
  }
  cache.set(id, { text, expiresAt: now + CACHE_TTL_MS });
  cachedChars += text.length;
}

async function fetchUpstream(key: string, source: string, area: string, days: number): Promise<UpstreamResult> {
  const upstream = [UPSTREAM, encodeURIComponent(key), source, area, String(days)].join("/");
  let res: Response;
  try {
    res = await fetch(upstream, {
      headers: { Accept: "text/csv", "User-Agent": "GlasslineApp FIRMS proxy (SMF Works)" },
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return { ok: false, error: "upstream_unreachable", status: 502 };
  }

  if (res.status === 429) return { ok: false, error: "rate_limited", status: 429 };
  if (!res.ok) return { ok: false, error: "upstream_error", status: 502 };

  let text: string;
  try {
    text = await res.text();
  } catch {
    return { ok: false, error: "upstream_unreachable", status: 502 };
  }
  // FIRMS reports an invalid key as a 200 text body. Never pass that through as CSV,
  // and never echo anything that could contain the key.
  const header = text.split(/\r?\n/, 1)[0]?.toLowerCase() ?? "";
  if (!header.includes("latitude") || !header.includes("longitude")) {
    return { ok: false, error: "upstream_rejected", status: 502 };
  }
  if (text.includes(key) || text.includes(encodeURIComponent(key))) {
    return { ok: false, error: "upstream_rejected", status: 502 };
  }
  return { ok: true, text };
}

function csv(text: string) {
  return new NextResponse(text, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": CACHE_HEADER,
      "X-Glassline-Source": "NASA FIRMS",
    },
  });
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ segments?: string[] }> },
) {
  const now = Date.now();
  const retry = limitClient(request, now);
  if (retry !== null) return fail("rate_limited", 429, retry);

  const key = process.env.FIRMS_MAP_KEY;
  if (!key) return fail("proxy_not_configured", 503);

  const { segments = [] } = await context.params;
  if (segments.length !== 3) return fail("bad_path", 400);
  let decoded: string[];
  try {
    decoded = segments.map((s) => decodeURIComponent(s));
  } catch {
    return fail("bad_path", 400);
  }
  const [source, areaRaw, daysRaw] = decoded;
  if (!SOURCES.has(source)) return fail("bad_source", 400);
  const parsed = parseArea(areaRaw);
  if ("error" in parsed) return fail(parsed.error, 400);
  if (!/^\d{1,2}$/.test(daysRaw)) return fail("bad_day_range", 400);
  const days = Number(daysRaw);
  if (days < 1 || days > 5) return fail("bad_day_range", 400);

  const { area, world } = parsed;
  const id = [source, area, String(days)].join("/");
  const cached = cache.get(id);
  if (cached) {
    if (cached.expiresAt > now) return csv(cached.text);
    deleteCached(id);
  }

  let pending = inflight.get(id);
  if (!pending) {
    if (upstreamWindow.resetAt <= now) {
      upstreamWindow = { count: 0, resetAt: now + WINDOW_MS };
      regionalUpstreamCount = 0;
    }
    // Reserve part of the upstream budget for the world area that the iOS app requests.
    if (
      upstreamWindow.count >= TOTAL_UPSTREAM_LIMIT ||
      (!world && regionalUpstreamCount >= REGIONAL_UPSTREAM_LIMIT)
    ) {
      return fail("rate_limited", 429, secondsUntil(upstreamWindow.resetAt, now));
    }
    upstreamWindow.count += 1;
    if (!world) regionalUpstreamCount += 1;

    const promise = fetchUpstream(key, source, area, days)
      .then((result) => {
        if (result.ok) storeCached(id, result.text, Date.now());
        return result;
      })
      .finally(() => {
        inflight.delete(id);
      });
    inflight.set(id, promise);
    pending = promise;
  }

  const result = await pending;
  if (!result.ok) return fail(result.error, result.status);
  return csv(result.text);
}
