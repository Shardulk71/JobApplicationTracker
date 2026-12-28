import type { Contact, Job, JobStatus } from "./types";

/** Rounds to a whole percent. Returns 0 when there is nothing to divide by. */
export function toPercent(part: number, whole: number) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

export function countJobsByStatus(jobs: Job[]): Record<JobStatus, number> {
  const counts: Record<JobStatus, number> = {
    saved: 0,
    applied: 0,
    screening: 0,
    interviewing: 0,
    offer: 0,
    rejected: 0,
  };
  for (const job of jobs) counts[job.status] += 1;
  return counts;
}

export function countActiveJobs(jobs: Job[]) {
  return jobs.filter((job) => job.status !== "rejected").length;
}

/** Returns null when there are no jobs, so the page can avoid showing 0%. */
export function getAverageMatch(jobs: Job[]) {
  if (jobs.length === 0) return null;
  return Math.round(jobs.reduce((total, job) => total + job.matchPercent, 0) / jobs.length);
}

/** Any status after "reached out" counts as a reply, including a polite no. */
export function getChatSummary(contacts: Contact[]) {
  const withStatus = (status: Contact["status"]) => contacts.filter((contact) => contact.status === status).length;
  const reachedOut = contacts.length;
  const replied = reachedOut - withStatus("reachedOut");

  return {
    reachedOut,
    replied,
    agreed: withStatus("agreed"),
    offeredToRefer: withStatus("offeredToRefer"),
    jobCount: new Set(contacts.map((contact) => contact.jobId)).size,
    replyRate: reachedOut === 0 ? null : toPercent(replied, reachedOut),
  };
}

export type ChatSummary = ReturnType<typeof getChatSummary>;

export type SkillGap = { skill: string; jobCount: number };

/** The most common gaps first, then alphabetical. */
export function getTopSkillGaps(jobs: Job[], limit = 3): SkillGap[] {
  const counts = new Map<string, number>();
  for (const job of jobs) {
    for (const skill of new Set(job.skillGaps)) counts.set(skill, (counts.get(skill) ?? 0) + 1);
  }
  return [...counts]
    .map(([skill, jobCount]) => ({ skill, jobCount }))
    .sort((a, b) => b.jobCount - a.jobCount || a.skill.localeCompare(b.skill))
    .slice(0, limit);
}
