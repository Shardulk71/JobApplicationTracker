import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import styles from "./EmptyState.module.css";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  /** The next step, usually one button. */
  action?: ReactNode;
  className?: string;
};

/** Fills a space that has nothing to show, and says what to do next. */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={clsx(styles.emptyState, className)}>
      <ToneAvatar shape="square">{icon}</ToneAvatar>
      <Typography variant="h3" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="textSecondary">
        {description}
      </Typography>
      {action}
    </div>
  );
}
