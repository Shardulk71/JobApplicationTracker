"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MatchRing } from "@/components/ui/charts/MatchRing/MatchRing";
import { SkillTag } from "@/features/jobs/SkillTag/SkillTag";
import { RESULT_OPTIONS } from "@/features/jobs/skillResults";
import type { SkillResult } from "@/lib/job/match";
import type { JobStatus } from "@/lib/types";
import { easeInOut, getArc, getProgress } from "@/lib/utils/progress";
import landing from "../landing.module.css";
import { getOffset } from "../motion/getOffset";
import storyParts from "../motion/storyParts.module.css";
import { useStory } from "../motion/useStory";
import { SampleStatus } from "../StatusFlip/StatusFlip";
import styles from "./JobSection.module.css";
import { FLIGHT, FLYING_WORDS, SAMPLE_POST } from "./samplePost";

const STATUSES: JobStatus[] = ["saved", "applied", "interviewing", "offer"];

const SKILLS: { id: string; name: string; result: SkillResult; start: number }[] = [
  { id: "sql", name: "SQL", result: "has", start: 0.49 },
  { id: "years", name: "3+ years in product", result: "has", start: 0.52 },
  { id: "interviews", name: "Customer interviews", result: "has", start: 0.55 },
  { id: "testing", name: "A/B testing", result: "partly", start: 0.58 },
];

const startAt = (start: number) => ({ "--start": start }) as CSSProperties;

/** Sample numbers: before the skills land, after them, and after the question is answered. */
function getSampleMatch(progress: number) {
  if (progress < 0.5) return 0;
  return progress < 0.84 ? 70 : 82;
}

export function JobSection() {
  const story = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const flights = useRef<{ x: number; y: number; toX: number; toY: number }[] | null>(null);
  const [match, setMatch] = useState(82);

  // Places change with the size of the text and window, so they are measured again when needed.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      flights.current = null;
    });
    observer.observe(desk.current!);
    return () => observer.disconnect();
  }, []);

  function measure(container: HTMLElement) {
    const answer = getOffset(container.querySelector<HTMLElement>("[data-answer]")!, container);
    container.style.setProperty("--hand-x", `${answer.x + answer.width * 0.55}px`);
    container.style.setProperty("--hand-y", `${answer.y + answer.height * 0.5}px`);

    return FLYING_WORDS.map(({ landsOn }) => {
      const from = getOffset(container.querySelector<HTMLElement>(`[data-word="${landsOn}"]`)!, container);
      const to = getOffset(container.querySelector<HTMLElement>(`[data-landing="${landsOn}"]`)!, container);
      return { x: from.x, y: from.y, toX: to.x, toY: to.y };
    });
  }

  function moveWords(progress: number) {
    setMatch(getSampleMatch(progress));
    if (!desk.current) return;
    const places = (flights.current ??= measure(desk.current));

    desk.current.querySelectorAll<HTMLElement>("[data-flying]").forEach((word, index) => {
      const { x, y, toX, toY } = places[index];
      const { leaves } = FLYING_WORDS[index];
      const time = getProgress(progress, leaves, leaves + FLIGHT);
      const distance = easeInOut(time);
      const height = getArc(distance);
      word.style.opacity = time > 0 && time < 1 ? "1" : "0";
      word.style.transform = `translate(${x + (toX - x) * distance}px, ${y + (toY - y) * distance - height * 80}px) rotate(${height * 10}deg) scale(${1 + height * 0.35})`;
    });
  }

  useStory(story, { seconds: 8, rest: 2.4, onProgress: moveWords });

  return (
    <section id="jobs" className={landing.section}>
      <div ref={story} className={clsx(landing.wrap, styles.columns)}>
        <div className={landing.copy}>
          <h2 className={landing.title}>Paste a post. Track the job.</h2>
          <p className={landing.lead}>
            Brewline pulls out what matters, shows how well you match, and keeps every application in order.
          </p>
          <div className={clsx(storyParts.fade, styles.statuses)}>
            {STATUSES.map((status, index) => (
              <span key={status} className={storyParts.step} style={startAt(0.08 + index * 0.24)}>
                <SampleStatus status={status} />
              </span>
            ))}
          </div>
        </div>

        <div
          ref={desk}
          role="img"
          aria-label="The important words in a sample job post fly onto a job card. Answering one more question takes the match from 70% to 82%."
          className={clsx(storyParts.fade, styles.desk)}
        >
          <div className={styles.post}>
            <span className={styles.scanLine} />
            {SAMPLE_POST.map((part, index) =>
              typeof part === "string" ? (
                part
              ) : (
                <mark
                  key={part.landsOn}
                  data-word={part.landsOn}
                  data-tone={part.tone}
                  className={styles.word}
                  style={startAt(0.06 + index * 0.017)}
                >
                  {part.text}
                </mark>
              ),
            )}
          </div>

          <div className={clsx(landing.card, storyParts.step, styles.card)} style={startAt(0.27)}>
            <div className={styles.cardTop}>
              <div>
                <p data-landing="title" className={clsx(landing.itemTitle, styles.landed, styles.jobTitle)} style={startAt(0.44)}>
                  Product Manager
                </p>
                <span data-landing="place" className={clsx(landing.itemText, styles.landed)} style={startAt(0.47)}>
                  Fernway · Toronto
                </span>
              </div>
              <MatchRing value={match} size="large" />
            </div>
            <div className={styles.skills}>
              {SKILLS.map(({ id, name, result, start }) => (
                <span key={id} data-landing={id} className={clsx(storyParts.step, styles.skill)} style={startAt(start)}>
                  <SkillTag skill={{ name, result, mustHave: false }} />
                </span>
              ))}
            </div>
            <div data-landing="figma" className={clsx(storyParts.step, styles.question)} style={startAt(0.6)}>
              <span className={styles.questionText}>Have you used Figma?</span>
              {RESULT_OPTIONS.map(({ value, label }) => (
                <span
                  key={value}
                  data-answer={value === "has" || undefined}
                  className={clsx(styles.answer, value === "has" && styles.picked)}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {FLYING_WORDS.map(({ text, tone, landsOn }) => (
            <span key={landsOn} data-flying data-tone={tone} className={styles.flyingWord}>
              {text}
            </span>
          ))}
          <svg viewBox="0 0 24 24" className={styles.hand}>
            <path d="M5 2.5 19 12l-6.3 1.3L9.5 19Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
