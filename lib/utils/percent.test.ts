import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent, toPercent } from "./percent.ts";

test("percentages are whole numbers, even with nothing to divide by", () => {
  assert.equal(toPercent(2, 3), 67);
  assert.equal(toPercent(0, 0), 0);
});

test("a missing percentage shows a dash, not 0%", () => {
  assert.equal(formatPercent(0), "0%");
  assert.equal(formatPercent(null), "–");
});
