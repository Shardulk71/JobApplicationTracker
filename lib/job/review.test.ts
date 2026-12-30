import assert from "node:assert/strict";
import { test } from "node:test";
import { SAMPLE_JOBS } from "../data/sample/sampleData.ts";
import { SAMPLE_POST_TEXT } from "../data/sample/samplePostText.ts";
import type { Skill } from "./match.ts";
import { getFieldsToCheck, getReviewDetails, getResumeProof, hasSkillNamed, markRestYes, parseReview } from "./review.ts";

const SQL: Skill = { name: "SQL", mustHave: true, result: "partly", proof: "Course project only" };

test("details not found in the job post need checking until they are filled in", () => {
  const vercel = SAMPLE_JOBS.find((job) => job.id === "vercel");
  assert.ok(vercel);
  const details = getReviewDetails(vercel);
  assert.deepEqual(getFieldsToCheck(details), ["workplace", "deadline"]);
  assert.deepEqual(getFieldsToCheck({ ...details, workplace: "Full-time", deadline: "  " }), ["deadline"]);
});

test("resume proof is shown only for the result it supports", () => {
  assert.equal(getResumeProof({ ...SQL, original: SQL }), "Course project only");
  assert.equal(getResumeProof({ ...SQL, mustHave: false, original: SQL }), "Course project only");
  assert.equal(getResumeProof({ ...SQL, result: "has", original: SQL }), null);
  assert.equal(getResumeProof({ ...SQL, original: null }), null);
});

test("repeated skills are found in any case", () => {
  assert.equal(hasSkillNamed([SQL], " sql "), true);
  assert.equal(hasSkillNamed([SQL], "SQL Server"), false);
});

test("marking the rest yes fills only blank skills", () => {
  const blank: Skill = { name: "React", mustHave: true, result: null };
  const skills = [SQL, blank, { ...blank, kind: "years" as const, name: "3+ years" }].map((skill) => ({ ...skill, original: skill }));
  assert.deepEqual(markRestYes(skills).map((skill) => skill.result), ["partly", "has", null]);
});

test("every sample job that needs review has its post text", () => {
  const needsReview = SAMPLE_JOBS.filter((job) => job.needsReview).map((job) => job.id);
  assert.deepEqual([...SAMPLE_POST_TEXT.keys()], needsReview);
});

test("a review from the browser is cleaned before it is saved", () => {
  const details = { title: " PM ", company: "Acme", location: "", salary: "", workplace: "", deadline: "" };
  const parsed = parseReview({ details, skills: [{ ...SQL, name: " SQL ", proof: "Made up" }] });
  assert.equal(parsed?.details.title, "PM");
  assert.deepEqual(parsed?.skills, [{ kind: "skill", name: "SQL", mustHave: true, result: "partly" }]);

  assert.equal(parseReview(null), null);
  assert.equal(parseReview({ details: { ...details, title: " " }, skills: [] }), null);
  assert.equal(parseReview({ details: { ...details, salary: 5 }, skills: [] }), null);
  assert.equal(parseReview({ details: { ...details, salary: "x".repeat(301) }, skills: [] }), null);
  assert.equal(parseReview({ details, skills: [SQL, { ...SQL, name: "sql" }] }), null);
  assert.equal(parseReview({ details, skills: [{ ...SQL, result: "expert" }] }), null);
  assert.equal(parseReview({ details, skills: [{ ...SQL, result: null }] }), null);
  assert.equal(parseReview({ details, skills: [{ ...SQL, kind: "other" }] }), null);
  assert.equal(parseReview({ details, skills: [null] }), null);
});
