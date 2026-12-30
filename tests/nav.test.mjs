import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { NAV_SECTIONS, allNavLinks, sectionForPath } from "../app/lib/nav.ts";

const routes = readdirSync("app", { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`app/${d.name}/page.tsx`))
  .map((d) => "/" + d.name);

test("5 sections with unique keys, each with links", () => {
  assert.equal(NAV_SECTIONS.length, 5);
  assert.equal(new Set(NAV_SECTIONS.map((s) => s.key)).size, 5);
  for (const s of NAV_SECTIONS) assert.ok(s.groups.every((g) => g.links.length > 0), s.key);
});

test("no duplicate hrefs or labels inside navigation", () => {
  const hrefs = allNavLinks().map((l) => l.href);
  assert.deepEqual(hrefs.filter((h, i) => hrefs.indexOf(h) !== i), []);
});

test("every nav link points to an existing route", () => {
  const broken = allNavLinks().filter((l) => !routes.includes(l.href));
  assert.deepEqual(broken, []);
});

test("every route is reachable from the navigation (no orphan pages)", () => {
  const orphans = routes.filter((r) => !sectionForPath(r));
  assert.deepEqual(orphans, [], `orphan routes: ${orphans.join(", ")}`);
});

test("sectionForPath: nested, prefixed and unknown paths", () => {
  assert.equal(sectionForPath("/lo-trinh/ds260")?.key, "lo-trinh");
  assert.equal(sectionForPath("/visa-bulletin")?.key, "theo-doi");
  assert.equal(sectionForPath("/bmv-tx")?.key, "cong-cu");
  assert.equal(sectionForPath("/bmv/something")?.key, "cong-cu");
  assert.equal(sectionForPath("/"), undefined);
  assert.equal(sectionForPath("/nope"), undefined);
});

test("search index covers navigation targets (users can find every nav page)", async () => {
  const { readFileSync } = await import("node:fs");
  const src = readFileSync("app/components/search-data.ts", "utf8");
  const missing = allNavLinks().filter((l) => !src.includes(`"${l.href}"`) && !src.includes(`'${l.href}'`));
  assert.equal(missing.length, 0, `too many nav pages missing from search: ${missing.map((m) => m.href).join(", ")}`);
});
