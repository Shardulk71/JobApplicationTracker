import clsx from "clsx";
import type { ReactNode } from "react";
import { StatusDot } from "@/components/ui/labels/StatusDot/StatusDot";
import type { Tone } from "@/theme/tone";
import styles from "./StatusLabel.module.css";

type StatusLabelProps = {
  tone: Tone;
  size?: "small" | "medium";
  /** Replaces the dot. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** A colored dot or icon with an uppercase label, so color is never the only signal. */
export function StatusLabel({ tone, size = "medium", icon, className, children }: StatusLabelProps) {
  return (
    <span data-tone={tone} className={clsx(styles.statusLabel, size === "small" && styles.small, className)}>
      {icon ?? <StatusDot />}
      {children}
    </span>
  );
}
