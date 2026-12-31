import type { Skill } from "./job/match";

export type JobStatus = "saved" | "applied" | "screening" | "interviewing" | "offer" | "rejected";

export type ChatStatus = "reachedOut" | "inTalks" | "agreed" | "offeredToRefer" | "declined";

/** What the latest news about a job is. Decides which icon is shown. */
export type JobNewsType =
  | "email"
  | "chatReply"
  | "referral"
  | "interview"
  | "offer"
  | "rejection"
  | "added"
  | "waiting"
  | "notApplied";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  /** How the work is done, such as "Hybrid". Left out when the post does not say. */
  workplace?: string;
  salary: string;
  /** Display text, such as "Jan 15". Left out when the post does not say. */
  deadline?: string;
  status: JobStatus;
  /** Skills the job asks for, compared with the user's resume. The match score comes from these. */
  skills: Skill[];
  /** True until the user confirms the details read from the job post. */
  needsReview: boolean;
  latestNews: { type: JobNewsType; summary: string };
  /** Display text, such as "2h ago". */
  lastActivity: string;
  /** Display text for the day the job was added, such as "Dec 22". Sample data leaves it out. */
  savedOn?: string;
};

/**
 * The longer content shown inside a job. Empty lists and null mean "nothing yet",
 * and the page says so instead of guessing.
 */
export type JobDetails = {
  summary: string | null;
  responsibilities: string[];
  /** The whole job post, kept because posts get taken down. */
  fullDescription: string | null;
  /** The web address of the original post, if the user added one. */
  sourceUrl: string | null;
  /** Written by the AI from the post. Empty when the post does not say what the company does. */
  companySummary: string | null;
  /** Null until the user searches. */
  news: NewsItem[] | null;
  /** Answer to "Why do you want to work here?" */
  whyAnswer: string | null;
};

/** One line of a job post, as shown on the review screen. */
export type PostTextLine = {
  style: "title" | "heading" | "body";
  parts: PostTextPart[];
};

/** Marked words filled in the details. "check" means the user should look closely. */
export type PostTextPart = string | { text: string; mark: "found" | "check" };

export type NewsItem = {
  id: string;
  /** Display text, such as "Dec 2026". */
  date: string;
  headline: string;
  url: string | null;
  /** The site it was published on, such as "example.com". */
  source?: string;
};

/** Someone the user could talk to about a job. They become a contact once the user reaches out. */
export type PotentialContact = {
  id: string;
  name: string;
  /** Null means "not confirmed". */
  role: string | null;
  profileUrl: string | null;
  /** Found by the search, or typed in by the user. */
  source: "exa" | "user";
  matches: ContactMatch[];
  /** The next search replaces people who are not saved. */
  isSaved: boolean;
};

/** Something a person has in common with the job or the user. */
export type ContactMatch = "company" | "pastCompany" | "role" | "school" | "sharedEmployer" | "city";

/** Someone the user contacted about one specific job. */
export type Contact = {
  id: string;
  name: string;
  /** Null means "not confirmed". */
  role: string | null;
  company: string;
  /** True when their role is somewhere else now. */
  leftCompany?: boolean;
  jobId: string;
  status: ChatStatus;
  /** Where the conversation is happening, for sample people. Null for real ones: the user records each step. */
  channel: "email" | "linkedin" | null;
  profileUrl?: string | null;
  /** What they share with the user, such as "Same school". */
  commonGround?: string[];
  /** The user's own notes, such as what to ask. */
  notes?: string | null;
  /** Null for real people, because the app cannot see their messages. */
  latestMessage: string | null;
  /** Display text, such as "2h ago". */
  lastActivity: string;
};

/** A recent event about a job, or about a contact when contactId is set. */
export type Update = {
  id: string;
  jobId: string;
  contactId?: string;
  summary: string;
  actionLabel: string;
};

/** Something the user should act on soon. */
export type NextUpItem = {
  id: string;
  jobId: string;
  contactId?: string;
  title: string;
  summary: string;
  actionLabel: string;
  isPrimary: boolean;
};
