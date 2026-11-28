import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DONATE_URL = "https://donate.stripe.com/14A6oGbHv3hHekY2ODew801";

function read(rel) {
  return readFileSync(path.join(repoRoot, rel), "utf8");
}

describe("support the lab CTA and lab routes", () => {
  test("exports the Stripe donate Payment Link", () => {
    assert.equal(read("content/lib/lab.ts").includes(DONATE_URL), true);
  });

  test("homepage and about render SupportCta and retired routes are absent", () => {
    const page = read("app/page.tsx");
    const about = read("app/about/page.tsx");
    assert.match(page, /SupportCta/);
    assert.match(about, /SupportCta/);
    assert.doesNotMatch(page, /hello@smfworks\.com/);
    assert.equal(existsSync(path.join(repoRoot, "app/fleets/page.tsx")), true);
    assert.equal(existsSync(path.join(repoRoot, "app/services/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/research/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/publications/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/newsletter/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/books/page.tsx")), false);
  });

  test("footer links to Support the lab, email, and all four ecosystem sites", () => {
    const footer = read("components/Footer.tsx");
    assert.match(footer, /SUPPORT_THE_LAB_URL/);
    assert.match(footer, /Support the lab/);
    assert.match(footer, /michael@smfworks\.com/);
    assert.match(footer, /https:\/\/www\.smfclearinghouse\.com/);
    assert.match(footer, /https:\/\/smfwisdomforge\.com/);
    assert.match(footer, /https:\/\/agentshootout\.com/);
    assert.match(footer, /https:\/\/github\.com\/smfworks/);
    assert.doesNotMatch(footer, /hello@smfworks\.com/);
  });
});
