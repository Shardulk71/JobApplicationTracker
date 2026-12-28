import CircularProgress from "@mui/material/CircularProgress";
import clsx from "clsx";
import type { Tone } from "@/theme/tone";
import styles from "./MatchRing.module.css";

const DIAMETERS = { small: 36, medium: 52 } as const;

type MatchRingProps = {
  /** From 0 to 100. Use calculateMatch in lib/match.ts for real jobs. */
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
      className={clsx(styles.matchRing, size === "small" && styles.small, className)}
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
      <span className={styles.value}>{value}%</span>
    </span>
  );
}
