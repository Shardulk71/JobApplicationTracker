export type JobStatus = "saved" | "applied" | "screening" | "interviewing" | "offer" | "rejected";

export type ChatStatus = "reachedOut" | "inTalks" | "agreed" | "offeredToRefer" | "declined";

export type Job = {
  id: string;
  title: string;
  company: string;
  status: JobStatus;
  /** "Match with this job post", from 0 to 100. */
  matchPercent: number;
  /** Skills the job asks for that the user is missing or only partly has. */
  skillGaps: string[];
  /** True until the user confirms the details read from the screenshot. */
  needsReview: boolean;
};

/** Someone the user contacted about one specific job. */
export type Contact = {
  id: string;
  name: string;
  jobId: string;
  status: ChatStatus;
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
  title: string;
  summary: string;
  actionLabel: string;
  isPrimary: boolean;
};
