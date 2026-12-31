"use client";

import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { ReactNode } from "react";
import { TopBar } from "@/components/layout/TopBar/TopBar";
import { ArrowBackIcon } from "@/components/ui/icons/icons";
import styles from "./JobTopBar.module.css";

type JobTopBarProps = {
  title: string;
  /** Shown before the title, such as an avatar. */
  avatar?: ReactNode;
  /** Status labels shown beside the title. */
  labels?: ReactNode;
  subtitle: string;
  /** Where the back arrow goes. */
  back?: { href: string; label: string };
  /** Shown at the right, usually buttons. */
  children?: ReactNode;
};

const MY_JOBS = { href: "/jobs", label: "Back to My Jobs" };

/** The top bar for one job or person. Replaces the main menu so they stay in focus. */
export function JobTopBar({ title, avatar, labels, subtitle, back = MY_JOBS, children }: JobTopBarProps) {
  return (
    <TopBar className={styles.jobTopBar}>
      <IconButton component={Link} href={back.href} aria-label={back.label} className={styles.back}>
        <ArrowBackIcon className={styles.backIcon} />
      </IconButton>
      {avatar}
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
