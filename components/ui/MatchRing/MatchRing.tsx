import CircularProgress from "@mui/material/CircularProgress";
import clsx from "clsx";
import styles from "./MatchRing.module.css";

type MatchRingProps = {
  /** From 0 to 100. Use calculateMatch in lib/match.ts for real jobs. */
  value: number;
  className?: string;
};

export function MatchRing({ value, className }: MatchRingProps) {
  return (
    <span className={clsx(styles.matchRing, className)} role="img" aria-label={`${value}% match with this job post`}>
      <CircularProgress
        aria-hidden="true"
        variant="determinate"
        enableTrackSlot
        value={value}
        size={52}
        thickness={4.2}
        classes={{ track: styles.track, circle: styles.circle }}
      />
      <span className={styles.value}>{value}%</span>
    </span>
  );
}
