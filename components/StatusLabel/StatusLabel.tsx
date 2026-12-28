import type { ReactNode } from "react";
import styles from "./StatusLabel.module.css";

type StatusLabelProps = {
  tone: "primary" | "secondary" | "tertiary" | "error";
  children: ReactNode;
};

/** Colored dot plus an uppercase label, so color is never the only signal. */
export function StatusLabel({ tone, children }: StatusLabelProps) {
  return <span className={`${styles.root} ${styles[tone]}`}>{children}</span>;
}
