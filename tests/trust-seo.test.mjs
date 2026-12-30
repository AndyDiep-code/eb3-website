import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { formatReviewedDate, daysSince, CONFIDENCE_META } from "../app/lib/trust.ts";
import { buildMetadata } from "../app/lib/seo.ts";

test("formatReviewedDate", () => {
  assert.equal(formatReviewedDate("2026-12-30"), "30/12/2026");
  assert.equal(formatReviewedDate("not a date"), "not a date");
});

test("daysSince is whole days and never negative", () => {
  const now = new Date("2026-12-30T12:00:00Z");
  assert.equal(daysSince("2026-12-29", now), 1);
  assert.equal(daysSince("2027-01-10", now), 0);
  assert.equal(daysSince("garbage", now), 0);
});

test("every confidence level has a label, hint and tone", () => {
  for (const key of ["official", "community", "unverified"]) {
    const m = CONFIDENCE_META[key];
    assert.ok(m.label && m.hint && m.tone, key);
  }
});

test("buildMetadata sets canonical, OG and Twitter consistently", () => {
  const m = buildMetadata({ title: "T", description: "D", path: "/x" });
  assert.equal(m.alternates.canonical, "https://eb3viet.com/x");
  assert.equal(m.openGraph.url, m.alternates.canonical);
  assert.equal(m.openGraph.title, "T");
  assert.equal(m.twitter.description, "D");
  assert.ok(m.openGraph.images[0].startsWith("https://"));
});

test("every route has Open Graph metadata (page.tsx or sibling layout.tsx)", () => {
  const missing = [];
  for (const d of readdirSync("app", { withFileTypes: true })) {
    if (!d.isDirectory() || !existsSync(`app/${d.name}/page.tsx`)) continue;
    const src = readFileSync(`app/${d.name}/page.tsx`, "utf8") +
      (existsSync(`app/${d.name}/layout.tsx`) ? readFileSync(`app/${d.name}/layout.tsx`, "utf8") : "");
    if (!/openGraph|buildMetadata/.test(src)) missing.push(d.name);
  }
  assert.deepEqual(missing, [], `routes without OG metadata: ${missing.join(", ")}`);
});

test("root layout declares Vietnamese and the layout has a skip link", () => {
  assert.match(readFileSync("app/layout.tsx", "utf8"), /<html lang="vi"/);
  assert.match(readFileSync("app/components/page-layout.tsx", "utf8"), /href="#main-content"/);
  assert.match(readFileSync("app/components/page-layout.tsx", "utf8"), /id="main-content"/);
});

test("every og image referenced in app/ exists at the repo root (so it is served)", async () => {
  const { readdirSync, readFileSync, existsSync, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const walk = (d) => readdirSync(d).flatMap((n) => { const f = join(d, n); return statSync(f).isDirectory() ? walk(f) : [f]; });
  const files = walk("app").filter((f) => /\.(tsx?|ts)$/.test(f));
  const missing = new Set();
  for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/eb3viet\.com\/([\w.-]+\.png)/g)) if (!existsSync(m[1])) missing.add(m[1]);
  assert.deepEqual([...missing], []);
});
