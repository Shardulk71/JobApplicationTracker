import Alert from "@mui/material/Alert";
import type { ReactNode } from "react";
import styles from "./AiNotice.module.css";

/** Tells the user what an outside AI will read, before they send it. */
export function AiNotice({ children }: { children: ReactNode }) {
  return (
    <Alert severity="info" role="note" className={styles.aiNotice}>
      {children}
    </Alert>
  );
}
