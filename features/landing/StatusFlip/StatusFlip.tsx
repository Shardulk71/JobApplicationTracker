import type { CSSProperties } from "react";
import { StatusChip } from "@/components/ui/inputs/StatusChip/StatusChip";
import { STATUS_ICONS } from "@/features/chats/ContactStatus/statusIcons";
import { JOB_STATUS_ICONS } from "@/features/jobs/JobStatusChip/jobStatusIcons";
import { CHAT_STATUS_STEPS, CHAT_STATUSES, JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import type { ChatStatus, JobStatus } from "@/lib/types";
import storyParts from "../motion/storyParts.module.css";

const ignore = () => {};

/** The same chip as in the app, for show only. */
export function SampleStatus({ status }: { status: JobStatus | ChatStatus }) {
  const shared = { name: "", onChange: ignore, showIcon: true, isReadOnly: true };
  return status in JOB_STATUSES ? (
    <StatusChip {...shared} value={status as JobStatus} steps={JOB_STATUS_ORDER} details={JOB_STATUSES} icons={JOB_STATUS_ICONS} />
  ) : (
    <StatusChip {...shared} value={status as ChatStatus} steps={CHAT_STATUS_STEPS} details={CHAT_STATUSES} icons={STATUS_ICONS} />
  );
}

type StatusFlipProps = {
  from: JobStatus | ChatStatus;
  to: JobStatus | ChatStatus;
  /** When it changes, from 0 to 1 in the story. */
  at: number;
};

/** A status that changes to another one during a story. */
export function StatusFlip({ from, to, at }: StatusFlipProps) {
  return (
    <span className={storyParts.swap}>
      <span className={storyParts.step} style={{ "--start": -1, "--leave": at } as CSSProperties}>
        <SampleStatus status={from} />
      </span>
      <span className={storyParts.step} style={{ "--start": at + 0.02 } as CSSProperties}>
        <SampleStatus status={to} />
      </span>
    </span>
  );
}
