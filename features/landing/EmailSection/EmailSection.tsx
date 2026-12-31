"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CheckIcon, MailIcon, SparkleIcon } from "@/components/ui/icons/icons";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { easeInOut, getArc, getProgress } from "@/lib/utils/progress";
import landing from "../landing.module.css";
import storyParts from "../motion/storyParts.module.css";
import { useScrollProgress } from "../motion/useScrollProgress";
import { useStory } from "../motion/useStory";
import { StatusFlip } from "../StatusFlip/StatusFlip";
import styles from "./EmailSection.module.css";
import { EMAIL_TIMES, SAMPLE_EMAILS } from "./sampleEmails";
import { layOutWires, moveAlongWire } from "./wires";

const READING = "Reading your email";
const PROMISES = ["Optional", "Read only", "Off until you turn it on"];

const startAt = (start: number) => ({ "--start": start }) as CSSProperties;

export function EmailSection() {
  const section = useRef<HTMLElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLDivElement>(null);
  const emailDot = useRef<HTMLSpanElement>(null);
  const updateDot = useRef<HTMLSpanElement>(null);
  const [verdict, setVerdict] = useState(READING);

  useEffect(() => {
    const container = story.current!;
    const observer = new ResizeObserver(() => layOutWires(container));
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  function moveEmails(progress: number) {
    if (!story.current || !emailDot.current || !updateDot.current) return;
    let isEmailMoving = false;
    let isUpdateMoving = false;
    let glow = 0;
    let nextVerdict = READING;

    SAMPLE_EMAILS.forEach(({ start, update, verdict: ownVerdict }, index) => {
      const during = ([from, to]: readonly [number, number]) => getProgress(progress, start + from, start + to);
      const getWire = (way: "in" | "out") =>
        story.current!.querySelector<SVGPathElement>(`[data-wire="${way}"][data-lit][data-index="${index}"]`)!;

      if (moveAlongWire(emailDot.current!, getWire("in"), easeInOut(during(EMAIL_TIMES.goesIn)))) isEmailMoving = true;
      if (update && moveAlongWire(updateDot.current!, getWire("out"), easeInOut(during(EMAIL_TIMES.comesOut)))) {
        isUpdateMoving = true;
        updateDot.current!.dataset.tone = update.tone;
      }
      glow = Math.max(glow, getArc(during(EMAIL_TIMES.isRead)));
      const saying = during(EMAIL_TIMES.showsVerdict);
      if (saying > 0 && saying < 1) nextVerdict = ownVerdict;
    });

    emailDot.current.style.opacity = isEmailMoving ? "1" : "0";
    updateDot.current.style.opacity = isUpdateMoving ? "1" : "0";
    orb.current?.style.setProperty("--glow", glow.toFixed(3));
    setVerdict(nextVerdict);
  }

  useScrollProgress(section, "enter");
  useStory(story, { seconds: 10, rest: 2, onProgress: moveEmails });

  return (
    <section ref={section} id="email" className={clsx(landing.section, styles.section)}>
      <div className={clsx(landing.wrap, styles.content)}>
        <div className={clsx(landing.copy, landing.centered, styles.copy)}>
          <span className={styles.soon}>Coming Soon</span>
          <h2 className={landing.title}>Your inbox updates your board.</h2>
          <p className={landing.lead}>
            Connect Gmail, and AI will spot the emails about your search. It will move the right job forward, and ask you
            when it isn’t sure.
          </p>
        </div>

        <div
          ref={story}
          role="img"
          aria-label="Sample emails pass through AI. An interview request, an offer and a reply each update the right job or person. A shop’s sale email is skipped."
          className={styles.story}
        >
          <svg className={styles.wires}>
            {SAMPLE_EMAILS.map(({ sender, update }, index) => (
              <g key={sender} data-tone={update?.tone} className={clsx(!update && styles.skippedPart)}>
                <path data-wire="in" data-index={index} className={styles.wire} />
                <path data-wire="in" data-lit data-index={index} pathLength={1} className={clsx(styles.wire, styles.lit)} />
                {update && (
                  <>
                    <path data-wire="out" data-index={index} className={styles.wire} />
                    <path data-wire="out" data-lit data-index={index} pathLength={1} className={clsx(styles.wire, styles.lit, styles.litOut)} />
                  </>
                )}
              </g>
            ))}
          </svg>

          <div className={clsx(storyParts.fade, styles.list)}>
            {SAMPLE_EMAILS.map(({ sender, initial, tone, subject, start, update }) => (
              <div
                key={sender}
                data-email
                className={clsx(landing.card, styles.item, styles.email, !update && clsx(styles.skipped, styles.skippedPart))}
                style={startAt(start)}
              >
                <ToneAvatar tone={tone} shape="square" size="medium">
                  {initial}
                </ToneAvatar>
                <ItemText title={sender} text={subject} />
              </div>
            ))}
          </div>

          <div ref={orb} data-orb className={styles.orb}>
            <span className={clsx(styles.halo, styles.haloGlow)} />
            <span className={styles.halo} />
            <span className={styles.core}>
              <SparkleIcon className={styles.spark} />
            </span>
            <span className={styles.verdict}>{verdict}</span>
          </div>

          <div className={clsx(storyParts.fade, styles.list)}>
            {SAMPLE_EMAILS.map(
              ({ sender, start, update }) =>
                update && (
                  <div
                    key={sender}
                    data-update
                    data-tone={update.tone}
                    className={clsx(landing.card, storyParts.bump, styles.item)}
                    style={startAt(start + EMAIL_TIMES.updates)}
                  >
                    <ItemText title={update.title} text={update.text} />
                    <StatusFlip from={update.from} to={update.to} at={start + EMAIL_TIMES.updates} />
                  </div>
                ),
            )}
          </div>

          <span ref={emailDot} className={styles.dot}>
            <MailIcon className={styles.dotIcon} />
          </span>
          <span ref={updateDot} className={clsx(styles.dot, styles.updateDot)}>
            <CheckIcon className={styles.dotIcon} />
          </span>
        </div>

        <ul className={styles.promises}>
          {PROMISES.map((promise) => (
            <li key={promise} className={styles.promise}>
              <CheckIcon fontSize="small" />
              {promise}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ItemText({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.itemText}>
      <p className={landing.itemTitle}>{title}</p>
      <span className={landing.itemText}>{text}</span>
    </div>
  );
}
