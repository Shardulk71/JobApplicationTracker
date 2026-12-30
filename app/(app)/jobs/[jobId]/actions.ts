"use server";

import { revalidatePath } from "next/cache";
import { isJobId } from "@/lib/job/jobRow";
import { JOB_STATUS_ORDER } from "@/lib/job/status";
import { requireUser } from "@/lib/server/auth";
import { queryAsUser } from "@/lib/server/db";
import type { JobStatus } from "@/lib/types";

/** True when the change was saved. */
export async function changeJobStatus(jobId: string, status: JobStatus): Promise<boolean> {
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
