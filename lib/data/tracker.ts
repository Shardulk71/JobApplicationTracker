import "server-only";
import type { Contact, Job, NextUpItem, Update } from "@/lib/types";
import { SAMPLE_CONTACTS, SAMPLE_JOBS, SAMPLE_NEXT_UP, SAMPLE_UPDATES } from "./sampleData";

/**
 * All pages load data through these functions, so moving to the database only changes this file.
 * They are async, and will need the signed-in user's ID, once they run real queries.
 */
export async function getJobs(): Promise<Job[]> {
  return SAMPLE_JOBS;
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
