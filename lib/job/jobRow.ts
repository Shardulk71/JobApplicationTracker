import type { Job, JobStatus } from "../types.ts";
import { formatDay, formatTimeAgo, joinParts, pluralize } from "../utils/text.ts";
import type { Skill } from "./match.ts";
import { getFieldsToCheck, getReviewDetails } from "./review.ts";

/** A job as the database returns it. Null means "not confirmed". */
export type JobRow = {
  id: string;
  title: string;
  company: string;
  location: string | null;
  workplace: string | null;
  salary: string | null;
  deadline: string | null;
  status: JobStatus;
  needs_review: boolean;
  created_at: Date;
  updated_at: Date;
  skills: Skill[];
};

/** Says only what the app knows. Email updates are added when Gmail is connected. */
function getLatestNews(job: Omit<Job, "latestNews">): Job["latestNews"] {
  if (job.needsReview) {
    const count = getFieldsToCheck(getReviewDetails(job)).length;
    const summary = joinParts(["Added from job post", count > 0 && `${pluralize(count, "detail")} to check`]);
    return { type: "added", summary };
  }
  if (job.status === "saved") return { type: "notApplied", summary: "Not applied yet" };
  return { type: "waiting", summary: "No updates yet" };
}

export function toJob(row: JobRow, now = new Date()): Job {
  const job = {
    id: row.id,
    title: row.title,
    company: row.company,
    location: row.location ?? "",
    workplace: row.workplace ?? undefined,
    salary: row.salary ?? "",
    deadline: row.deadline ?? undefined,
    status: row.status,
    // The query leaves out empty values, so an unconfirmed result arrives as undefined.
    skills: row.skills.map((skill) => ({ ...skill, result: skill.result ?? null })),
    needsReview: row.needs_review,
    lastActivity: formatTimeAgo(row.updated_at, now),
    savedOn: formatDay(row.created_at, now),
  };
  return { ...job, latestNews: getLatestNews(job) };
}

/** Checked before querying, because PostgreSQL rejects an ID in the wrong format with an error. */
export function isJobId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);
}
