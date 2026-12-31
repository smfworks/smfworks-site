// Behavioral tests for the FIRMS proxy. Run with: node --test tests/glassline-firms.test.mjs
// Compiles the real TypeScript route with the project's TypeScript dependency, so this also runs
// on Node 22 versions that do not strip TypeScript types by default.
import { test, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const routeUrl = new URL("../app/api/glassline/firms/[...segments]/route.ts", import.meta.url);
const require = createRequire(import.meta.url);
const ts = require("typescript");
const { NextRequest } = require("next/server");

// FIRMS_ROUTE_UNDER_TEST lets a developer prove these tests fail against an earlier version.
const sourcePath = process.env.FIRMS_ROUTE_UNDER_TEST || fileURLToPath(routeUrl);
const compiled = ts.transpileModule(fs.readFileSync(sourcePath, "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
    esModuleInterop: true,
  },
}).outputText;

const KEY = "test-only-placeholder-key";
const CSV = "latitude,longitude,confidence,frp\n24.801,120.993,h,12.5\n";
const WORLD = "-180.0,-90.0,180.0,90.0";
const BASE = "https://firms.modaps.eosdis.nasa.gov/api/area/csv";

let calls;
let upstreamImpl;
let now;
let originalKey;
let originalFetch;
let responses;

beforeEach(() => {
  calls = [];
  responses = [];
  now = Date.UTC(2026, 11, 31, 12, 0, 0);
  originalKey = process.env.FIRMS_MAP_KEY;
  originalFetch = globalThis.fetch;
  process.env.FIRMS_MAP_KEY = KEY;
  upstreamImpl = async () => new Response(CSV, { status: 200 });
  mock.method(Date, "now", () => now);
  globalThis.fetch = async (input) => {
    calls.push(String(input));
    return upstreamImpl(String(input));
  };
});

afterEach(async () => {
  try {
    for (const response of responses) {
      const copy = response.clone();
      const exposed = await copy.text();
      const headers = JSON.stringify([...response.headers.entries()]);
      assert.equal(exposed.includes(KEY), false, "response body exposed the key");
      assert.equal(headers.includes(KEY), false, "response headers exposed the key");
    }
  } finally {
    mock.restoreAll();
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.FIRMS_MAP_KEY;
    else process.env.FIRMS_MAP_KEY = originalKey;
  }
});

// Each load creates a fresh module instance, which resets the in-memory limits and cache.
function load() {
  const mod = { exports: {} };
  const run = new Function("require", "module", "exports", compiled);
  run(require, mod, mod.exports);
  const GET = mod.exports.GET;
  return async function call(options = {}) {
    const {
      source = "VIIRS_NOAA20_NRT",
      area = WORLD,
      days = "1",
      ip = "203.0.113.10",
      segments = [source, area, days],
      headers = { "x-vercel-forwarded-for": ip },
    } = options;
    const request = new NextRequest("https://smfworks.com/api/glassline/firms/test", { headers });
    const response = await GET(request, { params: Promise.resolve({ segments }) });
    responses.push(response.clone());
    return response;
  };
}

function expected(area, source = "VIIRS_NOAA20_NRT", days = 1) {
  return [BASE, KEY, source, area, days].join("/");
}

async function expectError(response, status, error) {
  assert.equal(response.status, status);
  assert.deepEqual(await response.json(), { error });
  assert.equal(response.headers.get("cache-control"), "no-store");
}

test("the iOS app's default world request still works", async () => {
  const call = load();
  const response = await call();
  assert.equal(response.status, 200);
  assert.equal(await response.text(), CSV);
  assert.match(response.headers.get("content-type"), /text\/csv/);
  assert.match(response.headers.get("cache-control"), /s-maxage=1800/);
  assert.deepEqual(calls, [expected("-180,-90,180,90")]);

  const encoded = await call({ source: "VIIRS_NOAA21_NRT", area: encodeURIComponent(WORLD), days: "2" });
  assert.equal(encoded.status, 200);
  assert.equal(calls[1], expected("-180,-90,180,90", "VIIRS_NOAA21_NRT", 2));
});

test("nearby areas snap outward to the same upstream URL", async () => {
  const first = await load()({ area: "120.2,24.3,122.1,26.4" });
  const second = await load()({ area: "120.8,24.9,122.7,26.01" });
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.deepEqual(calls, [expected("120,24,123,27"), expected("120,24,123,27")]);

  const negative = await load()({ area: "-122.8,-0.2,-120.1,1.2" });
  assert.equal(negative.status, 200);
  assert.equal(calls[2], expected("-123,-1,-120,2"));
});

