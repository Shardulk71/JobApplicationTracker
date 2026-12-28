import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { ForumIcon } from "@/components/ui/icons/icons";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import { StackedBar } from "@/components/ui/StackedBar/StackedBar";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { JOB_STATUSES } from "@/lib/status";
import type { ChatSummary } from "@/lib/summary";
import { pluralize } from "@/lib/text";
import type { JobStatus } from "@/lib/types";
import { FlipFooter } from "./FlipFooter";
import styles from "./JobPipeline.module.css";

type JobPipelineProps = {
  jobCounts: Record<JobStatus, number>;
  chats: ChatSummary;
  metrics: ReactNode;
  onFlip: () => void;
};

export function JobPipeline({ jobCounts, chats, metrics, onFlip }: JobPipelineProps) {
  const stages = (Object.keys(JOB_STATUSES) as JobStatus[]).map((id) => ({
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
              {stage.value}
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
