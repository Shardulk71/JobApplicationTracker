import type { Job } from "../types";

/** "all", or one status. */
export type StatusFilter<Status extends string> = "all" | Status;

export function filterByStatus<Item extends { status: string }>(
  items: Item[],
  filter: StatusFilter<Item["status"]>,
): Item[] {
  return filter === "all" ? items : items.filter((item) => item.status === filter);
}

/** Every word must appear in the title or company, in any order. */
export function searchJobs(jobs: Job[], query: string): Job[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return jobs.filter((job) => {
    const text = `${job.title} ${job.company}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
