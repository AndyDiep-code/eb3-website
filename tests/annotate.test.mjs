import { test } from "node:test";
import assert from "node:assert/strict";
import { annotate } from "../app/lib/annotate.ts";

const T = [{ abbr: "PD", full: "Priority Date", vi: "x" }, { abbr: "DS-260", full: "f", vi: "y" }, { abbr: "I-140", full: "f", vi: "z" }];

test("marks only the first occurrence", () => {
  const s = annotate("PD của bạn. Kiểm tra PD lần nữa", T);
  assert.equal(s.filter((x) => x.term).length, 1);
  assert.equal(s.map((x) => x.text).join(""), "PD của bạn. Kiểm tra PD lần nữa");
});
test("respects word boundaries", () => {
  assert.equal(annotate("UPDATE và PDF", T).filter((x) => x.term).length, 0);
  assert.equal(annotate("Nộp DS-260 rồi I-140", T).filter((x) => x.term).length, 2);
});
test("text is preserved byte for byte", () => {
  const t = "Điền DS-260 (không phải I-140), PD!";
  assert.equal(annotate(t, T).map((x) => x.text).join(""), t);
});
test("no terms → one plain segment", () => {
  assert.deepEqual(annotate("xin chào", T), [{ text: "xin chào" }]);
});