test("equivalent areas share one cached upstream request until it expires", async () => {
  const call = load();
  const concurrent = await Promise.all([
    call({ area: "120.2,24.3,122.1,26.4" }),
    call({ area: "120.8,24.9,122.7,26.01", days: "01" }),
  ]);
  for (const response of concurrent) {
    assert.equal(response.status, 200);
    assert.equal(await response.text(), CSV);
  }
  assert.equal(calls.length, 1);
  assert.equal((await call({ area: "120,24,123,27" })).status, 200);
  assert.equal(calls.length, 1);

  now += 30 * 60 * 1000;
  assert.equal((await call({ area: "120,24,123,27" })).status, 200);
  assert.equal(calls.length, 2);
});

test("each client IP gets 60 requests per 10 minutes, then 429", async () => {
  const call = load();
  for (let i = 0; i < 60; i++) {
    assert.equal((await call({ ip: "203.0.113.1" })).status, 200);
  }
  const limited = await call({
    headers: {
      "x-vercel-forwarded-for": "203.0.113.1",
      "x-forwarded-for": "203.0.113.99",
      "x-real-ip": "203.0.113.98",
    },
  });
  await expectError(limited, 429, "rate_limited");
  assert.equal(limited.headers.get("retry-after"), "600");

  assert.equal((await call({ ip: "203.0.113.2", area: "1,1,2,2" })).status, 200);
  now += 10 * 60 * 1000;
  assert.equal((await call({ ip: "203.0.113.1" })).status, 200);
});

test("fallback IP headers are rate limited too", async () => {
  for (const name of ["x-real-ip", "x-forwarded-for"]) {
    const call = load();
    const headers = { [name]: "198.51.100.7" };
    for (let i = 0; i < 60; i++) {
      const response = await call({ headers, source: "NOT_A_SOURCE" });
      assert.equal(response.status, 400);
    }
    await expectError(await call({ headers }), 429, "rate_limited");
  }
  assert.equal(calls.length, 0);
});

test("requests from many IPs are capped before exhausting the upstream quota", async () => {
  const call = load();
  for (let i = 0; i < 300; i++) {
    const lon = -180 + (i % 360);
    const lat = -90 + Math.floor(i / 100);
    const area = [lon, lat, lon + 10, lat + 10].join(",");
    const response = await call({ ip: "198.51.100." + i, area });
    assert.equal(response.status, 200);
  }
  assert.equal(calls.length, 300);
  const blocked = await call({ ip: "192.0.2.1", area: "10,40,20,50" });
  await expectError(blocked, 429, "rate_limited");
  assert.ok(Number(blocked.headers.get("retry-after")) > 0);
  assert.equal(calls.length, 300);

  // The app's default world request retains reserved capacity.
  assert.equal((await call({ ip: "192.0.2.1" })).status, 200);
  assert.equal(calls.length, 301);
  now += 10 * 60 * 1000;
  assert.equal((await call({ ip: "192.0.2.2", area: "10,40,20,50" })).status, 200);
});

test("malformed path encoding returns 400", async () => {
  const call = load();
  for (const segments of [
    ["%E0%A4%A", WORLD, "1"],
    ["VIIRS_NOAA20_NRT", "%E0%A4%A", "1"],
    ["VIIRS_NOAA20_NRT", WORLD, "%"],
    ["VIIRS_NOAA20_NRT", WORLD],
  ]) {
    await expectError(await call({ segments }), 400, "bad_path");
  }
  assert.equal(calls.length, 0);
});

test("west greater than east and other invalid areas return 400", async () => {
  const call = load();
  for (const area of [
    "170,10,-170,20",
    "10,10,9.999,20",
    "10,20,20,10",
    "-181,0,-170,10",
    "170,0,181,10",
    "200,0,201,10",
    "0,-91,10,10",
    "0,0,10,91",
    "0,0,10",
    "0,0,,10",
    "0,0,NaN,10",
    "0,0,0x10,10",
    "world",
  ]) {
    await expectError(await call({ area }), 400, "bad_area");
  }
  assert.equal(calls.length, 0);
});

test("regional area size is capped, with the exact world area allowed", async () => {
  const call = load();
  assert.equal((await call({ area: "0,0,90,90" })).status, 200);
  assert.equal((await call({ area: WORLD })).status, 200);
  const before = calls.length;
  for (const area of ["0,0,90.01,10", "0,-10,10,80.01", "-179,-90,180,90"]) {
    await expectError(await call({ area }), 400, "area_too_large");
  }
  assert.equal(calls.length, before);
});

test("day range must be an integer from 1 to 5", async () => {
  const call = load();
  for (const days of ["1", "5"]) {
    assert.equal((await call({ days })).status, 200);
  }
  assert.deepEqual(calls, [
    expected("-180,-90,180,90", "VIIRS_NOAA20_NRT", 1),
    expected("-180,-90,180,90", "VIIRS_NOAA20_NRT", 5),
  ]);
  for (const days of ["0", "6", "10", "-1", "1.5", "", "abc", "001"]) {
    await expectError(await call({ days }), 400, "bad_day_range");
  }
  assert.equal(calls.length, 2);
});

