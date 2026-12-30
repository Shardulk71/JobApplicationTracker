"use server";

import { revalidatePath } from "next/cache";
import { askGemini } from "@/lib/ai/gemini";
import { getNewsSearch, parseNews } from "@/lib/companyPrep/companyNews";
import { searchExa } from "@/lib/companyPrep/exa";
import { getSummaryInput, parseSummary, SUMMARY_INSTRUCTIONS, SUMMARY_SCHEMA } from "@/lib/companyPrep/roleSummary";
import { getDraftProblems, parseWhyAnswer, WHY_INSTRUCTIONS, WHY_SCHEMA } from "@/lib/companyPrep/whyAnswer";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { getJob, getResumeInsights } from "@/lib/data/tracker";
import { isJobId } from "@/lib/job/jobRow";
import { getPostForAi } from "@/lib/jobPost/jobPost";
import { getReadingInput } from "@/lib/jobPost/jobReading";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import { getExaKey } from "@/lib/server/env";

/** Nothing when it worked, because the page refreshes with the result. */
type RequestResult = Promise<{ error: string } | undefined>;

const AI_ERROR = "The AI could not do this right now. Wait a few minutes, then try again";
const NEWS_ERROR = "News search is not available right now. Try Google News instead";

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
  if (replaceCompany === true && !result.companySummary) {
    return { error: "The AI found nothing about the company this time, so nothing was changed" };
  }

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
  // Checked first, so a search that cannot run does not use up the daily limit.
  if (!getExaKey()) return { error: NEWS_ERROR };
  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const now = new Date();
  const news = parseNews(await searchExa(getNewsSearch(job, now)), job, now);
  if (!news) return { error: NEWS_ERROR };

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
