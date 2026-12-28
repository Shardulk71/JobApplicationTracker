import { calculateMatch } from "./match.ts";
import type { Contact, Job } from "./types";

/** Rounds to a whole percent. Returns 0 when there is nothing to divide by. */
export function toPercent(part: number, whole: number) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

/** Counts jobs or contacts in each status, including statuses with none. */
export function countByStatus<Status extends string>(
  items: { status: Status }[],
  statuses: readonly Status[],
): Record<Status, number> {
  const counts = Object.fromEntries(statuses.map((status) => [status, 0])) as Record<Status, number>;
  for (const item of items) counts[item.status] += 1;
  return counts;
}

export function countActiveJobs(jobs: Job[]) {
  return jobs.filter((job) => job.status !== "rejected").length;
}

/** Skips jobs with no score. Returns null when none have one, so the page can avoid showing 0%. */
export function getAverageMatch(jobs: Job[]) {
  const matches = jobs.map((job) => calculateMatch(job.skills)).filter((match) => match !== null);
  if (matches.length === 0) return null;
  return Math.round(matches.reduce((total, match) => total + match, 0) / matches.length);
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

/** Skills the user is missing or only partly has. The most common come first, then alphabetical. */
export function getTopSkillGaps(jobs: Job[], limit = 3): SkillGap[] {
  const counts = new Map<string, number>();
  for (const job of jobs) {
    const gaps = job.skills.filter((skill) => skill.result !== "has").map((skill) => skill.name);
    for (const skill of new Set(gaps)) counts.set(skill, (counts.get(skill) ?? 0) + 1);
  }
  return [...counts]
    .map(([skill, jobCount]) => ({ skill, jobCount }))
    .sort((a, b) => b.jobCount - a.jobCount || a.skill.localeCompare(b.skill))
    .slice(0, limit);
}
