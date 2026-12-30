"use client";

import clsx from "clsx";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./FlipCard.module.css";

type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
  isFlipped: boolean;
  className?: string;
};

/** Two cards in one space. The hidden side cannot be clicked, focused or read aloud. */
export function FlipCard({ front, back, isFlipped, className }: FlipCardProps) {
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const wasFlipped = useRef(isFlipped);

  // The button that flips the card becomes hidden, so move focus to the visible side.
  useEffect(() => {
    if (wasFlipped.current === isFlipped) return;
    wasFlipped.current = isFlipped;
    (isFlipped ? backRef : frontRef).current?.focus({ preventScroll: true });
  }, [isFlipped]);

  return (
    <div className={clsx(styles.flipCard, className)}>
      <div className={clsx(styles.inner, isFlipped && styles.flipped)}>
        <div ref={frontRef} tabIndex={-1} inert={isFlipped} className={styles.face}>
          {front}
        </div>
        <div ref={backRef} tabIndex={-1} inert={!isFlipped} className={clsx(styles.face, styles.back)}>
          {back}
        </div>
      </div>
    </div>
  );
}
