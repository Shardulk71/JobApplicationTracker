import { useEffect, type RefObject } from "react";
import { getProgress } from "@/lib/utils/progress";
import { prefersReducedMotion } from "./prefersReducedMotion";

/**
 * Sets --scroll from 0 to 1 on the element as the page scrolls.
 * "enter" runs while its top moves up the screen, "leave" while it moves off the top.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, phase: "enter" | "leave") {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    function update() {
      const { top, height } = element!.getBoundingClientRect();
      const progress =
        phase === "enter"
          ? getProgress(window.innerHeight - top, 0, window.innerHeight * 0.75)
          : getProgress(-top, 0, height / 3);
      element!.style.setProperty("--scroll", progress.toFixed(3));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, phase]);
}
