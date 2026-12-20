import { NextRequest, NextResponse } from "next/server";

/**
 * Glassline OSINT — cached UCDP GED 26.1 proxy.
 *
 * The iOS app never ships a UCDP token. It calls this route; the server adds the token from
 * process.env.UCDP_API_TOKEN, forwards a whitelisted query to the UCDP API, slims each event to
 * the fields the app uses (same upstream shape), and lets the Vercel CDN cache the response.
 *
 * Data: Uppsala Conflict Data Program (UCDP) Georeferenced Event Dataset (GED) Global
 * version 26.1, ucdp.uu.se, CC BY 4.0. UCDP allows 5,000 API requests per day per token;
 * s-maxage=1800 keeps traffic far below that.
 */

export const runtime = "nodejs";

const UPSTREAM = "https://ucdpapi.pcr.uu.se/api/gedevents/26.1";
const CACHE_HEADER = "public, s-maxage=1800, stale-while-revalidate=3600";
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const KEEP = [
  "id", "relid", "year", "type_of_violence", "conflict_new_id", "conflict_name", "dyad_name",
  "side_a", "side_b", "country", "region", "adm_1", "where_coordinates", "latitude", "longitude",
  "date_start", "date_end", "best", "low", "high", "deaths_civilians", "source_office",
  "source_date", "source_headline", "number_of_sources",
] as const;

function json(body: unknown, status: number, cache = "no-store") {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": cache, "X-Glassline-Source": "UCDP GED 26.1" },
  });
}

export async function GET(request: NextRequest) {
  const token = process.env.UCDP_API_TOKEN;
  if (!token) {
    return json({ error: "proxy_not_configured" }, 503);
  }

  const q = request.nextUrl.searchParams;
  const start = q.get("start") ?? "2025-12-01";
  const end = q.get("end") ?? "2025-12-31";
  if (!DAY.test(start) || !DAY.test(end) || start > end) {
    return json({ error: "bad_date_range" }, 400);
  }
  const pagesize = Math.min(Math.max(parseInt(q.get("pagesize") ?? "300", 10) || 300, 1), 1000);
  const page = Math.max(parseInt(q.get("page") ?? "0", 10) || 0, 0);
  const type = q.get("type");
  if (type !== null && !["1", "2", "3"].includes(type)) {
    return json({ error: "bad_type" }, 400);
  }

  const upstream = new URL(UPSTREAM);
  upstream.searchParams.set("pagesize", String(pagesize));
  upstream.searchParams.set("StartDate", start);
  upstream.searchParams.set("EndDate", end);
  if (page > 0) upstream.searchParams.set("page", String(page));
  if (type) upstream.searchParams.set("TypeOfViolence", type);

  let res: Response;
  try {
    res = await fetch(upstream, {
      headers: { "x-ucdp-access-token": token, Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return json({ error: "upstream_unreachable" }, 502);
  }

  if (res.status === 429) {
    return json({ error: "rate_limited" }, 429);
  }
  if (res.status === 401 || res.status === 403) {
    // Never echo upstream auth detail; it would only concern the server-side token.
    return json({ error: "upstream_auth" }, 502);
  }
  if (!res.ok) {
    return json({ error: "upstream_error", status: res.status }, 502);
  }

  let data: {
    TotalCount?: number;
    TotalPages?: number;
    Result?: Record<string, unknown>[];
  };
  try {
    data = await res.json();
  } catch {
    return json({ error: "upstream_malformed" }, 502);
  }

  const result = (data.Result ?? []).map((event) => {
    const slim: Record<string, unknown> = {};
    for (const key of KEEP) if (key in event) slim[key] = event[key];
    return slim;
  });

  return json(
    {
      TotalCount: data.TotalCount ?? result.length,
      TotalPages: data.TotalPages ?? 1,
      PreviousPageUrl: null,
      NextPageUrl: null,
      Result: result,
      attribution:
        "Uppsala Conflict Data Program (UCDP), Georeferenced Event Dataset (GED) Global version 26.1, ucdp.uu.se, CC BY 4.0.",
    },
    200,
    CACHE_HEADER,
  );
}
