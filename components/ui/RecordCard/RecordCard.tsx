import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Emphasis, Tone } from "@/theme/tone";
import styles from "./RecordCard.module.css";

type RecordCardProps = {
  tone: Tone;
  /** "strong" adds a colored edge. "muted" fades finished items. */
  emphasis?: Emphasis;
  /** One or more status labels. */
  status: ReactNode;
  timestamp: string;
  avatar: ReactNode;
  title: string;
  subtitle: string;
  footer: ReactNode;
  className?: string;
  children: ReactNode;
};

/** A card for one item in a grid, such as a job or a contact. Must be placed inside a CardGrid. */
export function RecordCard({
  tone,
  emphasis = "normal",
  status,
  timestamp,
  avatar,
  title,
  subtitle,
  footer,
  className,
  children,
}: RecordCardProps) {
  return (
    <Card component="li" data-tone={tone} className={clsx(styles.recordCard, styles[emphasis], className)}>
      <div className={styles.header}>
        <div className={styles.status}>{status}</div>
        <Typography variant="body2" component="span" color="textSecondary">
          {timestamp}
        </Typography>
      </div>
      <div className={styles.identity}>
        {avatar}
        <div className={styles.names}>
          <Typography variant="h4" component="h2" className={styles.title}>
            {title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {subtitle}
          </Typography>
        </div>
      </div>
      {children}
      <div className={styles.footer}>{footer}</div>
    </Card>
  );
}
