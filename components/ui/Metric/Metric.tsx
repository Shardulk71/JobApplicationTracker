import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Tone } from "@/theme/tone";
import styles from "./Metric.module.css";

type MetricProps = {
  label: string;
  value: ReactNode;
  tone?: Tone;
  className?: string;
};

/** A headline number under its label. */
export function Metric({ label, value, tone = "primary", className }: MetricProps) {
  return (
    <div data-tone={tone} className={clsx(styles.metric, className)}>
      <Typography variant="overline" color="textSecondary">
        {label}
      </Typography>
      <Typography variant="h2" component="span" className={styles.value}>
        {value}
      </Typography>
    </div>
  );
}
