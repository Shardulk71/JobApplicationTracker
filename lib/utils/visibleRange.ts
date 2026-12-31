type Measurements = {
  scrolled: number;
  width: number;
  /** From the start of one item to the start of the next, so it includes the gap. */
  itemWidth: number;
  gap: number;
  itemCount: number;
};

/** Which items of a sideways list are in view, counting from 1. Used for text such as "1–3 of 21". */
export function getVisibleRange({ scrolled, width, itemWidth, gap, itemCount }: Measurements) {
  // A hidden list has no width.
  if (itemWidth <= 0 || width <= 0) return { first: 1, last: 0 };
  // The extra pixel allows for browsers rounding widths.
  const perPage = Math.max(1, Math.floor((width + gap + 1) / itemWidth));
  const first = Math.min(Math.round(scrolled / itemWidth) + 1, Math.max(1, itemCount - perPage + 1));
  return { first, last: Math.min(first + perPage - 1, itemCount) };
}

/** The same place in the list as a page number. Used for text such as "1 / 2". */
export function getPage({ first, last }: { first: number; last: number }, itemCount: number) {
  const perPage = Math.max(1, last - first + 1);
  return { page: Math.ceil(last / perPage), pageCount: Math.ceil(itemCount / perPage) };
}
