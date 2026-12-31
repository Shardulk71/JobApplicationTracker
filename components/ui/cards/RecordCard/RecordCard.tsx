import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Emphasis, Tone } from "@/theme/tone";
import glass from "../glassSheen.module.css";
import styles from "./RecordCard.module.css";

type RecordCardProps = {
  tone: Tone;
  /** "strong" adds a colored edge. "muted" fades finished items. */
  emphasis?: Emphasis;
  /** One or more status labels. */
  status: ReactNode;
  /** "top" puts the status above the title, with the time. "belowTitle" puts it under them, always at the same height. */
  statusPlacement?: "top" | "belowTitle";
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
  statusPlacement = "top",
  timestamp,
  avatar,
  title,
  subtitle,
  footer,
  className,
  children,
}: RecordCardProps) {
  const isStatusOnTop = statusPlacement === "top";
  const statusRow = <div className={styles.status}>{status}</div>;
  const time = (
    <Typography variant="body2" component="span" color="textSecondary" className={styles.time}>
      {timestamp}
    </Typography>
  );

  return (
    <Card component="li" data-tone={tone} className={clsx(glass.glassSheen, styles.recordCard, styles[emphasis], className)}>
      {isStatusOnTop && (
        <div className={styles.header}>
          {statusRow}
          {time}
        </div>
      )}
      <div className={clsx(styles.identity, !isStatusOnTop && styles.withStatus)}>
        {avatar}
        <div className={styles.names}>
          <div className={styles.titleRow}>
            <Typography variant="h4" component="h2" className={styles.title}>
              {title}
            </Typography>
            {!isStatusOnTop && time}
          </div>
          <Typography variant="body2" color="textSecondary" title={isStatusOnTop ? undefined : subtitle} className={styles.subtitle}>
            {subtitle}
          </Typography>
          {!isStatusOnTop && statusRow}
        </div>
      </div>
      {children}
      <div className={styles.footer}>{footer}</div>
    </Card>
  );
}
