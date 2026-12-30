"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import clsx from "clsx";
import type { Tone } from "@/theme/tone";
import styles from "./SegmentedControl.module.css";

type SegmentedControlProps<Value extends string> = {
  /** Describes the choice to screen readers, such as "Filter updates". */
  label: string;
  /** A tone adds a colored dot and count, unless the count is 0. */
  options: { value: Value; label: string; count?: number; tone?: Tone }[];
  /** Null when nothing is chosen yet. */
  value: Value | null;
  onChange: (value: Value) => void;
  /** "compact" fits in a card header. "rail" fills the page width with equal options and can wrap. */
  variant?: "compact" | "rail";
  className?: string;
};

/** A choice between a few options. Once one is selected, it can be changed but not cleared. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
  variant = "compact",
  className,
}: SegmentedControlProps<Value>) {
  return (
    <ToggleButtonGroup
      exclusive
      aria-label={label}
      value={value}
      // MUI sends null when the selected option is clicked again.
      onChange={(_, next: Value | null) => next !== null && onChange(next)}
      className={clsx(styles.segmentedControl, styles[variant], className)}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          value={option.value}
          data-tone={option.count === 0 ? undefined : option.tone}
          className={clsx(styles.option, option.count === 0 && styles.empty)}
          classes={{ selected: styles.selected }}
        >
          {option.tone && option.count !== 0 && <span className={styles.dot} />}
          {option.label}
          {option.count !== undefined && (
            <>
              {" "}
              <span className={styles.count}>{option.count}</span>
            </>
          )}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
