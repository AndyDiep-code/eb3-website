import { test } from "node:test";
import assert from "node:assert/strict";
import { computeScenarios } from "../app/lib/scenarios.ts";

test("scenarios order slow >= base >= fast", () => {
  const [s, b, f] = computeScenarios(300, 30).map((x) => x.months);
  assert.equal(b, 10);
  assert.equal(s, 20);
  assert.equal(f, 7);
  assert.ok(s >= b && b >= f);
});
test("already current → 0 months", () => {
  for (const s of computeScenarios(-5, 30)) assert.equal(s.months, 0);
});
test("stalled cutoff → null (no false precision)", () => {
  for (const s of computeScenarios(300, 0)) assert.equal(s.months, null);
});
