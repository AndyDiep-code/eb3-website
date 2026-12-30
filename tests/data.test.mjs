// Data integrity: these files are edited by hand each month, so a typo here
// would otherwise only show up as a broken chart in production.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NEWS, NEWS_TAGS } from "../app/news/news-data.ts";
import { GLOSSARY_TERMS } from "../app/glossary/glossary-data.ts";

const vb = JSON.parse(readFileSync("data/visa-bulletin.json", "utf8"));
const ISO = /^\d{4}-\d{2}-\d{2}$/;

test("visa-bulletin.json: shape and fiscal-year calendar", () => {
  assert.equal(typeof vb.fy, "number");
  assert.equal(vb.months.length, 12, "one fiscal year = 12 months");
  assert.equal(vb.months[0].month, vb.fy_start_month, "first month is FY start");
  assert.equal(vb.fy_start_month, `${vb.fy - 1}-10`, "FY starts in October of previous year");
  let [y, m] = vb.fy_start_month.split("-").map(Number);
  for (const entry of vb.months) {
    assert.equal(entry.month, `${y}-${String(m).padStart(2, "0")}`, `months are consecutive at ${entry.month}`);
    m++; if (m > 12) { m = 1; y++; }
  }
});

test("visa-bulletin.json: values are ISO dates, Current or null", () => {
  for (const entry of vb.months) {
    for (const key of ["table_a", "table_b"]) {
      const v = entry[key];
      assert.ok(v === null || v === "Current" || ISO.test(v), `${entry.month}.${key} = ${v}`);
    }
  }
  assert.ok(ISO.test(vb.carry_over.table_a_prior_sep) && ISO.test(vb.carry_over.table_b_prior_sep));
});

test("visa-bulletin.json: published months form a prefix (no gaps)", () => {
  const published = vb.months.map((e) => e.table_a !== null || e.table_b !== null);
  const firstGap = published.indexOf(false);
  if (firstGap !== -1) assert.ok(published.slice(firstGap).every((p) => !p), "unpublished month followed by published month");
});

test("news: required fields, known tags, no duplicates", () => {
  assert.ok(NEWS.length > 0);
  const titles = new Set();
  for (const item of NEWS) {
    for (const f of ["title", "date", "source", "desc", "impact"]) assert.ok(item[f], `${item.title}: missing ${f}`);
    assert.ok(item.tags.length > 0);
    for (const t of item.tags) assert.ok(NEWS_TAGS.includes(t), `unknown tag ${t}`);
    assert.ok(!titles.has(item.title), `duplicate news title: ${item.title}`);
    titles.add(item.title);
  }
});

test("glossary: unique, complete entries", () => {
  const seen = new Set();
  for (const t of GLOSSARY_TERMS) {
    assert.ok(t.abbr && t.full && t.vi && t.def, `incomplete term ${t.abbr}`);
    assert.ok(!seen.has(t.abbr), `duplicate glossary term ${t.abbr}`);
    seen.add(t.abbr);
  }
});

test("perm-processing-times.json parses", () => {
  JSON.parse(readFileSync("data/perm-processing-times.json", "utf8"));
});
