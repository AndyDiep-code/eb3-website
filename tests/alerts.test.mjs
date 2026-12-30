import { test } from "node:test";
import assert from "node:assert/strict";
import { buildAlerts } from "../app/lib/alerts.ts";

const m = (label, a) => ({ month: label, label, table_a: a, table_b: a, ew_vietnam: null });
const now = new Date("2026-12-30T00:00:00Z");

test("no alerts when dates move forward and data is fresh", () => {
  assert.deepEqual(buildAlerts([m("Nov", "2022-01-01"), m("Dec", "2022-06-01")], "2026-12-25T00:00:00Z", now), []);
});
test("retrogression is flagged", () => {
  const a = buildAlerts([m("Nov", "2022-06-01"), m("Dec", "2022-01-01")], "2026-12-25T00:00:00Z", now);
  assert.equal(a[0].id, "retrogression");
});
test("stale data is flagged", () => {
  const a = buildAlerts([m("Dec", "2022-06-01")], "2026-10-01T00:00:00Z", now);
  assert.equal(a[0].id, "stale");
});
test("unpublished/Current values do not crash or false-alarm", () => {
  assert.deepEqual(buildAlerts([m("Nov", "2022-06-01"), m("Dec", "Current"), m("Jan", null)], "2026-12-25T00:00:00Z", now), []);
});
