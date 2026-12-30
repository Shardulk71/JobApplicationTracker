import type { Job, Profile } from "../types";
import { joinParts } from "../utils/text.ts";

/**
 * Suggested searches for people to talk to about a job.
 * Google and LinkedIn are plain links the user opens; the app never reads their results.
 */
export function getLeadSearch({ company, location }: Pick<Job, "company" | "location">, { school, degree }: Profile) {
  const city = location === "Remote" ? null : location;
  const education = joinParts([school, degree], " ");

  const google = joinParts(["site:linkedin.com/in", '"product manager"', company, education], " ");
  const linkedIn = joinParts(['"product manager"', company, school], " ");

  return {
    exaQuery: joinParts(["PM at", company, city, education], " "),
    googleUrl: `https://www.google.com/search?q=${encodeURIComponent(google)}`,
    linkedInUrl: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(linkedIn)}`,
  };
}
