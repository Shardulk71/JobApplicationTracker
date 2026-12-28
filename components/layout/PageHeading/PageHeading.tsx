import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./PageHeading.module.css";

type PageHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Shown at the right, such as a search box or status. */
  aside?: ReactNode;
  className?: string;
};

export function PageHeading({ title, description, aside, className }: PageHeadingProps) {
  return (
    <div className={clsx(styles.pageHeading, className)}>
      <div className={styles.text}>
        <Typography variant="h1">{title}</Typography>
        {description && <Typography color="textSecondary">{description}</Typography>}
      </div>
      {aside}
    </div>
  );
}
