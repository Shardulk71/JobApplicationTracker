import clsx from "clsx";
import type { Tone } from "@/theme/tone";
import styles from "./StatusDot.module.css";

type StatusDotProps = {
  /** Leave out to use the tone of the parent. */
  tone?: Tone;
  className?: string;
};

/** Decorative: always place it beside text that says the same thing. */
export function StatusDot({ tone, className }: StatusDotProps) {
  return <span aria-hidden="true" data-tone={tone} className={clsx(styles.statusDot, className)} />;
}
