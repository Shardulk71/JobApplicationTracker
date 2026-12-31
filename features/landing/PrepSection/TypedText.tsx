"use client";

import { useEffect, useRef, useState } from "react";
import { useIsPaused } from "../motion/MotionArea";
import { prefersReducedMotion } from "../motion/prefersReducedMotion";
import styles from "./PrepSection.module.css";

const LETTER_TIME = 38;
/** How long the full text stays, counted in letters. */
const REST = 90;

/** Types a text out again and again. The full text holds the space and is what screen readers get. */
export function TypedText({ text }: { text: string }) {
  const [length, setLength] = useState(text.length);
  const element = useRef<HTMLSpanElement>(null);
  const isPaused = useIsPaused();

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver((entries) => {
      clearInterval(timer);
      if (entries.at(-1)!.isIntersecting) {
        timer = setInterval(() => setLength((current) => (current >= text.length + REST ? 0 : current + 1)), LETTER_TIME);
      }
    });
    observer.observe(element.current!);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [isPaused, text]);

  return (
    <span ref={element} className={styles.typed}>
      <span className={styles.fullText}>{text}</span>
      <span aria-hidden="true" className={styles.typedText}>
        {text.slice(0, length)}
      </span>
    </span>
  );
}
