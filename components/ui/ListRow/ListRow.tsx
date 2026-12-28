import Typography from "@mui/material/Typography";
import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./ListRow.module.css";

type ListRowProps = {
  /** An avatar or icon. */
  leading?: ReactNode;
  title: ReactNode;
  /** Shown beside the title, such as a status. */
  meta?: ReactNode;
  description: ReactNode;
  /** Usually one button. */
  action?: ReactNode;
  className?: string;
};

/** One row in a list. Must be placed inside a <ul>. */
export function ListRow({ leading, title, meta, description, action, className }: ListRowProps) {
  return (
    <li className={clsx(styles.listRow, className)}>
      {leading}
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <Typography variant="subtitle1" component="p">
            {title}
          </Typography>
          {meta}
        </div>
        <Typography variant="body2" className={styles.description}>
          {description}
        </Typography>
      </div>
      {action}
    </li>
  );
}
