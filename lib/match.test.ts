import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateMatch, getMatchPoints } from "./match.ts";

test("must-have skills count double and partly counts as half", () => {
  const match = calculateMatch([
    { name: "A", mustHave: true, result: "has" },
    { name: "B", mustHave: true, result: "has" },
    { name: "C", mustHave: false, result: "has" },
    { name: "D", mustHave: true, result: "partly" },
    { name: "E", mustHave: false, result: "missing" },
  ]);
  assert.equal(match, 75); // 6 of 8 points
});

test("missing a must-have costs more than missing a nice-to-have", () => {
  const score = (mustHave: boolean) =>
    calculateMatch([
      { name: "A", mustHave, result: "missing" },
      { name: "B", mustHave: !mustHave, result: "has" },
    ]);
  assert.equal(score(true), 33);
  assert.equal(score(false), 67);
});

test("no skills gives no score", () => {
  assert.equal(calculateMatch([]), null);
});

test("points show how the score was worked out", () => {
  const points = getMatchPoints([
    { name: "A", mustHave: true, result: "partly" },
    { name: "B", mustHave: false, result: "partly" },
  ]);
  assert.deepEqual(points, { earned: 1.5, possible: 3 });
});
