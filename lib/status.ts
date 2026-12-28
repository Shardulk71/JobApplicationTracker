import type { Tone } from "@/theme/tone";
import type { ChatStatus, JobStatus } from "./types";

type StatusDetails = {
  label: string;
  /** For tight spaces, such as charts. */
  shortLabel: string;
  tone: Tone;
};

/** Listed in pipeline order. */
export const JOB_STATUSES: Record<JobStatus, StatusDetails> = {
  saved: { label: "Saved", shortLabel: "Saved", tone: "neutral" },
  applied: { label: "Applied", shortLabel: "Applied", tone: "info" },
  screening: { label: "Screening call", shortLabel: "Screening", tone: "primary" },
  interviewing: { label: "Interviewing", shortLabel: "Interview", tone: "secondary" },
  offer: { label: "Offer", shortLabel: "Offer", tone: "tertiary" },
  rejected: { label: "Rejected", shortLabel: "Rejected", tone: "error" },
};

export const CHAT_STATUSES: Record<ChatStatus, StatusDetails> = {
  reachedOut: { label: "Reached out", shortLabel: "Reached out", tone: "secondary" },
  inTalks: { label: "In talks", shortLabel: "In talks", tone: "info" },
  agreed: { label: "Agreed to chat", shortLabel: "Agreed", tone: "tertiary" },
  offeredToRefer: { label: "Offered to refer", shortLabel: "Referral", tone: "primary" },
  declined: { label: "Declined", shortLabel: "Declined", tone: "error" },
};
