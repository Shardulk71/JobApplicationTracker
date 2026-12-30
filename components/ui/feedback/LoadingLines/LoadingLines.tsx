import Skeleton from "@mui/material/Skeleton";
import clsx from "clsx";
import styles from "./LoadingLines.module.css";

type LoadingLinesProps = {
  count?: number;
  className?: string;
};

/** Stands in for text that is on its way. Decorative: also say what is happening, such as on the button. */
export function LoadingLines({ count = 4, className }: LoadingLinesProps) {
  return (
    <div aria-hidden="true" className={clsx(styles.loadingLines, className)}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} animation="wave" className={styles.line} />
      ))}
    </div>
  );
}
