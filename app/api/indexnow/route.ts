import { NextResponse } from "next/server";

const INDEXNOW_KEY = "smfworks2026indexnow";
const SITE_URL = "https://smfworks.com";

// Trimmed to the two live URLs. Do not call this route from deploy.
function getAllUrls(): string[] {
  return [`${SITE_URL}/`, `${SITE_URL}/privacy`];
}

async function submitToIndexNow(urls: string[]) {
  const resp = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "smfworks.com",
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    }),
  });

  return {
    success: resp.ok,
    status: resp.status,
    urls_submitted: urls.length,
    message: resp.ok
      ? `✅ ${urls.length} URLs submitted to IndexNow (Bing + Yandex)`
      : `❌ IndexNow returned ${resp.status}`,
    timestamp: new Date().toISOString(),
  };
}

// GET: submit all URLs (called by cron, deploy hook, or manually)
export async function GET() {
  const urls = getAllUrls();
  const result = await submitToIndexNow(urls);
  return NextResponse.json(result);
}

// POST: submit specific URLs (called when a single new post is published)
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const urls = body.urls?.length ? body.urls : getAllUrls();
  const result = await submitToIndexNow(urls);
  return NextResponse.json(result);
}
