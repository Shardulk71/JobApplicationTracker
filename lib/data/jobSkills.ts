import "server-only";
import type postgres from "postgres";
import type { Skill } from "@/lib/job/match";

/** Call it in the same transaction as the change to the job, so a job is never saved without its skills. */
export async function insertJobSkills(sql: postgres.TransactionSql, userId: string, jobId: string, skills: Skill[]) {
  for (const { kind = "skill", name, mustHave, result, proof } of skills) {
    await sql`
      insert into app.job_skills (job_id, user_id, kind, name, must_have, result, proof)
      values (${jobId}, ${userId}, ${kind}, ${name}, ${mustHave}, ${result}, ${proof ?? null})`;
  }
}
