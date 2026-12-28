import type { Job, Profile } from "./types";

/**
 * Suggested searches for people to talk to about a job.
 * Google and LinkedIn are plain links the user opens; the app never reads their results.
 */
export function getLeadSearch({ company, location }: Pick<Job, "company" | "location">, { school, degree }: Profile) {
  const city = location === "Remote" ? null : location;
  const education = [school, degree].filter(Boolean).join(" ");

  const google = ["site:linkedin.com/in", '"product manager"', company, education].filter(Boolean).join(" ");
  const linkedIn = ['"product manager"', company, school].filter(Boolean).join(" ");

  return {
    exaQuery: ["PM at", company, city, education].filter(Boolean).join(" "),
    googleUrl: `https://www.google.com/search?q=${encodeURIComponent(google)}`,
    linkedInUrl: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(linkedIn)}`,
  };
}
