import assert from "node:assert/strict";
import { test } from "node:test";
import { getInsightKind, parseResumeInsights } from "./resumeReading.ts";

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
    { kind: "responsibility", name: "Reported to finance", proof: "Wrote SQL reports for finance" },
  ]);
});

test("a role keeps its dates only when the resume has those years", () => {
  const role = { kind: "role", name: "Data Analyst", proof: "Data Analyst, Mar 2020 - 2024" };
  assert.deepEqual(parse([{ ...role, start: "2020-03", end: "2024" }])?.[0].dates, { start: "2020-03", end: "2024" });
  assert.deepEqual(parse([{ ...role, start: "2020", end: "present" }])?.[0].dates, { start: "2020", end: "present" });
  assert.equal(parse([{ ...role, start: "2015", end: "2024" }])?.[0].dates, undefined);
  assert.equal(parse([{ ...role, start: "2020", end: null }])?.[0].dates, undefined);
});

test("a job is kept when the company sits between its title and dates, but not when the title is made up", () => {
  const resume = "Analyst, Birch Sample, 2021 - 2024\nAnalyst\nCedar Example, 2019 - 2020";
  const role = (name: string, organization: string, start: string, end: string) => ({ kind: "role", name, proof: `${name}, ${start} - ${end}`, start, end, organization });
  const answer = { insights: [role("Analyst", "Birch Sample", "2021", "2024"), role("Analyst", "Cedar Example", "2019", "2020"), role("Director", "Birch Sample", "2021", "2024")] };
  assert.deepEqual(parseResumeInsights(JSON.stringify(answer), resume)?.map(({ organization, dates }) => [organization, dates?.start]), [
    ["Birch Sample", "2021"],
    ["Cedar Example", "2019"],
  ]);
});

test("an answer in the wrong format is rejected", () => {
  for (const answer of ["Sorry", "null", "{}", '{"insights":"SQL"}']) {
    assert.equal(parseResumeInsights(answer, RESUME), null);
  }
});

test("bullet points the AI left out are added, but lists of skills are not", () => {
  const resume = "Developer\n• Built APIs for the billing team\n• Led sprint planning with two product owners\n• Languages: SQL and Python and Java\n• SQL, Python, Java, C#, Go\n• Won an award";
  const answer = { insights: [{ kind: "responsibility", name: "Created APIs", proof: "Built APIs for the billing" }] };
  assert.deepEqual(parseResumeInsights(JSON.stringify(answer), resume), [
    { kind: "responsibility", name: "Created APIs", proof: "Built APIs for the billing team" },
    {
      kind: "responsibility",
      name: "Led sprint planning with two product owners",
      proof: "Led sprint planning with two product owners",
    },
  ]);
});

test("degrees and certifications are recognized in lists saved as skills", () => {
  const kindOf = (name: string) => getInsightKind({ kind: "skill", name });
  assert.equal(kindOf("Bachelor of Computer Science Co-op"), "degree");
  assert.equal(kindOf("Certified Scrum Product Owner"), "certification");
  assert.equal(kindOf("Microsoft Certified Azure Developer"), "certification");
  assert.equal(kindOf("Scrum Master"), "skill");
  assert.equal(getInsightKind({ kind: "role", name: "Certified Trainer" }), "role");
});

test("employers and schools are kept only when the resume names them", () => {
  const resume = "Analyst at Birch Sample Inc\nBA, Elm University, Toronto\nSQL";
  const answer = {
    insights: [
      { kind: "role", name: "Analyst", proof: "Analyst at Birch Sample Inc", organization: "birch sample inc" },
      { kind: "degree", name: "BA", proof: "BA, Elm University", organization: "Oak University" },
      { kind: "skill", name: "SQL", proof: "SQL", organization: "Elm University" },
    ],
  };
  const organizations = parseResumeInsights(JSON.stringify(answer), resume)?.map((insight) => insight.organization);
  assert.deepEqual(organizations, ["Birch Sample Inc", undefined, undefined]);
});
