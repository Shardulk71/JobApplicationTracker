import assert from "node:assert/strict";
import { test } from "node:test";
import { easeInOut, getArc, getProgress } from "./progress.ts";

test("progress stays between 0 and 1", () => {
  assert.equal(getProgress(0.1, 0.2, 0.4), 0);
  assert.equal(getProgress(3, 2, 4), 0.5);
  assert.equal(getProgress(9, 2, 4), 1);
});

test("easing keeps the start, middle and end in place", () => {
  assert.equal(easeInOut(0), 0);
  assert.equal(easeInOut(0.5), 0.5);
  assert.equal(easeInOut(1), 1);
  assert.ok(easeInOut(0.1) < 0.1);
});

test("an arc is highest in the middle", () => {
  assert.equal(getArc(0), 0);
  assert.equal(getArc(0.5), 1);
  assert.ok(getArc(1) < 0.001);
});
