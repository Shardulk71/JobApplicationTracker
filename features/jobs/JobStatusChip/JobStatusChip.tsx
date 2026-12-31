"use client";

import { useOptimistic, useTransition } from "react";
import { changeJobStatus } from "@/app/(app)/jobs/[jobId]/actions";
import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { StatusChip } from "@/components/ui/inputs/StatusChip/StatusChip";
import { JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import type { Job, JobStatus } from "@/lib/types";
import { JOB_STATUS_ICONS } from "./jobStatusIcons";

/** How far an application got. Press it to change that. */
export function JobStatusChip({ job }: { job: Job }) {
  const showNotice = useNotice();
  // Shows the new status at once, and goes back by itself if it cannot be saved.
  const [status, showStatus] = useOptimistic(job.status);
  const [isPending, startTransition] = useTransition();

  /** Leave out undoTo when the step itself is an undo. */
  function setStatus(next: JobStatus, message: string, undoTo?: JobStatus) {
    startTransition(async () => {
      showStatus(next);
      const isSaved = await changeJobStatus(job.id, next).catch(() => false);
      if (!isSaved) return showNotice("Could not change the status. Please try again.");
      showNotice(message, undoTo && { label: "Undo", onClick: () => setStatus(undoTo, "Undone.") });
    });
  }

  return (
    <StatusChip
      name={`${job.title} at ${job.company}`}
      value={status}
      steps={JOB_STATUS_ORDER}
      details={JOB_STATUSES}
      icons={JOB_STATUS_ICONS}
      onChange={(next) => setStatus(next, `${job.title} moved to ${JOB_STATUSES[next].label}.`, status)}
      isPending={isPending}
      showIcon
    />
  );
}
