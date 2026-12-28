/** The page for one job. */
export function getJobPath(jobId: string) {
  return `/jobs/${encodeURIComponent(jobId)}`;
}

/** Where the user checks the details read from a job post. */
export function getReviewPath(jobId: string) {
  return `${getJobPath(jobId)}/review`;
}
