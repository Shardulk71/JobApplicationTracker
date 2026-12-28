import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import styles from "./InsightGroup.module.css";

type InsightGroupProps = {
  label: string;
  count: number;
  /** Gets the heading, so a carousel can put it beside its arrows. */
  children: (heading: ReactNode) => ReactNode;
};

/** One titled part of the insights card. Shows nothing when it is empty. */
export function InsightGroup({ label, count, children }: InsightGroupProps) {
  if (count === 0) return null;
  const heading = (
    <Typography variant="overline" component="h3" color="textSecondary">
      {label} ({count})
    </Typography>
  );
  return <div className={styles.insightGroup}>{children(heading)}</div>;
}