test("only allowlisted sources reach the upstream service", async () => {
  const call = load();
  const allowed = ["VIIRS_NOAA20_NRT", "VIIRS_NOAA21_NRT", "VIIRS_SNPP_NRT"];
  for (const source of allowed) {
    assert.equal((await call({ source })).status, 200);
  }
  for (const source of ["MODIS_NRT", "viirs_noaa20_nrt", "../other", "https://example.invalid", ""]) {
    await expectError(await call({ source }), 400, "bad_source");
  }
  assert.deepEqual(calls, allowed.map((source) => expected("-180,-90,180,90", source)));
});

test("the server key is never echoed, including in upstream failures", async () => {
  const bodyWithKey = "latitude,longitude,confidence,frp\n1,2,h," + KEY + "\n";
  const cases = [
    [async () => new Response("Invalid MAP_KEY " + KEY, { status: 200 }), 502, "upstream_rejected"],
    [async () => new Response(bodyWithKey, { status: 200 }), 502, "upstream_rejected"],
    [async () => new Response(KEY, { status: 500 }), 502, "upstream_error"],
    [async () => new Response(KEY, { status: 429 }), 429, "rate_limited"],
    [async () => { throw new Error("failed for " + KEY); }, 502, "upstream_unreachable"],
  ];
  for (const [impl, status, error] of cases) {
    upstreamImpl = impl;
    const call = load();
    await expectError(await call(), status, error);
    // Failures are not cached.
    upstreamImpl = async () => new Response(CSV, { status: 200 });
    const recovered = await call();
    assert.equal(recovered.status, 200);
    assert.equal((await recovered.text()).includes(KEY), false);
  }
});

test("a missing server key returns 503 without calling upstream", async () => {
  delete process.env.FIRMS_MAP_KEY;
  await expectError(await load()(), 503, "proxy_not_configured");
  assert.equal(calls.length, 0);
});

test("the regional size cap applies after rounding outward to whole degrees", async () => {
  const call = load();
  for (const area of [
    "0.1,0,90.1,10",
    "0,-45.1,10,44.9",
    "-100.2,-20,-10.2,-10",
    "10,-80.5,20,9.4",
    "0,0,90.01,10",
    "0,-10,10,80.01",
    "0.2,0,90.5,10",
  ]) {
    await expectError(await call({ area }), 400, "area_too_large");
  }
  assert.equal(calls.length, 0);

  const allowed = [
    ["0,0,90,90", "0,0,90,90"],
    ["-90,-90,0,0", "-90,-90,0,0"],
    ["0.1,-45.9,89.9,43.1", "0,-46,90,44"],
    ["-180,-90,-90,0", "-180,-90,-90,0"],
    [WORLD, "-180,-90,180,90"],
  ];
  for (const [area] of allowed) {
    assert.equal((await call({ area })).status, 200);
  }
  assert.deepEqual(calls, allowed.map(([, rounded]) => expected(rounded)));
});

test("an upstream timeout returns 502 after 8 seconds, before the function limit", async () => {
  const config = JSON.parse(fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  const functionLimitMs = config.functions["app/api/**"].maxDuration * 1000;
  let controller;
  let requested;
  mock.method(AbortSignal, "timeout", (ms) => {
    requested = ms;
    controller = new AbortController();
    return controller.signal;
  });

  for (const phase of ["fetch", "body"]) {
    const call = load();
    requested = undefined;
    let usedSignal;
    globalThis.fetch = async (input, init) => {
      calls.push(String(input));
      usedSignal = init.signal;
      const hang = () => new Promise((_, reject) => {
        init.signal.addEventListener("abort", () => reject(init.signal.reason), { once: true });
      });
      if (phase === "fetch") return hang();
      const response = new Response(CSV, { status: 200 });
      response.text = hang;
      return response;
    };
    const pending = call();
    await new Promise((resolve) => setImmediate(resolve));
    controller.abort(new DOMException("The operation timed out.", "TimeoutError"));
    await expectError(await pending, 502, "upstream_unreachable");
    assert.equal(usedSignal, controller.signal);
    assert.equal(requested, 8000);
    assert.ok(requested < functionLimitMs);

    globalThis.fetch = async (input) => {
      calls.push(String(input));
      return new Response(CSV, { status: 200 });
    };
    const recovered = await call();
    assert.equal(recovered.status, 200);
    assert.equal(await recovered.text(), CSV);
  }
  assert.equal(calls.length, 4);
});
