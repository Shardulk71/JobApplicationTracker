import CircularProgress from "@mui/material/CircularProgress";
import clsx from "clsx";
import type { Tone } from "@/theme/tone";
import { CountUp } from "../CountUp/CountUp";
import styles from "./MatchRing.module.css";

const DIAMETERS = { small: 36, medium: 44, large: 52 } as const;

type MatchRingProps = {
  /** From 0 to 100. Use calculateMatch in lib/job/match.ts for real jobs. */
  value: number;
  size?: keyof typeof DIAMETERS;
  tone?: Tone;
  className?: string;
};

export function MatchRing({ value, size = "medium", tone = "primary", className }: MatchRingProps) {
  return (
    <span
      role="img"
      aria-label={`${value}% match with this job post`}
      data-tone={tone}
      className={clsx(styles.matchRing, styles[size], className)}
    >
      <CircularProgress
        aria-hidden="true"
        variant="determinate"
        enableTrackSlot
        value={value}
        size={DIAMETERS[size]}
        thickness={4.2}
        classes={{ track: styles.track, circle: styles.circle }}
      />
      <span className={styles.value}>
        {/* Small rings come many to a page, where counting would distract. */}
        {size === "small" ? `${value}%` : <CountUp value={value} suffix="%" />}
      </span>
    </span>
  );
}
