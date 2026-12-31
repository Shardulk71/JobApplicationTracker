import "server-only";
import { cache } from "react";
import { toNewsItem, type SavedNews } from "@/lib/companyPrep/companyNews";
import { isJobId, toJob, type JobRow } from "@/lib/job/jobRow";
import { toContact, type CoffeeChatRow } from "@/lib/contacts/coffeeChat";
import { sortContacts } from "@/lib/contacts/potentialContact";
import type { ResumeInsight } from "@/lib/resume/resumeReading";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import type { Contact, Job, JobDetails, NextUpItem, PotentialContact, PostTextLine, Update } from "@/lib/types";
import { SAMPLE_CONTACTS, SAMPLE_JOBS, SAMPLE_NEXT_UP, SAMPLE_UPDATES } from "./sample/sampleData";
import { SAMPLE_JOB_DETAILS } from "./sample/sampleJobDetails";
import { getCopiedJobId, getSampleId } from "./sample/sampleLinks";

/**
 * All pages load data through these functions. Jobs, skills, contacts and resume insights come from the database.
 * Updates are not stored yet. Those, and some made-up coffee chats, are shown for copied sample jobs only.
 */

/** Cached for one request, because the page frame and the page both need the jobs. */
export const getJobs = cache(async (): Promise<Job[]> => {
  const user = await requireUser();
  const rows = await queryAsUser(
    user.id,
    (sql) => sql<JobRow[]>`
      select id, title, company, location, workplace, salary, deadline, status, needs_review, created_at, updated_at,
        coalesce((
          select jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
            'kind', skill.kind, 'name', skill.name, 'mustHave', skill.must_have, 'result', skill.result, 'proof', skill.proof
          )) order by skill.id)
          from app.job_skills skill
          where skill.job_id = job.id
        ), '[]') as skills
      from app.jobs job
      where user_id = ${user.id}
      order by updated_at desc, id`,
  );
  return rows.map((row) => withSampleNews(toJob(row)));
});

/** Returns null when the job does not exist or belongs to someone else. */
export async function getJob(jobId: string): Promise<Job | null> {
  const jobs = await getJobs();
  return jobs.find((job) => job.id === jobId) ?? null;
}

type DetailsRow = {
  summary: string | null;
  full_description: string | null;
  source_url: string | null;
  company_summary: string | null;
  news: SavedNews[] | null;
  why_answer: string | null;
};

/** Kept apart from getJobs because lists do not need this much text. */
export async function getJobDetails(jobId: string): Promise<JobDetails | null> {
  const user = await requireUser();
  if (!isJobId(jobId)) return null;

  const [row] = await queryAsUser(
    user.id,
    (sql) => sql<DetailsRow[]>`
      select summary, full_description, source_url, company_summary, news, why_answer
      from app.jobs
      where id = ${jobId} and user_id = ${user.id}`,
  );
  if (!row) return null;

  const now = new Date();
  const sample = SAMPLE_JOB_DETAILS.get(getSampleId(jobId) ?? "");
  return {
    summary: row.summary,
    responsibilities: sample?.responsibilities ?? [],
    fullDescription: row.full_description,
    sourceUrl: row.source_url,
    companySummary: row.company_summary ?? sample?.companySummary ?? null,
    news: row.news?.map((item) => toNewsItem(item, now)) ?? sample?.news ?? null,
    whyAnswer: row.why_answer ?? sample?.whyAnswer ?? null,
  };
}

/** People the user could talk to about this job but has not messaged yet, best first. */
export async function getPotentialContacts(jobId: string): Promise<PotentialContact[]> {
  const user = await requireUser();
  if (!isJobId(jobId)) return [];

  const contacts = await queryAsUser(
    user.id,
    (sql) => sql<PotentialContact[]>`
      select id, name, role, profile_url as "profileUrl", source, matches, saved as "isSaved"
      from app.contacts
      where job_id = ${jobId} and user_id = ${user.id} and status is null`,
  );
  return sortContacts(contacts);
}

