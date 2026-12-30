import clsx from "clsx";
import type { CSSProperties } from "react";
import styles from "./ContactAvatar.module.css";

const COLORS = ["coral", "sun", "mint", "sky", "grape", "pink"] as const;

const BODY = "M9 42V27a11 11 0 0 1 22 0v15Z";
/** What sits on the head. None of them suggests a gender, because the app does not know it and never guesses. */
const TOPS = [
  null,
  // Two ears
  <path key="ears" d="M10 23 11 11l8 6Zm20 0-1-12-8 6Z" />,
  // One leaf
  <path key="leaf" d="M19 18v-5c-5 0-7-2-7-6 5 0 7 2 8 4 1-2 3-4 7-4 0 4-2 6-6 6v5Z" />,
  // Three tufts
  <path key="tufts" d="m11 21 1-9 5 4 3-7 3 7 5-4 1 9Z" />,
];

/** A small animated character. The same name always gets the same one. Decorative: show the name beside it. */
export function ContactAvatar({ name, className }: { name: string; className?: string }) {
  const seed = Array.from(name).reduce((total, letter) => (total * 31 + letter.codePointAt(0)!) % 100_003, 7);
  const color = COLORS[seed % COLORS.length];
  const top = TOPS[Math.floor(seed / COLORS.length) % TOPS.length];

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      data-color={color}
      className={clsx(styles.contactAvatar, className)}
      // Different starting points, so a list of people does not blink together.
      style={{ "--avatar-delay": `${-(seed % 50) / 10}s` } as CSSProperties}
    >
      <g className={styles.character}>
        {top}
        <path d={BODY} />
        <g className={styles.eyes}>
          <circle cx="16" cy="27" r="1.8" />
          <circle cx="24" cy="27" r="1.8" />
        </g>
        <path d="M17.5 31.5q2.5 2.2 5 0" className={styles.smile} />
      </g>
    </svg>
  );
}
