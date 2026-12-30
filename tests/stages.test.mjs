import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { STAGES, getStage, neighbours, stageProgress, currentStage, parseDone } from "../app/lib/stages.ts";

const routeExists = (href) => {
  const path = href.split("#")[0].split("?")[0];
  if (path === "/") return true;
  if (path.startsWith("/lo-trinh/")) return !!getStage(path.slice("/lo-trinh/".length));
  return existsSync(`app${path}/page.tsx`);
};

test("7 stages, numbered 1..7, unique slugs", () => {
  assert.equal(STAGES.length, 7);
  STAGES.forEach((s, i) => assert.equal(s.number, i + 1));
  assert.equal(new Set(STAGES.map((s) => s.slug)).size, STAGES.length);
});

test("task ids are globally unique (they key localStorage)", () => {
  const ids = STAGES.flatMap((s) => s.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => /^s\d-[a-z0-9]+$/.test(id)));
});

test("every stage is complete: summary, tasks, mistakes, sources, reviewed date", () => {
  for (const s of STAGES) {
    assert.ok(s.title && s.short && s.summary.length > 40, s.slug);
    assert.ok(s.tasks.length >= 3, `${s.slug} has too few tasks`);
    assert.ok(s.mistakes.length >= 2 && s.sources.length >= 1);
    assert.match(s.reviewed, /^\d{4}-\d{2}-\d{2}$/);
    for (const t of s.tasks) assert.ok(t.title && t.detail, t.id);
  }
});

test("every internal link on stage pages points to a real route", () => {
  const broken = [];
  for (const s of STAGES) {
    for (const t of s.tasks) if (t.href && !routeExists(t.href)) broken.push(`${t.id} -> ${t.href}`);
    for (const r of s.related) if (!routeExists(r.href)) broken.push(`${s.slug} related -> ${r.href}`);
  }
  assert.deepEqual(broken, []);
});

test("every stage has its own static route folder (dynamic [stage] routes 404 in the Worker)", () => {
  for (const s of STAGES) assert.ok(existsSync(`app/lo-trinh/${s.slug}/page.tsx`), s.slug);
  assert.ok(!existsSync("app/lo-trinh/[stage]"), "dynamic route would 404 without an incremental cache");
});

test("neighbours: first has no prev, last has no next", () => {
  assert.equal(neighbours(STAGES[0].slug).prev, undefined);
  assert.equal(neighbours(STAGES[6].slug).next, undefined);
  assert.equal(neighbours(STAGES[3].slug).prev.slug, STAGES[2].slug);
  assert.deepEqual(neighbours("nope"), { prev: undefined, next: undefined });
});

test("progress and current stage", () => {
  const s1 = STAGES[0];
  assert.deepEqual(stageProgress(s1, {}), { done: 0, total: s1.tasks.length });
  const all1 = Object.fromEntries(s1.tasks.map((t) => [t.id, true]));
  assert.equal(stageProgress(s1, all1).done, s1.tasks.length);
  assert.equal(stageProgress(s1, { "unknown-task": true }).done, 0, "unknown ids are ignored");
  assert.equal(currentStage({}).slug, STAGES[0].slug);
  assert.equal(currentStage(all1).slug, STAGES[1].slug);
  const everything = Object.fromEntries(STAGES.flatMap((s) => s.tasks.map((t) => [t.id, true])));
  assert.equal(currentStage(everything).slug, STAGES[6].slug, "all done stays on the last stage");
});

test("parseDone survives corrupt or hostile localStorage data", () => {
  assert.deepEqual(parseDone(null), {});
  assert.deepEqual(parseDone("{not json"), {});
  assert.deepEqual(parseDone("[1,2]"), {});
  assert.deepEqual(parseDone('"str"'), {});
  assert.deepEqual(parseDone('{"s1-cv":true,"x":"yes","y":false}'), { "s1-cv": true });
});

test("sitemap lists every stage page and the index", () => {
  execFileSync("node", ["scripts/sync-public-html.mjs"], { stdio: "ignore" });
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.ok(xml.includes("https://eb3viet.com/lo-trinh<"), "index");
  for (const s of STAGES) assert.ok(xml.includes(`https://eb3viet.com/lo-trinh/${s.slug}<`), s.slug);
});

test("fact-check items are well-formed and unique", async () => {
  const src = (await import("node:fs")).readFileSync(new URL("../app/lib/fact-check.ts", import.meta.url), "utf8");
  const ids = [...src.matchAll(/id: "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(ids.length >= 3);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!/\bverdict: "(true|false)"/.test(src), "only honest verdict labels");
});

test("home page uses the journey rail", async () => {
  const fs = await import("node:fs");
  const home = fs.readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.ok(home.includes("JourneyRail"));
});
