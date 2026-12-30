"use server";

import { revalidatePath } from "next/cache";
import type postgres from "postgres";
import { askGemini } from "@/lib/ai/gemini";
import { redactContactDetails } from "@/lib/ai/redact";
import { countAiUse, LIMIT_MESSAGE } from "@/lib/data/aiUses";
import { getResumeError } from "@/lib/resume/resume";
import { parseResumeInsights, RESUME_INSTRUCTIONS, RESUME_SCHEMA, type ResumeInsight } from "@/lib/resume/resumeReading";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import { cleanPastedText } from "@/lib/utils/pastedText";

type ReadResumeResult = { insightCount: number } | { error: string };

/** Has the AI list what a resume shows, and saves only that list. Never store or log the text. */
export async function readResume(text: string, hasConsented: boolean): Promise<ReadResumeResult> {
  const user = await requireUser();
  if (hasConsented !== true) return { error: "Tick the consent box first" };
  const textError = getResumeError(text);
  if (textError) return { error: textError };

  // The browser already removed these. Repeated because anyone can call this action directly.
  const resume = redactContactDetails(cleanPastedText(text), user.name).text;

  if (!(await countAiUse(user.id))) return { error: LIMIT_MESSAGE };
  const answer = await askGemini({ instructions: RESUME_INSTRUCTIONS, input: resume, schema: RESUME_SCHEMA });
  const insights = answer && parseResumeInsights(answer, resume);
  if (!insights) return { error: "The AI could not read your resume right now. Wait a few minutes, then try again" };
  if (insights.length === 0) return { error: "No skills or experience were found in this text. Check that it is your resume" };

  await queryAsUser(
    user.id,
    (sql) => sql`
      insert into app.resume_insights (user_id, insights, ai_consent_at)
      values (${user.id}, ${sql.json(insights as postgres.JSONValue)}, now())
      on conflict (user_id) do update set insights = excluded.insights, ai_consent_at = excluded.ai_consent_at`,
  );
  revalidatePath("/", "layout");
  return { insightCount: insights.length };
}

/** Removes one insight. Removing the last one deletes the record, as if the user had deleted everything. */
export async function removeResumeInsight(insight: Pick<ResumeInsight, "kind" | "name" | "proof" | "organization">): Promise<boolean> {
  const user = await requireUser();
  const { kind, name, proof, organization = "" } = insight ?? {};
  if (![kind, name, proof, organization].every((value) => typeof value === "string")) return false;

  await queryAsUser(user.id, async (sql) => {
    await sql`
      update app.resume_insights set insights = (
        select coalesce(jsonb_agg(item order by position), '[]')
        from jsonb_array_elements(insights) with ordinality as list(item, position)
        where not (item->>'kind' = ${kind} and item->>'name' = ${name} and item->>'proof' = ${proof}
          and coalesce(item->>'organization', '') = ${organization})
      )
      where user_id = ${user.id}`;
    await sql`delete from app.resume_insights where user_id = ${user.id} and insights = '[]'`;
  });
  revalidatePath("/", "layout");
  return true;
}

export async function deleteResumeInsights(): Promise<boolean> {
  const user = await requireUser();
  await queryAsUser(user.id, (sql) => sql`delete from app.resume_insights where user_id = ${user.id}`);
  revalidatePath("/", "layout");
  return true;
}
