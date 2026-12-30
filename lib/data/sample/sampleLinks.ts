import { SAMPLE_JOBS } from "./sampleData.ts";

/**
 * supabase/scripts/copy_sample_jobs.sql gives the copied sample jobs these fixed IDs.
 * Made-up chats, news and people are shown only for those jobs, never for a real one.
 */
const IDS_BY_SAMPLE = new Map(
  SAMPLE_JOBS.map((job, index) => [job.id, `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`]),
);
const SAMPLES_BY_ID = new Map([...IDS_BY_SAMPLE].map(([sampleId, id]) => [id, sampleId]));

/** getCopiedJobId("stripe") is the ID that job has in the database. */
export function getCopiedJobId(sampleId: string) {
  return IDS_BY_SAMPLE.get(sampleId);
}

/** Returns undefined for a real job. */
export function getSampleId(jobId: string) {
  return SAMPLES_BY_ID.get(jobId);
}
