"use client";

import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { getPage, getVisibleRange } from "@/lib/utils/visibleRange";
import { ChevronLeftIcon, ChevronRightIcon } from "../../icons/icons";
import styles from "./Carousel.module.css";

type CarouselProps = {
  heading: ReactNode;
  /** Names the list for screen readers. */
  label: string;
  /** "list" shows up to three items with lines between them. "cards" shows up to two, with the controls beside the heading. */
  variant?: "list" | "cards";
  /** Shown at the right of the header, such as a button. */
  aside?: ReactNode;
  /** Shown instead of the list when there are no items. */
  emptyText?: string;
  /** One <li> for each item. */
  children: ReactNode;
};

/** A row of items to swipe or page through. The controls show only when some items do not fit. */
export function Carousel({ heading, label, variant = "list", aside, emptyText, children }: CarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState({ first: 1, last: 0 });
  const itemCount = Children.count(children);
  const lastCount = useRef(itemCount);
  const isMeasured = visible.last > 0;
  const allFit = visible.first === 1 && visible.last >= itemCount;

  const range = visible.first === visible.last ? visible.first : `${visible.first}–${visible.last}`;
  const { page, pageCount } = getPage(visible, itemCount);
  const position = variant === "cards" ? `${page} / ${pageCount}` : `${range} of ${itemCount}`;

  // Measured again when items are removed, because that changes how far the list can scroll.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const [firstItem, secondItem] = list.children as HTMLCollectionOf<HTMLElement>;
      const itemWidth = secondItem ? secondItem.offsetLeft - firstItem.offsetLeft : list.clientWidth;
      const padding = parseFloat(getComputedStyle(list).paddingInlineStart);
      const range = getVisibleRange({
        scrolled: list.scrollLeft,
        width: list.clientWidth - 2 * padding,
        itemWidth,
        gap: secondItem ? itemWidth - firstItem.offsetWidth : 0,
        itemCount,
      });
      setVisible((current) => (current.first === range.first && current.last === range.last ? current : range));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, [itemCount]);

  // New items come first, so go back to the start to show them.
  useEffect(() => {
    if (itemCount > lastCount.current) listRef.current?.scrollTo({ left: 0 });
    lastCount.current = itemCount;
  }, [itemCount]);

  function turnPage(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const items = list.children as HTMLCollectionOf<HTMLElement>;
    const perPage = visible.last - visible.first + 1;
    const index = Math.min(Math.max(visible.first - 1 + direction * perPage, 0), itemCount - 1);
    // Goes to an item, not a distance, so it never stops between two.
    list.scrollTo({ left: items[index].offsetLeft - items[0].offsetLeft });
  }

  return (
    <div className={clsx(styles.carousel, styles[variant])}>
      <div className={styles.header}>
        {heading}
        {isMeasured && !allFit && (
          <div className={styles.controls}>
            <Typography variant="overline" component="span" color="textSecondary" className={styles.position}>
              {position}
            </Typography>
            <IconButton
              aria-label={`Previous: ${label}`}
              disabled={visible.first === 1}
              onClick={() => turnPage(-1)}
              className={styles.arrow}
            >
              <ChevronLeftIcon className={styles.icon} />
            </IconButton>
            <IconButton
              aria-label={`Next: ${label}`}
              disabled={visible.last === itemCount}
              onClick={() => turnPage(1)}
              className={styles.arrow}
            >
              <ChevronRightIcon className={styles.icon} />
            </IconButton>
          </div>
        )}
        {aside && <div className={styles.aside}>{aside}</div>}
      </div>
      {itemCount === 0 && emptyText ? (
        <Typography variant="body2" color="textSecondary">
          {emptyText}
        </Typography>
      ) : (
        <ul ref={listRef} aria-label={label} className={styles.items}>
          {children}
        </ul>
      )}
    </div>
  );
}
