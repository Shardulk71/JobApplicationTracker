/**
 * Finds text that job sites put around a post. The AI finds most clutter, but in testing it often left in
 * LinkedIn's company box and pay from other jobs, so these few rules always run too.
 */

/** Whole lines that are buttons, counters or labels on LinkedIn, Indeed and similar sites. */
const SITE_LINES = [
  /^(?:easy apply|apply(?: now| on company (?:web)?site)?|save(?:d| job)?|share|follow(?:ing)?|connect|message|dismiss|report(?: this)? job)$/i,
  /^(?:…|\.\.\.)?\s*(?:see|show|read) (?:more|less)(?: options)?$/i,
  /^(?:…|\.\.\.)\s*more$/i,
  /^promoted(?: by .*)?$/i,
  /^(?:.* · )?(?:re)?posted (?:on )?.*\bago\b.*$/i,
  /^(?:.* · )?(?:over |be among the first )?\d+\+? (?:applicants|people clicked apply)\b.*$/i,
  /^(?:profile insights|&nbsp;|here['’]s how the job details align with your profile\.?)$/i,
];

/** Everything above one of these is the site's own header, when it also has a line from SITE_LINES. */
const SITE_START = /^(?:about the job|full job description)$/i;

/** The employer's own text. With any of it above SITE_START, those lines are part of the post, not the site's header. */
const EMPLOYER_TEXT = [
  /^.{150,}$/,
  /^[•●▪*-]\s*(?:\S+\s+){3,}\S+/,
  /^(?:(?:minimum|basic|required|preferred|key|your|the) )?(?:qualifications|requirements|responsibilities|benefits|what you(?:['’]ll| will) (?:do|need|bring))\s*:?$/i,
];

/** Everything from one of these on is the site's own footer. */
const SITE_END =
  /^(?:set (?:job )?alert for similar jobs|similar jobs|more jobs|people also viewed|job search faster with premium|looking for talent\?|show more jobs like this|job activity|report job)$/i;

/** A footer only counts below a real post, because parts of the site can also come before it. */
const MIN_POST_LENGTH = 200;

/** Says for each line whether it is known clutter. */
export function findClutter(lines: string[]): boolean[] {
  const isSiteLine = (line: string) => SITE_LINES.some((pattern) => pattern.test(line));

  const heading = lines.findIndex((line) => SITE_START.test(line));
  const header = lines.slice(0, Math.max(heading, 0));
  const isHeader = header.some(isSiteLine) && !header.some((line) => EMPLOYER_TEXT.some((pattern) => pattern.test(line)));
  const start = isHeader ? heading + 1 : 0;
  const end = lines.findIndex(
    (line, index) =>
      index > start &&
      (SITE_END.test(line) || isCompanyBox(lines, index)) &&
      lines.slice(start, index).join(" ").length > MIN_POST_LENGTH,
  );
  return lines.map((line, index) => index < start || (end !== -1 && index >= end) || isSiteLine(line));
}

/** LinkedIn's box about the company. A post's own "About the company" has no follower count. */
function isCompanyBox(lines: string[], index: number) {
  return /^about the company$/i.test(lines[index]) && lines.slice(index + 1, index + 8).some((line) => /^[\d,.]+[KM]? followers$/i.test(line));
}
