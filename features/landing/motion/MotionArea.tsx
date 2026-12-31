"use client";

import IconButton from "@mui/material/IconButton";
import { createContext, use, useState, type ReactNode } from "react";
import { PauseIcon, PlayIcon } from "@/components/ui/icons/icons";
import styles from "./MotionArea.module.css";

const PausedContext = createContext(false);

/** True while the visitor has paused the animations. */
export const useIsPaused = () => use(PausedContext);

/** Holds the animated page and its pause button, because motion that repeats must be possible to stop. */
export function MotionArea({ children }: { children: ReactNode }) {
  const [isPaused, setIsPaused] = useState(false);
  const label = isPaused ? "Play animations" : "Pause animations";

  return (
    <PausedContext value={isPaused}>
      <div data-paused={isPaused || undefined} className={styles.area}>
        {children}
        <IconButton aria-label={label} title={label} onClick={() => setIsPaused(!isPaused)} className={styles.pauseButton}>
          {isPaused ? <PlayIcon /> : <PauseIcon />}
        </IconButton>
      </div>
    </PausedContext>
  );
}
