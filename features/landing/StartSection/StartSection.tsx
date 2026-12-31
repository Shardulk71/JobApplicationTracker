"use client";

import clsx from "clsx";
import { useRef, type CSSProperties } from "react";
import type { JobStatus } from "@/lib/types";
import { APP_NAME } from "@/lib/site";
import { JoinButton } from "../JoinButton/JoinButton";
import landing from "../landing.module.css";
import { useSeen } from "../motion/useSeen";
import { SampleStatus } from "../StatusFlip/StatusFlip";
import styles from "./StartSection.module.css";

/** Where each status starts before it drops into the cup. */
const DROPS: { status: JobStatus; x: number; y: number }[] = [
  { status: "saved", x: -140, y: -30 },
  { status: "applied", x: 135, y: -50 },
  { status: "interviewing", x: -100, y: -90 },
  { status: "offer", x: 90, y: -100 },
];
const STEAM = [70, 100, 130];

export function StartSection() {
  const section = useRef<HTMLElement>(null);
  useSeen(section);

  return (
    <>
      <section ref={section} className={clsx(landing.section, styles.section)}>
        <div aria-hidden="true" className={styles.scene}>
          {DROPS.map(({ status, x, y }, index) => (
            <span
              key={status}
              className={styles.drop}
              style={{ "--x": `${x}px`, "--y": `${y}px`, "--delay": `${0.5 + index * 0.32}s` } as CSSProperties}
            >
              <SampleStatus status={status} />
            </span>
          ))}
          <svg viewBox="0 0 200 210" className={styles.cup}>
            <g className={styles.steam}>
              {STEAM.map((x, index) => (
                <path
                  key={x}
                  d={`M${x} 62c-12-16 12-24 0-44`}
                  className={styles.wisp}
                  style={{ "--delay": `${index * -1.3}s` } as CSSProperties}
                />
              ))}
            </g>
            <g className={styles.mug}>
              <path d="M150 100h16a24 24 0 0 1 0 48h-18" className={styles.handle} />
              <path d="M34 80h122v62a40 40 0 0 1-40 40H74a40 40 0 0 1-40-40Z" className={styles.side} />
              <path d="M34 80h30v102a40 40 0 0 1-30-40Z" className={styles.light} />
              <ellipse cx="95" cy="80" rx="61" ry="9" className={styles.inside} />
              <ellipse cx="95" cy="80" rx="57" ry="7.5" className={styles.coffee} />
            </g>
            <path d="M24 196h142" className={styles.saucer} />
          </svg>
        </div>
        <h2 className={landing.title}>Your next job starts here.</h2>
        <p className={landing.lead}>Bring one job post. We’ll take it from there.</p>
        <JoinButton />
      </section>

      <footer className={landing.wrap}>
        <div className={styles.footer}>
          <span>{APP_NAME}</span>
          <span>Companies, people and emails on this page are made up.</span>
        </div>
      </footer>
    </>
  );
}
