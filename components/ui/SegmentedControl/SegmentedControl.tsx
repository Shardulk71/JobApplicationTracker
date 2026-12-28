"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import clsx from "clsx";
import styles from "./SegmentedControl.module.css";

type SegmentedControlProps<Value extends string> = {
  /** Describes the choice to screen readers, such as "Filter updates". */
  label: string;
  options: { value: Value; label: string; count?: number }[];
  value: Value;
  onChange: (value: Value) => void;
  className?: string;
};

/** A compact filter where exactly one option is always selected. */
export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<Value>) {
  return (
    <ToggleButtonGroup
      exclusive
      aria-label={label}
      value={value}
      // MUI sends null when the selected option is clicked again.
      onChange={(_, next: Value | null) => next !== null && onChange(next)}
      className={clsx(styles.segmentedControl, className)}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          value={option.value}
          className={styles.option}
          classes={{ selected: styles.selected }}
        >
          {option.label}
          {option.count !== undefined && ` · ${option.count}`}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
