/** How far value is between start and end, from 0 to 1. */
export function getProgress(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

/** Starts and ends gently. Takes and returns 0 to 1. */
export function easeInOut(progress: number) {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2;
}

/** Rises from 0 to 1 and falls back to 0, as progress goes from 0 to 1. */
export function getArc(progress: number) {
  return Math.sin(progress * Math.PI);
}
