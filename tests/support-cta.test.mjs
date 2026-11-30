import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DONATE_URL = "https://donate.stripe.com/14A6oGbHv3hHekY2ODew801";
const BANNED_MAIL = ["privacy", "@smfworks.com"].join("");
const BANNED_PHRASE = ["not", "for", "hire"].join(" ");

function read(rel) {
  return readFileSync(path.join(repoRoot, rel), "utf8");
}

function assertClean(src, label) {
  assert.equal(src.toLowerCase().includes(BANNED_MAIL), false, label);
  assert.equal(src.toLowerCase().includes(BANNED_PHRASE), false, label);
}

describe("support the lab CTA and collapsed lab routes", () => {
  test("exports the Stripe donate Payment Link and contact email", () => {
    const lab = read("content/lib/lab.ts");
    assert.equal(lab.includes(DONATE_URL), true);
    assert.match(lab, /export const CONTACT_EMAIL = "michael@smfworks\.com"/);
  });

  test("homepage renders SupportCta; collapsed routes and contact form are gone", () => {
    const page = read("app/page.tsx");
    assert.match(page, /SupportCta/);
    assert.doesNotMatch(page, /hello@smfworks\.com/);
    assertClean(page, "homepage");
    assert.equal(existsSync(path.join(repoRoot, "app/privacy/page.tsx")), true);
    assert.equal(existsSync(path.join(repoRoot, "app/not-found.tsx")), true);
    assert.equal(existsSync(path.join(repoRoot, "app/about/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/fleets/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/work/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/contact/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/contact/ContactForm.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/api/contact/route.ts")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/services/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/research/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/publications/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/newsletter/page.tsx")), false);
    assert.equal(existsSync(path.join(repoRoot, "app/books/page.tsx")), false);
  });

  test("footer links to Support the lab, email, privacy page, and all four ecosystem sites", () => {
    const footer = read("components/Footer.tsx");
    assert.match(footer, /SUPPORT_THE_LAB_URL/);
    assert.match(footer, /Support the lab/);
    assert.match(footer, /CONTACT_EMAIL/);
    assert.match(footer, /href: "\/privacy"/);
    assert.match(footer, /https:\/\/www\.smfclearinghouse\.com/);
    assert.match(footer, /https:\/\/smfwisdomforge\.com/);
    assert.match(footer, /https:\/\/agentshootout\.com/);
    assert.match(footer, /https:\/\/github\.com\/smfworks/);
    assert.doesNotMatch(footer, /hello@smfworks\.com/);
    assertClean(footer, "footer");
  });

  test("sitemap and IndexNow list are the two live URLs only", () => {
    const sitemap = read("app/sitemap.ts");
    assert.match(sitemap, /https:\/\/smfworks\.com"/);
    assert.match(sitemap, /https:\/\/smfworks\.com\/privacy/);
    assert.doesNotMatch(sitemap, /\/fleets|\/work|\/about|\/contact/);
    const indexnow = read("app/api/indexnow/route.ts");
    assert.match(indexnow, /\$\{SITE_URL\}\//);
    assert.match(indexnow, /\$\{SITE_URL\}\/privacy/);
    assert.doesNotMatch(indexnow, /\/fleets|\/work|\/about|\/contact/);
  });

  test("llms.txt and privacy use the contact email and banned phrases are absent", () => {
    const files = [
      "public/llms.txt",
      "app/privacy/page.tsx",
      "app/page.tsx",
      "app/layout.tsx",
      "app/not-found.tsx",
    ];
    for (const rel of files) {
      assertClean(read(rel), rel);
    }
    assert.match(read("public/llms.txt"), /michael@smfworks\.com/);
    assert.match(read("public/llms.txt"), /\/privacy is a real page/);
    assert.match(read("app/privacy/page.tsx"), /CONTACT_EMAIL/);
    assert.match(read("app/page.tsx"), /https:\/\/smfworks\.com\/#founder/);
  });
});
