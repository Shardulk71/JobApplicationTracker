import type { Job } from "../types.ts";
import { foldAccents } from "../utils/text.ts";

/** A place after one of these is part of the name, as in "Bank of Montreal". */
const PLACE_BELONGS = /^(?:of|de|du|des|the|at|in|for)$/;

/** Without "Inc." or the office's city, because people write "Ubisoft", not "Ubisoft Montréal". */
export function getShortCompanyName({ company, location }: Pick<Job, "company" | "location">): string {
  const places = foldAccents(location).split(/[^\p{L}]+/u).filter((word) => word.length > 2);
  const words = company.trim().split(/\s+/);
  while (words.length > 1) {
    const last = foldAccents(words[words.length - 1]).replace(/[.,()]/g, "");
    const isPlace = places.includes(last) && !PLACE_BELONGS.test(foldAccents(words[words.length - 2]));
    if (!isPlace && !/^(?:inc|ltd|llc|corp|co|limited|corporation)$/.test(last)) break;
    words.pop();
  }
  return words.join(" ").replace(/[,]+$/, "");
}
