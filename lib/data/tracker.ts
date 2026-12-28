import "server-only";
import type { Contact, Job, JobDetails, NextUpItem, PostTextLine, Profile, Update } from "@/lib/types";
import { SAMPLE_CONTACTS, SAMPLE_JOBS, SAMPLE_NEXT_UP, SAMPLE_PROFILE, SAMPLE_UPDATES } from "./sampleData";
import { SAMPLE_JOB_DETAILS } from "./sampleJobDetails";
import { SAMPLE_POST_TEXT } from "./samplePostText";

/**
 * All pages load data through these functions, so moving to the database only changes this file.
 * They are async, and will need the signed-in user's ID, once they run real queries.
 */
export async function getJobs(): Promise<Job[]> {
  return SAMPLE_JOBS;
}

/** Returns null when the job does not exist or belongs to someone else. */
export async function getJob(jobId: string): Promise<Job | null> {
  return SAMPLE_JOBS.find((job) => job.id === jobId) ?? null;
}

/** Kept apart from getJobs because lists do not need this much text. */
export async function getJobDetails(jobId: string): Promise<JobDetails | null> {
  return SAMPLE_JOB_DETAILS.get(jobId) ?? null;
}

/** The text read from a job's screenshot, for the review screen. */
export async function getPostText(jobId: string): Promise<PostTextLine[] | null> {
  return SAMPLE_POST_TEXT.get(jobId) ?? null;
}

export async function getJobContacts(jobId: string): Promise<Contact[]> {
  return SAMPLE_CONTACTS.filter((contact) => contact.jobId === jobId);
}

export async function getProfile(): Promise<Profile> {
  return SAMPLE_PROFILE;
}

export async function getContacts(): Promise<Contact[]> {
  return SAMPLE_CONTACTS;
}

export async function getUpdates(): Promise<Update[]> {
  return SAMPLE_UPDATES;
}

export async function getNextUp(): Promise<NextUpItem[]> {
  return SAMPLE_NEXT_UP;
}
