"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import clsx from "clsx";
import { useLayoutEffect, useRef } from "react";
import type { Tone } from "@/theme/tone";
import chipStyles from "../glossyChip.module.css";
import styles from "./SegmentedControl.module.css";

type SegmentedControlProps<Value extends string> = {
  /** Describes the choice to screen readers, such as "Filter updates". */
  label: string;
  /** A tone colors the option when it is selected. It also adds a colored dot and count, unless the count is 0. */
  options: { value: Value; label: string; count?: number; tone?: Tone }[];
  /** Null when nothing is chosen yet. */
  value: Value | null;
  onChange: (value: Value) => void;
  /**
   * "compact" is for answers in cards and forms. The others filter a list: "pill" fits in a card header, and "rail"
   * fills the page width with equal options and can wrap.
   */
  variant?: "compact" | "pill" | "rail";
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
  const chipRef = useRef<HTMLSpanElement>(null);
  const slideFrom = useRef<DOMRect | null>(null);

  // The chip is drawn inside the selected option, so after a change it is told where to slide from.
  useLayoutEffect(() => {
    const chip = chipRef.current;
    const option = chip?.parentElement;
    const from = slideFrom.current;
    slideFrom.current = null;
    if (!chip || !option || !from) return;

    const to = option.getBoundingClientRect();
    chip.style.setProperty("--from-x", `${from.left - to.left}px`);
    chip.style.setProperty("--from-y", `${from.top - to.top}px`);
    chip.style.setProperty("--from-scale", String(from.width / to.width));
  }, [value]);

  function handleChange(next: Value | null) {
    // MUI sends null when the selected option is clicked again.
    if (next === null) return;
    // Measured now, so a second click during a slide carries on from where the chip is.
    slideFrom.current = chipRef.current?.getBoundingClientRect() ?? null;
    onChange(next);
  }

  return (
    <ToggleButtonGroup
      exclusive
      aria-label={label}
      value={value}
      onChange={(_, next: Value | null) => handleChange(next)}
      className={clsx(styles.segmentedControl, styles[variant], className)}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          value={option.value}
          data-tone={option.tone}
          className={clsx(styles.option, option.count === 0 && styles.empty)}
          classes={{ selected: styles.selected }}
        >
          {option.value === value && (
            <span ref={chipRef} className={clsx(styles.chip, variant !== "compact" && chipStyles.glossyChip)} />
          )}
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
