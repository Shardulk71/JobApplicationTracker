import Card from "@mui/material/Card";
import { LoadingLines } from "@/components/ui/feedback/LoadingLines/LoadingLines";
import styles from "./PageLoading.module.css";

/** Shown while a page loads. It waits a moment first, so fast pages do not flicker. */
export function PageLoading() {
  return (
    <div role="status" aria-label="Loading" className={styles.pageLoading}>
      <LoadingLines count={2} className={styles.title} />
      <div className={styles.cards}>
        {["first", "second", "third"].map((id) => (
          <Card key={id} className={styles.card}>
            <LoadingLines count={6} />
          </Card>
        ))}
      </div>
    </div>
  );
}