/** The highlighted job post, for the review screen. */
export async function getPostText(jobId: string): Promise<PostTextLine[] | null> {
  const user = await requireUser();
  if (!isJobId(jobId)) return null;

  const [row] = await queryAsUser(
    user.id,
    (sql) => sql<{ review_text: PostTextLine[] | null }[]>`
      select review_text from app.jobs where id = ${jobId} and user_id = ${user.id}`,
  );
  return row?.review_text ?? null;
}

/** What the AI found in the resume. Null when the user has not agreed to have one read. */
export const getResumeInsights = cache(async (): Promise<ResumeInsight[] | null> => {
  const user = await requireUser();
  const [row] = await queryAsUser(
    user.id,
    (sql) => sql<{ insights: ResumeInsight[] }[]>`select insights from app.resume_insights where user_id = ${user.id}`,
  );
  return row?.insights ?? null;
});

/** Everyone the user messaged, the latest first. Cached for one request, because the page frame counts them too. */
export const getContacts = cache(async (): Promise<Contact[]> => {
  const user = await requireUser();
  const [rows, jobs] = await Promise.all([
    queryAsUser(
      user.id,
      (sql) => sql<CoffeeChatRow[]>`
        select contact.id, contact.name, contact.role, job.company, contact.job_id, contact.status, contact.matches,
          contact.profile_url, contact.notes, coalesce(contact.reached_out_at, contact.created_at) as reached_out_at
        from app.contacts contact
        join app.jobs job on job.id = contact.job_id
        where contact.user_id = ${user.id} and contact.status is not null
        order by reached_out_at desc, contact.id`,
    ),
    getJobs(),
  ]);
  return [...rows.map((row) => toContact(row)), ...linkToCopiedJobs(SAMPLE_CONTACTS, jobs)];
});

/** Returns null when the user has not messaged this person, or they belong to someone else. */
export async function getContact(contactId: string): Promise<Contact | null> {
  return (await getContacts()).find((contact) => contact.id === contactId) ?? null;
}

export async function getJobContacts(jobId: string): Promise<Contact[]> {
  return (await getContacts()).filter((contact) => contact.jobId === jobId);
}

export async function getUpdates(): Promise<Update[]> {
  const jobs = await getJobs();
  const toReview = jobs
    .filter((job) => job.needsReview)
    .map((job) => ({
      id: `review-${job.id}`,
      jobId: job.id,
      summary: job.latestNews.summary,
      actionLabel: "Review",
    }));
  const samples = SAMPLE_UPDATES.filter((update) => update.actionLabel !== "Review");
  return [...toReview, ...linkToCopiedJobs(samples, jobs)];
}

export async function getNextUp(): Promise<NextUpItem[]> {
  return linkToCopiedJobs(SAMPLE_NEXT_UP, await getJobs());
}

/** True when the page mixes in made-up content, so it can say so. */
export async function hasSampleData(jobId?: string): Promise<boolean> {
  const jobs = await getJobs();
  return jobs.some((job) => getSampleId(job.id) !== undefined && (jobId === undefined || job.id === jobId));
}

/** Points sample records at the user's copied jobs, and drops those whose job is gone. */
function linkToCopiedJobs<Item extends { jobId: string }>(items: Item[], jobs: Job[]): Item[] {
  const jobIds = new Set(jobs.map((job) => job.id));
  return items.flatMap((item) => {
    const jobId = getCopiedJobId(item.jobId);
    return jobId && jobIds.has(jobId) ? [{ ...item, jobId }] : [];
  });
}

/** The made-up news only fits while the job is still in its original status. */
function withSampleNews(job: Job): Job {
  const sample = SAMPLE_JOBS.find(({ id }) => id === getSampleId(job.id));
  if (!sample || job.needsReview || sample.needsReview || sample.status !== job.status) return job;
  return { ...job, latestNews: sample.latestNews };
}
