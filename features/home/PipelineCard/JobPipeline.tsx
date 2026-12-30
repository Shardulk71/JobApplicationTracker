import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { CountUp } from "@/components/ui/charts/CountUp/CountUp";
import { StackedBar } from "@/components/ui/charts/StackedBar/StackedBar";
import { ForumIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import type { ChatSummary } from "@/lib/summary";
import type { JobStatus } from "@/lib/types";
import { pluralize } from "@/lib/utils/text";
import { FlipFooter } from "./FlipFooter";
import styles from "./JobPipeline.module.css";

type JobPipelineProps = {
  jobCounts: Record<JobStatus, number>;
  chats: ChatSummary;
  metrics: ReactNode;
  onFlip: () => void;
};

export function JobPipeline({ jobCounts, chats, metrics, onFlip }: JobPipelineProps) {
  const stages = JOB_STATUS_ORDER.map((id) => ({
    id,
    value: jobCounts[id],
    tone: JOB_STATUSES[id].tone,
    label: JOB_STATUSES[id].shortLabel,
  }));

  return (
    <SectionCard eyebrow="Search overview" title="Pipeline Velocity" aside={metrics}>
      <StackedBar segments={stages} />
      <ul className={styles.stages}>
        {stages.map((stage) => (
          <li key={stage.id} className={styles.stage}>
            <StatusLabel tone={stage.tone} size="small" className={styles.stageLabel}>
              {stage.label}
            </StatusLabel>
            <Typography variant="h3" component="span">
              <CountUp value={stage.value} />
            </Typography>
          </li>
        ))}
      </ul>
      <FlipFooter buttonLabel="Open Chats" onFlip={onFlip} icon={<ForumIcon className={styles.chatIcon} />}>
        <strong className={styles.chatCount}>{pluralize(chats.reachedOut, "coffee chat")}</strong> across{" "}
        {pluralize(chats.jobCount, "role")} · {chats.replied} replied ·{" "}
        {pluralize(chats.offeredToRefer, "referral offer")}
      </FlipFooter>
    </SectionCard>
  );
}
