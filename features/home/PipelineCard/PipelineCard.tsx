"use client";

import { useState } from "react";
import { FlipCard } from "@/components/ui/FlipCard/FlipCard";
import { Metric } from "@/components/ui/Metric/Metric";
import type { ChatSummary } from "@/lib/summary";
import type { JobStatus } from "@/lib/types";
import { ChatFunnel } from "./ChatFunnel";
import { JobPipeline } from "./JobPipeline";
import styles from "./PipelineCard.module.css";

type PipelineCardProps = {
  jobCounts: Record<JobStatus, number>;
  averageMatch: number | null;
  chats: ChatSummary;
};

const formatPercent = (value: number | null) => (value === null ? "–" : `${value}%`);

/** Shows the job pipeline, and flips to show the coffee chat funnel. */
export function PipelineCard({ jobCounts, averageMatch, chats }: PipelineCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const metrics = (
    <div className={styles.metrics}>
      <Metric label="Avg JD match" value={formatPercent(averageMatch)} />
      <Metric label="Chat reply rate" value={formatPercent(chats.replyRate)} tone="tertiary" />
    </div>
  );

  return (
    <FlipCard
      isFlipped={isFlipped}
      front={<JobPipeline jobCounts={jobCounts} chats={chats} metrics={metrics} onFlip={() => setIsFlipped(true)} />}
      back={<ChatFunnel chats={chats} metrics={metrics} onFlip={() => setIsFlipped(false)} />}
    />
  );
}
