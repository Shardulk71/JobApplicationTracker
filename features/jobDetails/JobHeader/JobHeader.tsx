import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { JobStatusChip } from "@/features/jobs/JobStatusChip/JobStatusChip";
import { ReviewLabel } from "@/features/jobs/ReviewLabel/ReviewLabel";
import type { Job } from "@/lib/types";
import { joinParts } from "@/lib/utils/text";
import { JobTopBar } from "../JobTopBar/JobTopBar";

type JobHeaderProps = {
  job: Job;
  /** Set when parts of the page are made up. */
  isSample: boolean;
};

export function JobHeader({ job, isSample }: JobHeaderProps) {
  const place = joinParts([job.location, job.workplace], " / ");

  return (
    <JobTopBar
      title={`${job.title} · ${job.company}`}
      labels={
        <>
          <JobStatusChip job={job} />
          {job.needsReview && <ReviewLabel />}
        </>
      }
      subtitle={joinParts([place, job.salary, job.savedOn && `Saved ${job.savedOn}`])}
    >
      {isSample && <StatusLabel tone="neutral">Includes sample data</StatusLabel>}
    </JobTopBar>
  );
}
