"use client";

import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { TopBar } from "@/components/layout/TopBar/TopBar";
import { ArrowBackIcon } from "@/components/ui/icons/icons";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import { JOB_STATUSES } from "@/lib/status";
import type { Job, JobStatus } from "@/lib/types";
import styles from "./JobHeader.module.css";
import { StatusMenu } from "./StatusMenu";

type JobHeaderProps = {
  job: Pick<Job, "title" | "company" | "location" | "workplace" | "salary" | "status" | "needsReview">;
};

/** The top bar inside a job. Replaces the main menu so the job stays in focus. */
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
    <TopBar className={styles.jobHeader}>
      <IconButton component={Link} href="/jobs" aria-label="Back to My Jobs" className={styles.back}>
        <ArrowBackIcon className={styles.backIcon} />
      </IconButton>
      <div className={styles.heading}>
        <div className={styles.titleRow}>
          <Typography variant="h4" component="h1">
            {job.title} · {job.company}
          </Typography>
          <StatusLabel tone={tone} size="small">
            {label}
          </StatusLabel>
          {job.needsReview && <ReviewLabel />}
        </div>
        <Typography variant="body2" color="textSecondary">
          {[place, job.salary].filter(Boolean).join(" · ")}
        </Typography>
      </div>
      <StatusLabel tone="neutral">Sample data</StatusLabel>
      <StatusMenu status={status} onChange={changeStatus} />
    </TopBar>
  );
}
