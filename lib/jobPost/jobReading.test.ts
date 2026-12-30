import assert from "node:assert/strict";
import { test } from "node:test";
import type { ResumeInsight } from "../resume/resumeReading.ts";
import { parseReading } from "./jobReading.ts";

const POST = "Data Analyst\nMaple Example Co. · Toronto, ON (Hybrid)\n\nRequirements:\nMust know SQL. Tableau is a plus.\n5+ years in analytics";
const RESUME: ResumeInsight[] = [
  { kind: "skill", name: "SQL", proof: "Wrote SQL reports for finance" },
  { kind: "skill", name: "Tableau", proof: "Tried Tableau in one course" },
  { kind: "role", name: "Analyst", proof: "Analyst, 2020 - 2024", dates: { start: "2020", end: "2024" } },
  { kind: "role", name: "Tutor", proof: "Tutor" },
];

const NOW = new Date(2026, 11, 15);
const DETAILS = {
  title: "data analyst",
  company: "Maple Example Co.",
  location: "Toronto, ON",
  salary: null,
  workplace: "Hybrid",
  deadline: null,
};
const skill = (name: string, result: string, insight_id: number | null = null, must_have = true) => ({
  name,
  must_have,
  result,
  insight_id,
});
const read = (answer: object, resume: ResumeInsight[] | null = RESUME) => parseReading(JSON.stringify({ years: [], responsibilities: [], ...answer }), POST, resume, NOW);

test("details use the post's own wording, and missing ones stay blank", () => {
  assert.deepEqual(read({ ...DETAILS, skills: [] })?.details, {
    title: "Data Analyst",
    company: "Maple Example Co.",
    location: "Toronto, ON",
    salary: "",
    workplace: "Hybrid",
    deadline: "",
  });
});

test("a detail the post does not contain is dropped", () => {
  const reading = read({ ...DETAILS, salary: "$90,000", deadline: "Jan 15", title: "Analyst II", skills: [] });
  assert.equal(reading?.details.salary, "");
  assert.equal(reading?.details.deadline, "");
  assert.equal(reading?.details.title, "");
});

test("a match needs a real insight from the resume", () => {
  const skills = [
    skill("SQL", "has", 0),
    skill("Tableau", "partly", 1, false),
    skill("Python", "has", 99),
    skill("Excel", "has"),
    skill("Statistics", "unsure"),
    skill("Looker", "missing"),
  ];
  assert.deepEqual(read({ ...DETAILS, skills })?.skills, [
    { kind: "skill", name: "SQL", mustHave: true, result: "has", proof: "Wrote SQL reports for finance" },
    { kind: "skill", name: "Tableau", mustHave: false, result: "partly", proof: "Tried Tableau in one course" },
    { kind: "skill", name: "Python", mustHave: true, result: null },
    { kind: "skill", name: "Excel", mustHave: true, result: null },
    { kind: "skill", name: "Statistics", mustHave: true, result: null },
    { kind: "skill", name: "Looker", mustHave: true, result: null },
  ]);
});

test("years come from the dates of the jobs that count, not from the AI", () => {
  const years = { name: "5+ years in analytics", min_years: 5, must_have: true };
  const readYears = (item: object) => read({ ...DETAILS, skills: [], years: [{ ...years, ...item }] })?.skills;
  assert.deepEqual(readYears({ role_ids: [2] }), [
    { kind: "years", mustHave: true, result: "partly", proof: "About 4 years: Analyst, 2020 - 2024", name: "5+ years in analytics" },
  ]);
  assert.equal(readYears({ role_ids: [2], min_years: 3 })?.[0].result, "has");
  assert.equal(readYears({ role_ids: [2, 3] })?.[0].result, null);
  assert.equal(readYears({ role_ids: [0] })?.[0].result, null);
  assert.equal(readYears({ role_ids: [] })?.[0].result, null);
  assert.deepEqual(readYears({ role_ids: [2], name: "9 years of magic" }), []);
});

test("responsibilities count once and need proof too", () => {
  const responsibilities = [
    { name: "Report to finance", result: "has", insight_id: 0 },
    { name: "Run the budget", result: "has", insight_id: null },
  ];
  assert.deepEqual(read({ ...DETAILS, skills: [], responsibilities })?.skills, [
    { kind: "responsibility", name: "Report to finance", mustHave: false, result: "has", proof: "Wrote SQL reports for finance" },
    { kind: "responsibility", name: "Run the budget", mustHave: false, result: null },
  ]);
});

test("without a resume every skill is left for the user", () => {
  const reading = read({ ...DETAILS, skills: [skill("SQL", "missing"), skill("Excel", "has", 0)] }, null);
  assert.deepEqual(reading?.skills.map(({ result }) => result), [null, null]);
});

test("repeated and blank skills are skipped", () => {
  const reading = read({ ...DETAILS, skills: [skill("SQL", "missing"), skill(" sql ", "missing"), skill(" ", "missing"), null] });
  assert.equal(reading?.skills.length, 1);
});

test("the summary is checked, and a job can be read without one", () => {
  const summary = ["You write SQL.", "You manage 12 people."];
  assert.equal(read({ ...DETAILS, skills: [], summary })?.summary, "You write SQL.");
  assert.equal(read({ ...DETAILS, skills: [] })?.summary, null);
});

test("an answer in the wrong format is rejected", () => {
  assert.equal(parseReading("Here is the JSON", POST, null, NOW), null);
  assert.equal(parseReading("null", POST, null, NOW), null);
  assert.equal(parseReading("{}", POST, null, NOW), null);
});

test("the style of quotes and dashes does not matter", () => {
  const post = "PM\nSam’s Shop\n$110,000–$130,000";
  const answer = { ...DETAILS, title: "PM", company: "Sam's Shop", salary: "$110,000-$130,000", skills: [], years: [], responsibilities: [] };
  const details = parseReading(JSON.stringify(answer), post, null, NOW)?.details;
  assert.equal(details?.company, "Sam’s Shop");
  assert.equal(details?.salary, "$110,000–$130,000");
});
