/** The page for one job. */
export function getJobPath(jobId: string) {
  return `/jobs/${encodeURIComponent(jobId)}`;
}
