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
 * FIRMS allows 5,000 transactions per 10 minutes per MAP_KEY. s-maxage=1800 keeps traffic far below that.
 * Data: NASA FIRMS, NASA ESDIS (CC0 unless marked otherwise). Acknowledge NASA; no implied endorsement.
 */

export const runtime = "nodejs";

const UPSTREAM = "https://firms.modaps.eosdis.nasa.gov/api/area/csv";
const CACHE_HEADER = "public, s-maxage=1800, stale-while-revalidate=3600";
const SOURCES = new Set(["VIIRS_NOAA20_NRT", "VIIRS_NOAA21_NRT", "VIIRS_SNPP_NRT"]);

function fail(error: string, status: number) {
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store", "X-Glassline-Source": "NASA FIRMS" } },
  );
}

function parseArea(raw: string): string | null {
  const parts = raw.split(",").map((p) => p.trim());
  if (parts.length !== 4) return null;
  const nums = parts.map(Number);
  if (nums.some((n) => !Number.isFinite(n))) return null;
  const [west, south, east, north] = nums;
  if (west < -180 || east > 180 || south < -90 || north > 90) return null;
  if (south > north) return null;
  return nums.map((n) => String(n)).join(",");
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ segments?: string[] }> },
) {
  const key = process.env.FIRMS_MAP_KEY;
  if (!key) return fail("proxy_not_configured", 503);

  const { segments = [] } = await context.params;
  if (segments.length !== 3) return fail("bad_path", 400);
  const [source, areaRaw, daysRaw] = segments.map((s) => decodeURIComponent(s));
  if (!SOURCES.has(source)) return fail("bad_source", 400);
  const area = parseArea(areaRaw);
  if (!area) return fail("bad_area", 400);
  if (!/^\d{1,2}$/.test(daysRaw)) return fail("bad_day_range", 400);
  const days = Number(daysRaw);
  if (days < 1 || days > 5) return fail("bad_day_range", 400);

  const upstream = `${UPSTREAM}/${encodeURIComponent(key)}/${source}/${area}/${days}`;
  let res: Response;
  try {
    res = await fetch(upstream, {
      headers: { Accept: "text/csv", "User-Agent": "GlasslineApp FIRMS proxy (SMF Works)" },
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return fail("upstream_unreachable", 502);
  }

  if (res.status === 429) return fail("rate_limited", 429);
  if (!res.ok) return fail("upstream_error", 502);

  const text = await res.text();
  // FIRMS reports an invalid key as a 200 text body. Never pass that through as CSV,
  // and never echo anything that could contain the key.
  const header = text.split(/\r?\n/, 1)[0]?.toLowerCase() ?? "";
  if (!header.includes("latitude") || !header.includes("longitude")) {
    return fail("upstream_rejected", 502);
  }

  return new NextResponse(text, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": CACHE_HEADER,
      "X-Glassline-Source": "NASA FIRMS",
    },
  });
}
