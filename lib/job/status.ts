import type { Emphasis, Tone } from "@/theme/tone";
import type { ChatStatus, JobStatus } from "../types";

type StatusDetails = {
  label: string;
  /** For tight spaces, such as charts. */
  shortLabel: string;
  tone: Tone;
  emphasis: Emphasis;
};

/*
 * Colors mean the same thing for jobs and coffee chats:
 * blue is waiting, violet is talking, amber is the meeting stage, green is a great outcome, red is closed.
 */

/** Listed in the order shown in charts and filters. */
export const JOB_STATUSES: Record<JobStatus, StatusDetails> = {
  saved: { label: "Saved", shortLabel: "Saved", tone: "neutral", emphasis: "normal" },
  applied: { label: "Applied", shortLabel: "Applied", tone: "primary", emphasis: "normal" },
  screening: { label: "Screening Call", shortLabel: "Screening", tone: "violet", emphasis: "strong" },
  interviewing: { label: "Interviewing", shortLabel: "Interview", tone: "amber", emphasis: "strong" },
  offer: { label: "Offer", shortLabel: "Offer", tone: "tertiary", emphasis: "strong" },
  rejected: { label: "Rejected", shortLabel: "Rejected", tone: "error", emphasis: "muted" },
};

/** Listed in the order shown in filters. */
export const CHAT_STATUSES: Record<ChatStatus, StatusDetails> = {
  agreed: { label: "Agreed to Chat", shortLabel: "Agreed", tone: "amber", emphasis: "strong" },
  offeredToRefer: { label: "Offered to Refer", shortLabel: "Referral", tone: "tertiary", emphasis: "strong" },
  inTalks: { label: "In Talks", shortLabel: "In Talks", tone: "violet", emphasis: "normal" },
  reachedOut: { label: "Reached Out", shortLabel: "Reached Out", tone: "primary", emphasis: "strong" },
  declined: { label: "Declined", shortLabel: "Declined", tone: "error", emphasis: "muted" },
};

export const JOB_STATUS_ORDER = Object.keys(JOB_STATUSES) as JobStatus[];
export const CHAT_STATUS_ORDER = Object.keys(CHAT_STATUSES) as ChatStatus[];
/** From the first message to the outcome, for picking a status. */
export const CHAT_STATUS_STEPS: ChatStatus[] = ["reachedOut", "inTalks", "agreed", "offeredToRefer", "declined"];
