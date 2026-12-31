import type { ChatStatus, JobStatus } from "@/lib/types";
import type { Tone } from "@/theme/tone";

type SampleEmail = {
  sender: string;
  initial: string;
  tone: Tone;
  subject: string;
  /** What the AI says about it. */
  verdict: string;
  /** When it is read, from 0 to 1 in the story. */
  start: number;
  /** What it updates. Leave out when it is not about a job. */
  update?: { title: string; text: string; from: JobStatus | ChatStatus; to: JobStatus | ChatStatus; tone: Tone };
};

/** Made-up emails. */
export const SAMPLE_EMAILS: SampleEmail[] = [
  {
    sender: "Fernway Talent",
    initial: "F",
    tone: "amber",
    subject: "Can you meet us on Thursday?",
    verdict: "It’s an interview",
    start: 0.05,
    update: { title: "Product Manager", text: "Fernway", from: "applied", to: "interviewing", tone: "amber" },
  },
  {
    sender: "Harbourline",
    initial: "H",
    tone: "tertiary",
    subject: "Your offer letter",
    verdict: "It’s an offer",
    start: 0.29,
    update: { title: "Associate PM", text: "Harbourline", from: "interviewing", to: "offer", tone: "tertiary" },
  },
  {
    sender: "LinkedIn",
    initial: "in",
    tone: "primary",
    subject: "Maya Torres sent you a message",
    verdict: "It’s a reply",
    start: 0.53,
    update: { title: "Maya Torres", text: "Coffee chat, Fernway", from: "reachedOut", to: "inTalks", tone: "violet" },
  },
  {
    sender: "Sneaker Barn",
    initial: "S",
    tone: "neutral",
    subject: "Everything is 40% off",
    verdict: "Just a sale. Skipped",
    start: 0.77,
  },
];

/** Steps for one email, counted from its start. */
export const EMAIL_TIMES = {
  goesIn: [0.01, 0.09],
  isRead: [0.07, 0.14],
  showsVerdict: [0.09, 0.23],
  comesOut: [0.11, 0.18],
  updates: 0.17,
} as const;
