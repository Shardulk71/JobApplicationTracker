"use client";

import { useState, useTransition } from "react";
import { changeJobStatus } from "@/app/(app)/jobs/[jobId]/actions";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { JOB_STATUSES } from "@/lib/status";
import { joinParts } from "@/lib/text";
import type { Job, JobStatus } from "@/lib/types";
import { JobTopBar } from "../JobTopBar/JobTopBar";
import { StatusMenu } from "./StatusMenu";

type JobHeaderProps = {
  job: Pick<Job, "id" | "title" | "company" | "location" | "workplace" | "salary" | "status" | "needsReview">;
  /** Set when parts of the page are made up. */
  isSample: boolean;
};

export function JobHeader({ job, isSample }: JobHeaderProps) {
  const showNotice = useNotice();
  const [status, setStatus] = useState(job.status);
  const [isPending, startTransition] = useTransition();
  const { label, tone } = JOB_STATUSES[status];
  const place = joinParts([job.location, job.workplace], " / ");

  function changeStatus(nextStatus: JobStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    startTransition(async () => {
      const isSaved = await changeJobStatus(job.id, nextStatus).catch(() => false);
      if (!isSaved) setStatus(previousStatus);
      showNotice(
        isSaved
          ? `Status changed to ${JOB_STATUSES[nextStatus].label}.`
          : "Could not change the status. Please try again.",
      );
    });
  }

  return (
    <JobTopBar
      title={`${job.title} · ${job.company}`}
      labels={
        <>
          <StatusLabel tone={tone} size="small">
            {label}
          </StatusLabel>
          {job.needsReview && <ReviewLabel />}
        </>
      }
      subtitle={joinParts([place, job.salary])}
    >
      {isSample && <StatusLabel tone="neutral">Includes sample data</StatusLabel>}
      <StatusMenu status={status} disabled={isPending} onChange={changeStatus} />
    </JobTopBar>
  );
}
