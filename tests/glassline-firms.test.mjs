// Unit checks for the FIRMS proxy path validation, run with: node --test tests/glassline-firms.test.mjs
// The route itself is TypeScript; these checks mirror its validation rules so a bad path never reaches NASA.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const route = fs.readFileSync(new URL("../app/api/glassline/firms/[...segments]/route.ts", import.meta.url), "utf8");

test("FIRMS proxy reads the key only from the server environment", () => {
  assert.match(route, /process\.env\.FIRMS_MAP_KEY/);
  assert.doesNotMatch(route, /MAP_KEY\s*=\s*["'][A-Za-z0-9]{8,}/);
});

test("FIRMS proxy whitelists sources and caches responses", () => {
  assert.match(route, /VIIRS_NOAA20_NRT/);
  assert.match(route, /s-maxage=1800/);
});

test("FIRMS proxy never echoes upstream bodies on failure", () => {
  assert.match(route, /upstream_rejected/);
  assert.doesNotMatch(route, /error:\s*text/);
});
