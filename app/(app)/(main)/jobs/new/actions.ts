"use server";

import { revalidatePath } from "next/cache";
import type postgres from "postgres";
import { requireUser } from "@/lib/auth";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { insertJobSkills } from "@/lib/data/jobSkills";
import { getResumeInsights } from "@/lib/data/tracker";
import { queryAsUser } from "@/lib/db";
import { askGemini } from "@/lib/gemini";
import { getPostError, removeSuggestedPeople } from "@/lib/jobPost";
import { getReadingInput, parseReading, READING_INSTRUCTIONS, READING_SCHEMA } from "@/lib/jobReading";
import { cleanPastedText } from "@/lib/pastedText";
import { getPostLines } from "@/lib/postLines";
import { redactContactDetails } from "@/lib/redact";
import { joinParts } from "@/lib/text";

type AddJobResult = { jobId: string } | { error: string };

/** Reads a pasted job post with the AI and saves it as a job to review. */
export async function addJob(text: string): Promise<AddJobResult> {
  const user = await requireUser();
  const postError = getPostError(text);
  if (postError) return { error: postError };
  const post = cleanPastedText(text);

  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };

  // Posts can name a recruiter, so people and contact details are removed from the copy the AI reads.
  const resumeInsights = await getResumeInsights();
  const answer = await askGemini({
    instructions: READING_INSTRUCTIONS,
    input: getReadingInput(redactContactDetails(removeSuggestedPeople(post)).text, resumeInsights),
    schema: READING_SCHEMA,
  });
  const reading = answer && parseReading(answer, post, resumeInsights, new Date());
  if (!reading) return { error: "The AI could not read this post right now. Wait a few minutes, then try again" };

  const { details, skills } = reading;
  const missing = joinParts([!details.title && "job title", !details.company && "company name"], " or ");
  if (missing) return { error: `We could not find the ${missing}. Add it at the top of the post, then try again` };

  // One transaction, so a job is never saved without its skills.
  const jobId = await queryAsUser(user.id, async (sql) => {
    const [job] = await sql<{ id: string }[]>`
      insert into app.jobs
        (user_id, title, company, location, salary, workplace, deadline, full_description, review_text)
      values (
        ${user.id}, ${details.title}, ${details.company}, nullif(${details.location}, ''),
        nullif(${details.salary}, ''), nullif(${details.workplace}, ''), nullif(${details.deadline}, ''),
        ${post}, ${sql.json(getPostLines(post, details) as postgres.JSONValue)}
      )
      returning id`;
    await insertJobSkills(sql, user.id, job.id, skills);
    return job.id;
  });
  revalidatePath("/", "layout");
  return { jobId };
}
