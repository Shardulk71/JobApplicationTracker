"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { queryAsUser } from "@/lib/db";
import { isJobId } from "@/lib/jobRow";
import { parseReview, type ReviewInput } from "@/lib/review";
import { JOB_STATUS_ORDER } from "@/lib/status";
import type { JobStatus } from "@/lib/types";

/**
 * True when the change was saved.
 * The review actions do not refresh the page, because it stops existing. The screen leaves and refreshes instead.
 */
type ActionResult = Promise<boolean>;

export async function changeJobStatus(jobId: string, status: JobStatus): ActionResult {
  const user = await requireUser();
  if (!isJobId(jobId) || !JOB_STATUS_ORDER.includes(status)) return false;

  const changed = await queryAsUser(
    user.id,
    (sql) => sql`
      update app.jobs set status = ${status}
      where id = ${jobId} and user_id = ${user.id}
      returning id`,
  );
  if (changed.length > 0) revalidatePath("/", "layout");
  return changed.length > 0;
}

/** Saves the checked details and skills, and marks the job as reviewed. */
export async function saveReview(jobId: string, input: ReviewInput): ActionResult {
  const user = await requireUser();
  const review = parseReview(input);
  if (!isJobId(jobId) || !review) return false;
  const { details, skills } = review;

  // One transaction, so a failure part way through changes nothing.
  return queryAsUser(user.id, async (sql) => {
    const saved = await sql`
      update app.jobs set
        title = ${details.title},
        company = ${details.company},
        location = nullif(${details.location}, ''),
        salary = nullif(${details.salary}, ''),
        workplace = nullif(${details.workplace}, ''),
        deadline = nullif(${details.deadline}, ''),
        needs_review = false,
        review_text = null
      where id = ${jobId} and user_id = ${user.id} and needs_review
      returning id`;
    if (saved.length === 0) return false;

    // Resume proof is kept only for skills whose name and result did not change.
    const previous = await sql<{ name: string; result: string; proof: string | null }[]>`
      delete from app.job_skills where job_id = ${jobId} and user_id = ${user.id}
      returning name, result, proof`;
    for (const { name, mustHave, result } of skills) {
      const proof = previous.find((skill) => skill.name === name && skill.result === result)?.proof ?? null;
      await sql`
        insert into app.job_skills (job_id, user_id, name, must_have, result, proof)
        values (${jobId}, ${user.id}, ${name}, ${mustHave}, ${result}, ${proof})`;
    }
    return true;
  });
}

/** Deletes a job that is still being reviewed. */
export async function discardJob(jobId: string): ActionResult {
  const user = await requireUser();
  if (!isJobId(jobId)) return false;

  const deleted = await queryAsUser(
    user.id,
    (sql) => sql`
      delete from app.jobs
      where id = ${jobId} and user_id = ${user.id} and needs_review
      returning id`,
  );
  return deleted.length > 0;
}
