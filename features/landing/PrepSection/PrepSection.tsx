"use client";

import clsx from "clsx";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons/icons";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import type { Tone } from "@/theme/tone";
import landing from "../landing.module.css";
import { useSeen } from "../motion/useSeen";
import styles from "./PrepSection.module.css";
import { TypedText } from "./TypedText";

const NEWS = [
  { title: "Fernway opens a second office in Halifax", date: "2 weeks ago" },
  { title: "Fernway launches a tool for small shops", date: "Last month" },
  { title: "Fernway names a new head of product", date: "Last month" },
];
const QUESTIONS = ["How do you plan?", "Best part of the job?"];
const GAPS = [
  { skill: "A/B testing", jobs: 3, share: 0.9 },
  { skill: "Tableau", jobs: 2, share: 0.6 },
];

export function PrepSection() {
  const cards = useRef<HTMLDivElement>(null);
  useSeen(cards);

  return (
    <section className={landing.section}>
      <div className={clsx(landing.wrap, styles.content)}>
        <h2 className={landing.title}>Walk in ready.</h2>
        {/* On phones the cards scroll sideways, so the keyboard must be able to reach them. */}
        <div ref={cards} role="group" aria-label="What helps you prepare" tabIndex={0} className={styles.cards}>
          <PrepCard tone="primary" title="“Why us?” drafted" text="From the post and your real experience.">
            <TypedText text="Fernway builds its roadmap from customer interviews, and that is the work I enjoy most." />
          </PrepCard>

          <PrepCard tone="amber" title="Company news" text="Something real to ask about." sampleClassName={styles.newsWindow}>
            <ul className={styles.news}>
              {/* The first one comes again at the end, so the list can start over without a jump. */}
              {[...NEWS, NEWS[0]].map(({ title, date }, index) => (
                <li key={index} aria-hidden={index === NEWS.length || undefined} className={styles.headline}>
                  {title}
                  <span className={landing.itemText}>{date}</span>
                </li>
              ))}
            </ul>
          </PrepCard>

          <PrepCard tone="tertiary" title="Your notes" text="What to ask, and what they told you.">
            <div className={styles.contact}>
              <ContactAvatar name="Maya Torres" />
              <div>
                <p className={landing.itemTitle}>Maya Torres</p>
                {QUESTIONS.map((question, index) => (
                  <span key={question} className={clsx(landing.itemText, styles.question)}>
                    <CheckIcon className={styles.check} style={{ "--delay": `${index * 0.5}s` } as CSSProperties} />
                    {question}
                  </span>
                ))}
              </div>
            </div>
          </PrepCard>

          <PrepCard tone="error" title="Skill gaps" text="What your saved jobs keep asking for.">
            {GAPS.map(({ skill, jobs, share }) => (
              <div key={skill} className={styles.gap}>
                <span className={styles.gapName}>{skill}</span>
                <span className={styles.gapJobs}>{jobs} jobs</span>
                <span className={styles.gapTrack}>
                  <span className={styles.gapBar} style={{ "--share": share } as CSSProperties} />
                </span>
              </div>
            ))}
          </PrepCard>
        </div>
      </div>
    </section>
  );
}

type PrepCardProps = {
  tone: Tone;
  title: string;
  text: string;
  sampleClassName?: string;
  /** A small sample of the feature. */
  children: ReactNode;
};

function PrepCard({ tone, title, text, sampleClassName, children }: PrepCardProps) {
  return (
    <article data-tone={tone} className={styles.card}>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardText}>{text}</p>
      </div>
      <div className={clsx(styles.sample, sampleClassName)}>{children}</div>
    </article>
  );
}
