import assert from "node:assert/strict";
import { test } from "node:test";
import { isJobId, toJob, type JobRow } from "./jobRow.ts";

const NOW = new Date("2026-12-28T12:00:00Z");
const ROW: JobRow = {
  id: "7d3e8f7a-3a52-4c39-9a51-0c6c5b0f6a11",
  title: "PM",
  company: "Acme",
  location: "Remote",
  workplace: null,
  salary: null,
  deadline: null,
  status: "saved",
  needs_review: true,
  created_at: new Date("2026-12-22T12:00:00Z"),
  updated_at: new Date("2026-12-28T11:46:00Z"),
  skills: [],
};

test("a job to review says how many details to check", () => {
  const job = toJob(ROW, NOW);
  assert.equal(job.latestNews.summary, "Added from job post · 3 details to check");
  assert.equal(job.lastActivity, "14m ago");
  assert.equal(job.savedOn, "Dec 22");
  assert.equal(job.salary, "");
  assert.equal(job.workplace, undefined);
});

test("news never claims more than the app knows", () => {
  assert.equal(toJob({ ...ROW, needs_review: false }, NOW).latestNews.summary, "Not applied yet");
  assert.equal(toJob({ ...ROW, needs_review: false, status: "offer" }, NOW).latestNews.summary, "No updates yet");
});

test("only database IDs are accepted", () => {
  assert.equal(isJobId(ROW.id), true);
  for (const value of ["stripe", "", `${ROW.id}x`, null, {}]) assert.equal(isJobId(value), false);
});
