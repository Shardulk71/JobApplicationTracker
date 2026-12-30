"use server";

import { insertJobSkills } from "@/lib/data/jobSkills";
import { isJobId } from "@/lib/job/jobRow";
import { parseReview, type ReviewInput } from "@/lib/job/review";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";

/**
 * True when the change was saved.
 * These do not refresh the page, because it stops existing. The screen leaves and refreshes instead.
 */
type ActionResult = Promise<boolean>;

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
    const withProof = skills.map((skill) => {
      const proof = previous.find(({ name, result }) => name === skill.name && result === skill.result)?.proof;
      return { ...skill, proof: proof ?? undefined };
    });
    await insertJobSkills(sql, user.id, jobId, withProof);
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
