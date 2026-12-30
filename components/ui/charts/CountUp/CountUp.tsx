import clsx from "clsx";
import type { CSSProperties } from "react";
import styles from "./CountUp.module.css";

type CountUpProps = {
  /** A whole number. */
  value: number;
  suffix?: string;
  className?: string;
};

/**
 * Counts up from 0 once, when it appears. Drawn by CSS, so the right number is there without JavaScript.
 * Screen readers get only the final number.
 */
export function CountUp({ value, suffix = "", className }: CountUpProps) {
  return (
    <span className={clsx(styles.countUp, className)}>
      <span className={styles.label}>
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className={styles.number} style={{ "--count-to": value } as CSSProperties} />
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}
