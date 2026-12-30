"use client";

import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { getVisibleRange } from "@/lib/utils/visibleRange";
import { ChevronLeftIcon, ChevronRightIcon } from "../../icons/icons";
import styles from "./Carousel.module.css";

type CarouselProps = {
  heading: ReactNode;
  /** Names the list for screen readers. */
  label: string;
  /** One <li> for each item. */
  children: ReactNode;
};

/** A row of items to swipe or page through. The controls show only when some items do not fit. */
export function Carousel({ heading, label, children }: CarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState({ first: 1, last: 0 });
  const itemCount = Children.count(children);
  const isMeasured = visible.last > 0;
  const allFit = visible.first === 1 && visible.last >= itemCount;

  // Measured again when items are removed, because that changes how far the list can scroll.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const [firstItem, secondItem] = list.children as HTMLCollectionOf<HTMLElement>;
      const itemWidth = secondItem ? secondItem.offsetLeft - firstItem.offsetLeft : list.clientWidth;
      const range = getVisibleRange({
        scrolled: list.scrollLeft,
        width: list.clientWidth,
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

  function turnPage(direction: 1 | -1) {
    const list = listRef.current;
    list?.scrollBy({ left: direction * list.clientWidth });
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.header}>
        {heading}
        {isMeasured && !allFit && (
          <div className={styles.controls}>
            <Typography variant="overline" component="span" color="textSecondary" className={styles.position}>
              {visible.first === visible.last ? visible.first : `${visible.first}–${visible.last}`} of {itemCount}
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
      </div>
      <ul ref={listRef} aria-label={label} className={styles.items}>
        {children}
      </ul>
    </div>
  );
}
