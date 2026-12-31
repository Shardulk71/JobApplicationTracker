import { useEffect, type RefObject } from "react";
import { useIsPaused } from "./MotionArea";
import { prefersReducedMotion } from "./prefersReducedMotion";

/** Sets --pointer-x and --pointer-y from -0.5 to 0.5: where the mouse is on the screen. Does nothing on touch screens. */
export function usePointerLean(ref: RefObject<HTMLElement | null>) {
  const isPaused = useIsPaused();

  useEffect(() => {
    const element = ref.current;
    if (!element || isPaused || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;

    function lean(event: PointerEvent) {
      element!.style.setProperty("--pointer-x", (event.clientX / window.innerWidth - 0.5).toFixed(3));
      element!.style.setProperty("--pointer-y", (event.clientY / window.innerHeight - 0.5).toFixed(3));
    }
    window.addEventListener("pointermove", lean, { passive: true });
    return () => window.removeEventListener("pointermove", lean);
  }, [ref, isPaused]);
}
