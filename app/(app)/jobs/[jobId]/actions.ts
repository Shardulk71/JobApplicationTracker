"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { getNewsSearch, parseNews } from "@/lib/companyNews";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { insertJobSkills } from "@/lib/data/jobSkills";
import { getJob, getResumeInsights } from "@/lib/data/tracker";
import { queryAsUser } from "@/lib/db";
import { searchExa } from "@/lib/exa";
import { askGemini } from "@/lib/gemini";
import { getPostForAi } from "@/lib/jobPost";
import { getReadingInput } from "@/lib/jobReading";
import { isJobId } from "@/lib/jobRow";
import { parseReview, type ReviewInput } from "@/lib/review";
import { getSummaryInput, parseSummary, SUMMARY_INSTRUCTIONS, SUMMARY_SCHEMA } from "@/lib/roleSummary";
import { JOB_STATUS_ORDER } from "@/lib/status";
import type { JobStatus } from "@/lib/types";
import { getDraftProblems, parseWhyAnswer, WHY_INSTRUCTIONS, WHY_SCHEMA } from "@/lib/whyAnswer";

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

/** Nothing when it worked, because the page refreshes with the result. */
type RequestResult = Promise<{ error: string } | undefined>;

const AI_ERROR = "The AI could not do this right now. Wait a few minutes, then try again";

/**
 * Has the AI summarize a saved post, for jobs added without a summary. A summary that is already there is kept,
 * unless the user asked to replace the one about the company.
 */
export async function writeSummary(jobId: string, replaceCompany = false): RequestResult {
  const user = await requireUser();
  const post = await getSavedPost(user.id, jobId);
  if (!post) return { error: "No job post was saved for this job" };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const answer = await askGemini({
    instructions: SUMMARY_INSTRUCTIONS,
    input: getSummaryInput(getPostForAi(post)),
    schema: SUMMARY_SCHEMA,
  });
  const result = answer && parseSummary(answer, post);
  if (!result) return { error: AI_ERROR };

  await queryAsUser(
    user.id,
    (sql) => sql`
      update app.jobs set
        summary = coalesce(summary, ${result.summary}),
        company_summary = case
          when ${replaceCompany === true}::boolean then ${result.companySummary}
          else coalesce(company_summary, ${result.companySummary})
        end
      where id = ${jobId} and user_id = ${user.id}`,
  );
  revalidatePath("/", "layout");
}

/** Searches for recent news about the company. Only its name is sent. */
export async function findNews(jobId: string): RequestResult {
  const user = await requireUser();
  const job = await getJob(jobId);
  if (!job) return { error: "This job could not be found" };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const now = new Date();
  const news = parseNews(await searchExa(getNewsSearch(job, now)), job, now);
  if (!news) return { error: "News search is not available right now. Try Google News instead" };

  await queryAsUser(
    user.id,
    (sql) => sql`update app.jobs set news = ${sql.json(news)} where id = ${jobId} and user_id = ${user.id}`,
  );
  revalidatePath("/", "layout");
}

/** Drafts an answer to "Why do you want to work here?" and replaces the last draft. */
export async function draftWhyAnswer(jobId: string): RequestResult {
  const user = await requireUser();
  const post = await getSavedPost(user.id, jobId);
  if (!post) return { error: "No job post was saved for this job" };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const insights = await getResumeInsights();
  const getProblems = (draft: string) => getDraftProblems(draft, insights !== null);
  const drafts: string[] = [];
  // A second try when the first is too short or sounds like AI, then the better one is kept.
  for (let attempt = 0; attempt < 2; attempt++) {
    const answer = await askGemini({
      instructions: WHY_INSTRUCTIONS,
      input: getReadingInput(getPostForAi(post), insights),
      schema: WHY_SCHEMA,
    });
    const draft = answer && parseWhyAnswer(answer, post, insights);
    if (draft) drafts.push(draft);
    if (!answer || (draft && getProblems(draft) === 0)) break;
  }
  const draft = drafts.sort((a, b) => getProblems(a) - getProblems(b))[0];
  if (!draft) return { error: AI_ERROR };

  await queryAsUser(
    user.id,
    (sql) => sql`update app.jobs set why_answer = ${draft} where id = ${jobId} and user_id = ${user.id}`,
  );
  revalidatePath("/", "layout");
}

async function getSavedPost(userId: string, jobId: string): Promise<string | null> {
  if (!isJobId(jobId)) return null;
  const [job] = await queryAsUser(
    userId,
    (sql) => sql<{ full_description: string | null }[]>`
      select full_description from app.jobs where id = ${jobId} and user_id = ${userId}`,
  );
  return job?.full_description ?? null;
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
