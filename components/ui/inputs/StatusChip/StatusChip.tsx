"use client";

import Chip from "@mui/material/Chip";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import { useState, type ComponentType } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/icons";
import styles from "./StatusChip.module.css";
import { StatusPicker, type StatusPickerProps } from "./StatusPicker";

type StatusChipProps<Status extends string> = StatusPickerProps<Status> & {
  /** Adds the same icon as in the row of statuses. */
  showIcon?: boolean;
  /** Shows the status without a way to change it. */
  isReadOnly?: boolean;
};

/** A status in its color. Press it to pick another one. */
export function StatusChip<Status extends string>({ showIcon = false, isReadOnly = false, ...picker }: StatusChipProps<Status>) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const { name, value, details, icons } = picker;
  const { label, tone } = details[value];
  const StatusIcon: ComponentType<SvgIconProps> = icons[value];
  const icon = showIcon ? <StatusIcon className={styles.icon} /> : undefined;

  if (isReadOnly) return <Chip icon={icon} label={label} size="small" data-tone={tone} className={styles.chip} />;

  return (
    <>
      <Chip
        component="button"
        type="button"
        size="small"
        icon={icon}
        label={
          <span className={styles.label}>
            {label}
            <ChevronDownIcon className={styles.arrow} />
          </span>
        }
        data-tone={tone}
        data-open={anchor !== null || undefined}
        aria-haspopup="dialog"
        aria-expanded={anchor !== null}
        aria-label={`${label}. Change status for ${name}`}
        onClick={(event) => setAnchor(event.currentTarget)}
        className={styles.chip}
      />
      <StatusPicker {...picker} anchor={anchor} onClose={() => setAnchor(null)} />
    </>
  );
}
