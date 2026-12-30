import type { SkillResult } from "../job/match.ts";

/** Dates as the resume gives them: "2020", "2020-03" or "present". */
export type RoleDates = { start: string; end: string };

/**
 * Adds up the time in several jobs. Our code does this, not the AI, so the sum is right and jobs
 * held at the same time count once. Returns null when any date is not usable.
 */
export function getYears(roles: RoleDates[], now: Date): number | null {
  const spans: [start: number, end: number][] = [];
  for (const { start, end } of roles) {
    const from = toMonth(start, now, 0);
    const to = toMonth(end, now, 1);
    if (from === null || to === null || to < from) return null;
    spans.push([from, to]);
  }
  if (spans.length === 0) return null;

  let months = 0;
  let countedTo = -Infinity;
  for (const [from, to] of spans.sort((a, b) => a[0] - b[0])) {
    months += Math.max(0, to - Math.max(from, countedTo));
    countedTo = Math.max(countedTo, to);
  }
  return Math.round((months / 12) * 10) / 10;
}

/** Counts months from year 0. A year alone means its middle, so "2020 to 2024" is 4 years. */
function toMonth(date: string, now: Date, monthsWhenExact: number): number | null {
  if (date === "present") return now.getFullYear() * 12 + now.getMonth() + monthsWhenExact;
  const [, year, month] = date.match(/^(\d{4})(?:-(0[1-9]|1[0-2]))?$/) ?? [];
  if (!year) return null;
  return Number(year) * 12 + (month ? Number(month) - 1 + monthsWhenExact : 6);
}

/** Half of the years asked for counts as "partly". */
export function compareYears(years: number, needed: number): SkillResult {
  if (years >= needed) return "has";
  return years >= needed / 2 ? "partly" : "missing";
}
