import assert from "node:assert/strict";
import { test } from "node:test";
import { parseResumeInsights } from "./resumeReading.ts";

const RESUME = "Data Analyst, Mar 2020 - 2024\nWrote SQL reports\nfor finance. Took one course in Python.\nIntern, 2019";
const parse = (insights: unknown[]) => parseResumeInsights(JSON.stringify({ insights }), RESUME);

test("only insights with a real phrase from the resume are kept", () => {
  const insights = parse([
    { kind: "skill", name: " SQL ", proof: "wrote sql reports for finance" },
    { kind: "skill", name: "sql", proof: "SQL reports" },
    { kind: "responsibility", name: "Reported to finance", proof: "Wrote SQL reports" },
    { kind: "skill", name: "Leadership", proof: "Led a team of 10" },
    { kind: "hobby", name: "SQL", proof: "SQL" },
    { kind: "skill", name: "", proof: "SQL" },
    { kind: "skill", name: "Excel" },
    null,
  ]);
  assert.deepEqual(insights, [
    { kind: "skill", name: "SQL", proof: "Wrote SQL reports for finance" },
    { kind: "responsibility", name: "Reported to finance", proof: "Wrote SQL reports" },
  ]);
});

test("a role keeps its dates only when the resume has those years", () => {
  const role = { kind: "role", name: "Data Analyst", proof: "Data Analyst, Mar 2020 - 2024" };
  assert.deepEqual(parse([{ ...role, start: "2020-03", end: "2024" }])?.[0].dates, { start: "2020-03", end: "2024" });
  assert.deepEqual(parse([{ ...role, start: "2020", end: "present" }])?.[0].dates, { start: "2020", end: "present" });
  assert.equal(parse([{ ...role, start: "2015", end: "2024" }])?.[0].dates, undefined);
  assert.equal(parse([{ ...role, start: "2020", end: null }])?.[0].dates, undefined);
});

test("an answer in the wrong format is rejected", () => {
  for (const answer of ["Sorry", "null", "{}", '{"insights":"SQL"}']) {
    assert.equal(parseResumeInsights(answer, RESUME), null);
  }
});
