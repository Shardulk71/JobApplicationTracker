import assert from "node:assert/strict";
import { test } from "node:test";
import { SAMPLE_CONTACTS, SAMPLE_JOBS, SAMPLE_UPDATES } from "./data/sampleData.ts";
import { JOB_STATUS_ORDER } from "./status.ts";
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

test("every sample contact and update points to a real record", () => {
  const jobIds = new Set(SAMPLE_JOBS.map((job) => job.id));
  const contacts = new Map(SAMPLE_CONTACTS.map((contact) => [contact.id, contact]));
  for (const contact of SAMPLE_CONTACTS) assert.ok(jobIds.has(contact.jobId), contact.id);
  for (const update of SAMPLE_UPDATES) {
    assert.ok(jobIds.has(update.jobId), update.id);
    if (update.contactId) assert.equal(contacts.get(update.contactId)?.jobId, update.jobId, update.id);
  }
});
