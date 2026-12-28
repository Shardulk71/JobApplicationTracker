import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { ReactNode } from "react";
import { TopBar } from "@/components/layout/TopBar/TopBar";
import { ArrowBackIcon } from "@/components/ui/icons/icons";
import styles from "./JobTopBar.module.css";

type JobTopBarProps = {
  title: string;
  /** Status labels shown beside the title. */
  labels: ReactNode;
  subtitle: string;
  /** Shown at the right, usually buttons. */
  children: ReactNode;
};

/** The top bar for one job. Replaces the main menu so the job stays in focus. */
export function JobTopBar({ title, labels, subtitle, children }: JobTopBarProps) {
  return (
    <TopBar className={styles.jobTopBar}>
      <IconButton component={Link} href="/jobs" aria-label="Back to My Jobs" className={styles.back}>
        <ArrowBackIcon className={styles.backIcon} />
      </IconButton>
      <div className={styles.heading}>
        <div className={styles.titleRow}>
          <Typography variant="h4" component="h1">
            {title}
          </Typography>
          {labels}
        </div>
        <Typography variant="body2" color="textSecondary">
          {subtitle}
        </Typography>
      </div>
      {children}
    </TopBar>
  );
}
