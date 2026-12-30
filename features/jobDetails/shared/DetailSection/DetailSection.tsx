import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { useId, type ReactNode } from "react";
import styles from "./DetailSection.module.css";

type DetailSectionProps = {
  title: string;
  /** Short text under the title. */
  description?: ReactNode;
  /** Shown before the title, such as a match ring. */
  leading?: ReactNode;
  /** Shown at the right, usually one button. */
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
};

/** One titled part of a card that holds several. The title names the section for screen readers. */
export function DetailSection({ title, description, leading, aside, className, children }: DetailSectionProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className={clsx(styles.detailSection, className)}>
      <div className={styles.header}>
        {leading}
        <div className={styles.heading}>
          <Typography id={titleId} variant="h4" component="h2">
            {title}
          </Typography>
          {description && (
            <Typography variant="body2" color="textSecondary">
              {description}
            </Typography>
          )}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
