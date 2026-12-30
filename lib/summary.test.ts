import assert from "node:assert/strict";
import { test } from "node:test";
import { SAMPLE_CONTACTS, SAMPLE_JOBS, SAMPLE_NEXT_UP, SAMPLE_UPDATES } from "./data/sample/sampleData.ts";
import { SAMPLE_JOB_DETAILS } from "./data/sample/sampleJobDetails.ts";
import { calculateMatch } from "./job/match.ts";
import { JOB_STATUS_ORDER } from "./job/status.ts";
import { countActiveJobs, countByStatus, getAverageMatch, getChatSummary, getTopSkillGaps } from "./summary.ts";

test("job totals match the Home design", () => {
  assert.deepEqual(countByStatus(SAMPLE_JOBS, JOB_STATUS_ORDER), {
    saved: 3,
    applied: 3,
    screening: 2,
    interviewing: 2,
    offer: 1,
    rejected: 1,
  });
  assert.equal(countActiveJobs(SAMPLE_JOBS), 11);
  assert.equal(getAverageMatch(SAMPLE_JOBS), 81);
});

test("sample skills give the scores shown in the My Jobs design", () => {
  assert.deepEqual(
    SAMPLE_JOBS.map((job) => calculateMatch(job.skills)),
    [75, 93, 91, 81, 76, 79, 86, 82, 70, 84, 78, 72],
  );
});

test("jobs with no skills are left out of the average", () => {
  assert.equal(getAverageMatch([SAMPLE_JOBS[0], { ...SAMPLE_JOBS[1], skills: [] }]), 75);
});

test("a declined chat still counts as a reply", () => {
  assert.deepEqual(getChatSummary(SAMPLE_CONTACTS), {
    reachedOut: 9,
    replied: 6,
    agreed: 2,
    offeredToRefer: 1,
    jobCount: 5,
    replyRate: 67,
  });
});

test("skill gaps are ordered by how many jobs they affect", () => {
  assert.deepEqual(
    getTopSkillGaps(SAMPLE_JOBS).map((gap) => gap.jobCount),
    [4, 3, 2],
  );
});

test("a new user with no data gets empty results, not errors", () => {
  assert.equal(getAverageMatch([]), null);
  assert.equal(getChatSummary([]).replyRate, null);
  assert.deepEqual(getTopSkillGaps([]), []);
});

test("every sample record points to a real job and contact", () => {
  const jobIds = new Set(SAMPLE_JOBS.map((job) => job.id));
  const contacts = new Map(SAMPLE_CONTACTS.map((contact) => [contact.id, contact]));
  for (const contact of SAMPLE_CONTACTS) assert.ok(jobIds.has(contact.jobId), contact.id);
  for (const item of [...SAMPLE_UPDATES, ...SAMPLE_NEXT_UP]) {
    assert.ok(jobIds.has(item.jobId), item.id);
    if (item.contactId) assert.equal(contacts.get(item.contactId)?.jobId, item.jobId, item.id);
  }
  assert.deepEqual(new Set(SAMPLE_JOB_DETAILS.keys()), jobIds);
});
