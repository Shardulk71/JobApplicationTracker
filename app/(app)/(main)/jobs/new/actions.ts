"use server";

import { revalidatePath } from "next/cache";
import type postgres from "postgres";
import { askGemini } from "@/lib/ai/gemini";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { insertJobSkills } from "@/lib/data/jobSkills";
import { getResumeInsights } from "@/lib/data/tracker";
import { parseJobLink } from "@/lib/job/jobLink";
import { getPostError } from "@/lib/jobPost/jobPost";
import { getReadingInput, parseReading, READING_INSTRUCTIONS, READING_SCHEMA } from "@/lib/jobPost/jobReading";
import { applyLayout, getNumberedPost } from "@/lib/jobPost/postLayout";
import { getPostLines } from "@/lib/jobPost/postLines";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import { cleanPastedText } from "@/lib/utils/pastedText";
import { joinParts } from "@/lib/utils/text";

type AddJobResult = { jobId: string } | { error: string };

/** Reads a pasted job post with the AI and saves it as a job to review. The link is saved but never opened or sent to the AI. */
export async function addJob(text: string, link: string): Promise<AddJobResult> {
  const user = await requireUser();
  const postError = getPostError(text);
  if (postError) return { error: postError };
  const source = parseJobLink(link);
  if ("error" in source) return { error: source.error };
  const post = cleanPastedText(text);

  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  const resumeInsights = await getResumeInsights();
  const answer = await askGemini({
    instructions: READING_INSTRUCTIONS,
    input: getReadingInput(getNumberedPost(post), resumeInsights),
    schema: READING_SCHEMA,
  });
  const reading = answer && parseReading(answer, post, resumeInsights, new Date());
  if (!reading) return { error: "The AI could not read this post right now. Wait a few minutes, then try again" };

  const { details, skills, summary, companySummary } = reading;
  // The review screen still shows everything that was pasted, until the user saves the job.
  const savedPost = applyLayout(post, reading.layout);
  const missing = joinParts([!details.title && "job title", !details.company && "company name"], " or ");
  if (missing) return { error: `We could not find the ${missing}. Add it at the top of the post, then try again` };

  // One transaction, so a job is never saved without its skills.
  const jobId = await queryAsUser(user.id, async (sql) => {
    const [job] = await sql<{ id: string }[]>`
      insert into app.jobs
        (user_id, title, company, location, salary, workplace, deadline, summary, company_summary, source_url, full_description, review_text)
      values (
        ${user.id}, ${details.title}, ${details.company}, nullif(${details.location}, ''),
        nullif(${details.salary}, ''), nullif(${details.workplace}, ''), nullif(${details.deadline}, ''),
        ${summary}, ${companySummary}, ${source.url}, ${savedPost},
        ${sql.json(getPostLines(post, details) as postgres.JSONValue)}
      )
      returning id`;
    await insertJobSkills(sql, user.id, job.id, skills);
    return job.id;
  });
  revalidatePath("/", "layout");
  return { jobId };
}
