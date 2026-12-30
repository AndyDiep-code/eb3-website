import { test } from "node:test";
import assert from "node:assert/strict";
import { nextBulletin } from "../app/lib/next-bulletin.ts";

const d = (s) => new Date(s + "T12:00:00Z");

test("latest Jan 2027 → Feb 2027 bulletin, window mid January", () => {
  const n = nextBulletin("2027-01", d("2027-01-05"));
  assert.equal(n.forMonth, "02/2027");
  assert.equal(n.windowStart, "2027-01-10");
  assert.equal(n.state, "before");
  assert.equal(n.days, 5);
});
test("inside the window", () => {
  const n = nextBulletin("2027-01", d("2027-01-15"));
  assert.equal(n.state, "in-window");
  assert.equal(n.days, 5);
});
test("overdue is reported honestly", () => {
  const n = nextBulletin("2027-01", d("2027-01-25"));
  assert.equal(n.state, "overdue");
  assert.equal(n.days, 5);
});
test("year rollover: latest 2026-12 → 01/2027", () => {
  assert.equal(nextBulletin("2026-12", d("2026-12-30")).forMonth, "01/2027");
});
test("bad input → null", () => {
  assert.equal(nextBulletin("garbage", new Date()), null);
});
