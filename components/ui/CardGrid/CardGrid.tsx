import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./CardGrid.module.css";

type CardGridProps = {
  /** Describes the list to screen readers. */
  label: string;
  className?: string;
  /** RecordCards, or other <li> elements. */
  children: ReactNode;
};

/** Fits as many columns as the width allows. */
export function CardGrid({ label, className, children }: CardGridProps) {
  return (
    <ul aria-label={label} className={clsx(styles.cardGrid, className)}>
      {children}
    </ul>
  );
}
