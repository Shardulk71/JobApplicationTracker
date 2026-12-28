import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateMatch, calculateMatchSoFar, countUnanswered, findBestProof, getMatchPoints, getSkillsOfKind, type Skill } from "./match.ts";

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

test("no score until every skill is confirmed", () => {
  const skills: Skill[] = [
    { name: "A", mustHave: true, result: "has" },
    { name: "B", mustHave: false, result: null },
  ];
  assert.equal(calculateMatch(skills), null);
  assert.equal(calculateMatchSoFar(skills), 67);
  assert.equal(calculateMatchSoFar([skills[1]]), null);
  assert.equal(calculateMatchSoFar([]), null);
});

test("points show how the score was worked out", () => {
  const points = getMatchPoints([
    { name: "A", mustHave: true, result: "partly" },
    { name: "B", mustHave: false, result: "partly" },
  ]);
  assert.deepEqual(points, { earned: 1.5, possible: 3 });
});

test("an item with no kind is a skill", () => {
  const skills: Skill[] = [
    { name: "SQL", mustHave: true, result: null },
    { kind: "years", name: "3+ years", mustHave: true, result: "has" },
  ];
  assert.deepEqual(getSkillsOfKind(skills, "skill"), [skills[0]]);
  assert.deepEqual(getSkillsOfKind(skills, "years"), [skills[1]]);
  assert.equal(countUnanswered(skills), 1);
});

test("the proof shown is a quote behind a yes", () => {
  const years: Skill = { kind: "years", name: "3+ years", mustHave: true, result: "has", proof: "About 4 years" };
  const partly: Skill = { name: "SQL", mustHave: true, result: "partly", proof: "One course" };
  const has: Skill = { name: "Figma", mustHave: false, result: "has", proof: "Designed in Figma" };
  assert.equal(findBestProof([years, partly, has]), "Designed in Figma");
  assert.equal(findBestProof([years, partly]), null);
});
