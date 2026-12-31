"use client";

import clsx from "clsx";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { Brand } from "@/components/layout/Brand/Brand";
import { MatchRing } from "@/components/ui/charts/MatchRing/MatchRing";
import { CelebrationIcon, ForumIcon, MailIcon } from "@/components/ui/icons/icons";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import type { Tone } from "@/theme/tone";
import { JoinButton } from "../JoinButton/JoinButton";
import landing from "../landing.module.css";
import storyParts from "../motion/storyParts.module.css";
import { usePointerLean } from "../motion/usePointerLean";
import { useScrollProgress } from "../motion/useScrollProgress";
import { useStory } from "../motion/useStory";
import { SampleStatus, StatusFlip } from "../StatusFlip/StatusFlip";
import styles from "./HeroSection.module.css";

const HEADLINE = ["Every job.", "Every reply.", "One place."];

const NOTES = [
  { start: 0.08, leave: 0.34, tone: "amber", Icon: MailIcon, title: "Fernway wants to meet you", text: "Moved to Interviewing" },
  { start: 0.4, leave: 0.66, tone: "tertiary", Icon: CelebrationIcon, title: "Harbourline sent an offer", text: "Moved to Offer" },
  { start: 0.72, leave: 9, tone: "violet", Icon: ForumIcon, title: "Leo Park wrote back", text: "Orchard Labs coffee chat" },
] satisfies { tone: Tone; [key: string]: unknown }[];

const CONFETTI_TONES: Tone[] = ["primary", "violet", "amber", "tertiary", "error"];
const CONFETTI = Array.from({ length: 14 }, (_, index) => ({
  tone: CONFETTI_TONES[index % CONFETTI_TONES.length],
  style: { "--angle": `${index * 26}deg`, "--distance": `${70 + ((index * 37) % 60)}px` } as CSSProperties,
}));

const startAt = (start: number) => ({ "--start": start }) as CSSProperties;

export function HeroSection() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  useScrollProgress(section, "leave");
  usePointerLean(stage);
  useStory(app, { seconds: 9, rest: 1.6 });

  return (
    <section ref={section} id="top" className={styles.hero}>
      <span className={clsx(styles.glow, styles.glowLeft)} />
      <span className={clsx(styles.glow, styles.glowRight)} />
      <span className={clsx(styles.glow, styles.glowBottom)} />

      <div className={styles.intro}>
        <h1 className={styles.headline}>
          {HEADLINE.map((line, index) => (
            // The space keeps the lines apart when read aloud.
            <span key={line} className={styles.line}>
              <span className={styles.lineText} style={{ "--delay": `${index * 0.14}s` } as CSSProperties}>
                {line}
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className={clsx(landing.lead, styles.lead)}>
          Track your applications, see how well you match, and find people who can help you get in. Updates from your
          email are coming soon.
        </p>
        <div className={styles.join}>
          <JoinButton />
        </div>
      </div>

      <div ref={stage} className={styles.stage}>
        <div
          ref={app}
          role="img"
          aria-label="Sample jobs in the app. News arrives, and the jobs move to Interviewing and Offer."
          className={styles.app}
        >
          {NOTES.map(({ start, leave, tone, Icon, title, text }) => (
            <div
              key={title}
              className={clsx(landing.card, storyParts.step, styles.note)}
              style={{ "--start": start, "--leave": leave } as CSSProperties}
            >
              <ToneAvatar tone={tone} shape="square">
                <Icon />
              </ToneAvatar>
              <div>
                <p className={landing.itemTitle}>{title}</p>
                <span className={landing.itemText}>{text}</span>
              </div>
            </div>
          ))}

          <div className={styles.menu}>
            <Brand />
            <span className={styles.menuItem}>Home</span>
            <span className={clsx(styles.menuItem, styles.selected)}>My Jobs</span>
            <span className={styles.menuItem}>Coffee Chats</span>
          </div>

          <div className={clsx(storyParts.fade, styles.pipeline)}>
            <span data-tone="neutral" className={styles.saved} />
            <span data-tone="primary" className={styles.applied} />
            <span data-tone="violet" className={styles.screening} />
            <span data-tone="amber" className={styles.interviewing} />
            <span data-tone="tertiary" className={styles.offers} />
          </div>

          <div className={clsx(storyParts.fade, styles.jobs)}>
            <div data-tone="amber" className={clsx(landing.card, storyParts.bump, styles.job)} style={startAt(0.14)}>
              <JobTitle tone="amber" title="Product Manager" company="Fernway" place="Toronto" />
              <StatusFlip from="applied" to="interviewing" at={0.14} />
              <JobMatch value={82}>4 reached out · 2 replied</JobMatch>
            </div>

            <div data-tone="violet" className={clsx(landing.card, storyParts.bump, styles.job, styles.wideOnly)} style={startAt(0.78)}>
              <JobTitle tone="primary" title="Data Analyst" company="Orchard Labs" place="Remote" />
              <SampleStatus status="applied" />
              <JobMatch value={74}>
                <span className={storyParts.swap}>
                  <span className={storyParts.step} style={{ "--start": -1, "--leave": 0.78 } as CSSProperties}>
                    1 reached out
                  </span>
                  <span className={storyParts.step} style={startAt(0.8)}>
                    1 reached out · 1 replied
                  </span>
                </span>
              </JobMatch>
            </div>

            <div data-tone="tertiary" className={clsx(landing.card, storyParts.bump, styles.job)} style={startAt(0.46)}>
              <span className={styles.confetti}>
                {CONFETTI.map(({ tone, style }, index) => (
                  <span key={index} data-tone={tone} className={styles.confettiPiece} style={style} />
                ))}
              </span>
              <JobTitle tone="tertiary" title="Associate PM" company="Harbourline" place="Halifax" />
              <StatusFlip from="interviewing" to="offer" at={0.46} />
              <JobMatch value={91}>3 reached out · 3 replied</JobMatch>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JobTitle({ tone, title, company, place }: { tone: Tone; title: string; company: string; place: string }) {
  return (
    <div className={styles.jobRow}>
      <ToneAvatar tone={tone} shape="square" size="medium">
        {company[0]}
      </ToneAvatar>
      <div>
        <p className={landing.itemTitle}>{title}</p>
        <span className={landing.itemText}>
          {company} · {place}
        </span>
      </div>
    </div>
  );
}

function JobMatch({ value, children }: { value: number; children: ReactNode }) {
  return (
    <div className={clsx(styles.jobRow, styles.wideOnly)}>
      <MatchRing value={value} />
      <span className={landing.itemText}>{children}</span>
    </div>
  );
}
