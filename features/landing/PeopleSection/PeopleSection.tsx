"use client";

import clsx from "clsx";
import { useEffect, useRef, type CSSProperties } from "react";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import landing from "../landing.module.css";
import { useIsPaused } from "../motion/MotionArea";
import { prefersReducedMotion } from "../motion/prefersReducedMotion";
import { usePointerLean } from "../motion/usePointerLean";
import { useSeen } from "../motion/useSeen";
import { useStory } from "../motion/useStory";
import styles from "./PeopleSection.module.css";

const CROWD_SIZE = 27;
/** The people who step forward, by their place in the crowd. */
const IN_COMMON: Record<number, string> = { 10: "Same school", 14: "Same past company", 21: "Same school" };

const HOP: Keyframe[] = [
  { transform: "none" },
  { transform: "translateY(-22px) scale(0.96, 1.08)" },
  { transform: "translateY(0) scale(1.08, 0.92)" },
  { transform: "none" },
];

export function PeopleSection() {
  const crowd = useRef<HTMLUListElement>(null);
  const isPaused = useIsPaused();
  useSeen(crowd);
  useStory(crowd, { seconds: 3.4, rest: 3 });
  usePointerLean(crowd);

  // Now and then, someone in the crowd hops.
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (crowd.current?.dataset.seen !== "yes") return;
      const person = crowd.current.children[Math.floor(Math.random() * CROWD_SIZE)];
      person.firstElementChild?.animate(HOP, { duration: 620, easing: "ease-in-out" });
    }, 420);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="people" className={clsx(landing.section, styles.section)}>
      <div className={clsx(landing.wrap, styles.content)}>
        <div className={clsx(landing.copy, landing.centered)}>
          <h2 className={landing.title}>Meet someone who works there.</h2>
          <p className={landing.lead}>
            Brewline finds people from your school or a past employer first, then keeps track of every coffee chat.
          </p>
        </div>
        <ul ref={crowd} role="img" aria-label="A crowd of characters. Three with something in common step forward." className={styles.crowd}>
          {Array.from({ length: CROWD_SIZE }, (_, index) => (
            <li
              key={index}
              className={clsx(styles.person, IN_COMMON[index] && styles.inCommon)}
              // A mixed order, so they do not arrive row by row.
              style={{ "--arrival": (index * 7) % CROWD_SIZE } as CSSProperties}
            >
              <span className={styles.body}>
                <ContactAvatar name={`Person ${index * 13}`} className={styles.avatar} />
              </span>
              {IN_COMMON[index] && <span className={styles.label}>{IN_COMMON[index]}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
