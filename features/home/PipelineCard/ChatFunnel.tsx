import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { ProgressBar } from "@/components/ui/ProgressBar/ProgressBar";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import { CHAT_STATUSES } from "@/lib/status";
import { toPercent } from "@/lib/percent";
import type { ChatSummary } from "@/lib/summary";
import type { Tone } from "@/theme/tone";
import styles from "./ChatFunnel.module.css";
import { FlipFooter } from "./FlipFooter";

type ChatFunnelProps = {
  chats: ChatSummary;
  metrics: ReactNode;
  onFlip: () => void;
};

export function ChatFunnel({ chats, metrics, onFlip }: ChatFunnelProps) {
  const steps: { label: string; count: number; tone: Tone }[] = [
    { label: "Reached out", count: chats.reachedOut, tone: CHAT_STATUSES.reachedOut.tone },
    { label: "Replied", count: chats.replied, tone: CHAT_STATUSES.inTalks.tone },
    { label: "Agreed to chat", count: chats.agreed, tone: CHAT_STATUSES.agreed.tone },
    { label: "Offered to refer", count: chats.offeredToRefer, tone: CHAT_STATUSES.offeredToRefer.tone },
  ];

  return (
    <SectionCard eyebrow="Coffee chats" title="Coffee Chat Funnel" aside={metrics}>
      <ul className={styles.steps}>
        {steps.map(({ label, count, tone }) => (
          <li key={label} className={styles.step}>
            <Typography variant="body2" component="span" className={styles.stepLabel}>
              {label}
            </Typography>
            <ProgressBar value={toPercent(count, chats.reachedOut)} tone={tone} size="medium" className={styles.stepBar} />
            <span className={styles.stepCount}>{count}</span>
          </li>
        ))}
      </ul>
      <FlipFooter buttonLabel="Back to Jobs" onFlip={onFlip}>
        Every contact stays linked to one job
      </FlipFooter>
    </SectionCard>
  );
}
