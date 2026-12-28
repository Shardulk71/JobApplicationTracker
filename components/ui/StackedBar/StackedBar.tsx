import clsx from "clsx";
import type { CSSProperties } from "react";
import type { Tone } from "@/theme/tone";
import styles from "./StackedBar.module.css";

type StackedBarProps = {
  segments: { id: string; value: number; tone: Tone }[];
  className?: string;
};

/** Shows how a total is split. Decorative: list the numbers as text beside it. */
export function StackedBar({ segments, className }: StackedBarProps) {
  return (
    <div aria-hidden="true" className={clsx(styles.stackedBar, className)}>
      {segments
        .filter((segment) => segment.value > 0)
        .map(({ id, value, tone }) => (
          <span
            key={id}
            data-tone={tone}
            className={styles.segment}
            style={{ "--segment-value": value } as CSSProperties}
          />
        ))}
    </div>
  );
}
