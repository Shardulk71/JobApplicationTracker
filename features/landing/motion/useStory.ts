import { useEffect, useEffectEvent, useRef, type RefObject } from "react";
import { useIsPaused } from "./MotionArea";
import { prefersReducedMotion } from "./prefersReducedMotion";

/** Seconds to fade out before starting again, and to fade back in. */
const FADE = 0.35;

type StoryOptions = {
  seconds: number;
  /** Seconds to show the finished story before it starts again. Leave out to play it once. */
  rest?: number;
  /** For movement CSS cannot do. Gets 0 to 1. */
  onProgress?: (progress: number) => void;
};

/**
 * Plays a story while it is on screen, so nobody has to scroll through it.
 * It sets --p from 0 to 1 on the element, and --fade between repeats. storyParts.module.css turns those into movement.
 * Without JavaScript, or with reduced motion, --p is never set and the finished story shows.
 */
export function useStory(ref: RefObject<HTMLElement | null>, { seconds, rest, onProgress }: StoryOptions) {
  const isPaused = useIsPaused();
  const time = useRef(0);

  const show = useEffectEvent((element: HTMLElement) => {
    const progress = Math.min(1, time.current / seconds);
    const left = rest === undefined ? FADE : seconds + rest - time.current;
    element.style.setProperty("--p", progress.toFixed(4));
    element.style.setProperty("--fade", Math.min(1, left / FADE).toFixed(3));
    onProgress?.(progress);
  });

  useEffect(() => {
    const element = ref.current;
    if (!element || isPaused || prefersReducedMotion()) return;
    show(element);

    let frame = 0;
    let last = 0;
    function tick(now: number) {
      // A long gap means the tab was hidden, so carry on from the same place.
      time.current += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (rest !== undefined && time.current > seconds + rest) time.current = 0;
      show(element!);
      if (rest !== undefined || time.current < seconds) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        cancelAnimationFrame(frame);
        // Fast scrolling can report several changes at once. Only the last one is still true.
        if (!entries.at(-1)!.isIntersecting) {
          // Coming back later shows the story from its beginning.
          time.current = 0;
          return;
        }
        last = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, isPaused, seconds, rest]);
}
