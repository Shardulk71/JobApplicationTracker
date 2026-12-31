import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./prefersReducedMotion";

/**
 * Sets data-seen to "no", then to "yes" once the element scrolls into view, for CSS to animate.
 * It is not set without JavaScript or with reduced motion, so hide things only under data-seen="no".
 */
export function useSeen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    element.dataset.seen = "no";

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        element.dataset.seen = "yes";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
