/** Rounds to a whole percent. Returns 0 when there is nothing to divide by. */
export function toPercent(part: number, whole: number) {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

/** "75%", or a dash when there is no number to show yet. */
export function formatPercent(value: number | null) {
  return value === null ? "–" : `${value}%`;
}
