"use client";

import { useState } from "react";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { JOB_STATUSES } from "@/lib/status";
import type { Job, JobStatus } from "@/lib/types";
import { JobTopBar } from "../JobTopBar/JobTopBar";
import { StatusMenu } from "./StatusMenu";

type JobHeaderProps = {
  job: Pick<Job, "title" | "company" | "location" | "workplace" | "salary" | "status" | "needsReview">;
};

export function JobHeader({ job }: JobHeaderProps) {
  const showNotice = useNotice();
  const [status, setStatus] = useState(job.status);
  const { label, tone } = JOB_STATUSES[status];
  const place = [job.location, job.workplace].filter(Boolean).join(" / ");

  // TODO: save through a server action once the database is ready.
  function changeStatus(nextStatus: JobStatus) {
    setStatus(nextStatus);
    showNotice(`Status changed to ${JOB_STATUSES[nextStatus].label}. This is sample data, so it is not saved.`);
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
      subtitle={[place, job.salary].filter(Boolean).join(" · ")}
    >
      <StatusLabel tone="neutral">Sample data</StatusLabel>
      <StatusMenu status={status} onChange={changeStatus} />
    </JobTopBar>
  );
}
