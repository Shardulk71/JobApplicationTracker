import LinearProgress from "@mui/material/LinearProgress";
import clsx from "clsx";
import type { Tone } from "@/theme/tone";
import styles from "./ProgressBar.module.css";

type ProgressBarProps = {
  /** From 0 to 100. */
  value: number;
  tone?: Tone;
  size?: "small" | "medium";
  className?: string;
};

/** Decorative: always show the number as text beside it. */
export function ProgressBar({ value, tone = "primary", size = "small", className }: ProgressBarProps) {
  return (
    <LinearProgress
      aria-hidden="true"
      variant="determinate"
      value={value}
      data-tone={tone}
      className={clsx(styles.progressBar, size === "medium" && styles.medium, className)}
      classes={{ bar: styles.bar }}
    />
  );
}
