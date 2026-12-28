import assert from "node:assert/strict";
import { test } from "node:test";
import { SAMPLE_JOBS } from "./data/sampleData.ts";
import { SAMPLE_POST_TEXT } from "./data/samplePostText.ts";
import type { Skill } from "./match.ts";
import { getFieldsToCheck, getReviewDetails, getSkillNote, hasSkillNamed, parseReview } from "./review.ts";

const SQL: Skill = { name: "SQL", mustHave: true, result: "partly", proof: "Course project only" };

test("details not found in the screenshot need checking until they are filled in", () => {
  const vercel = SAMPLE_JOBS.find((job) => job.id === "vercel");
  assert.ok(vercel);
  const details = getReviewDetails(vercel);
  assert.deepEqual(getFieldsToCheck(details), ["workplace", "deadline"]);
  assert.deepEqual(getFieldsToCheck({ ...details, workplace: "Full-time", deadline: "  " }), ["deadline"]);
});

test("resume proof is shown only for the result it supports", () => {
  assert.equal(getSkillNote({ ...SQL, original: SQL }), "Course project only");
  assert.equal(getSkillNote({ ...SQL, mustHave: false, original: SQL }), "Course project only");
  assert.equal(getSkillNote({ ...SQL, result: "has", original: SQL }), "Corrected by you");
  assert.equal(getSkillNote({ ...SQL, original: null }), "Added by you");
});

test("skills without proof say so", () => {
  const withoutProof: Skill = { name: "SQL", mustHave: true, result: "has" };
  const missing: Skill = { ...withoutProof, result: "missing" };
  assert.equal(getSkillNote({ ...withoutProof, original: withoutProof }), "Resume proof not confirmed");
  assert.equal(getSkillNote({ ...missing, original: missing }), "Not found in your resume");
});

test("repeated skills are found in any case", () => {
  assert.equal(hasSkillNamed([SQL], " sql "), true);
  assert.equal(hasSkillNamed([SQL], "SQL Server"), false);
});

test("every sample job that needs review has its post text", () => {
  const needsReview = SAMPLE_JOBS.filter((job) => job.needsReview).map((job) => job.id);
  assert.deepEqual([...SAMPLE_POST_TEXT.keys()], needsReview);
});

test("a review from the browser is cleaned before it is saved", () => {
  const details = { title: " PM ", company: "Acme", location: "", salary: "", workplace: "", deadline: "" };
  const parsed = parseReview({ details, skills: [{ ...SQL, name: " SQL ", proof: "Made up" }] });
  assert.equal(parsed?.details.title, "PM");
  assert.deepEqual(parsed?.skills, [{ name: "SQL", mustHave: true, result: "partly" }]);

  assert.equal(parseReview(null), null);
  assert.equal(parseReview({ details: { ...details, title: " " }, skills: [] }), null);
  assert.equal(parseReview({ details: { ...details, salary: 5 }, skills: [] }), null);
  assert.equal(parseReview({ details: { ...details, salary: "x".repeat(301) }, skills: [] }), null);
  assert.equal(parseReview({ details, skills: [SQL, { ...SQL, name: "sql" }] }), null);
  assert.equal(parseReview({ details, skills: [{ ...SQL, result: "expert" }] }), null);
  assert.equal(parseReview({ details, skills: [null] }), null);
});
