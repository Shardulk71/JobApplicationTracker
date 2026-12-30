import clsx from "clsx";
import { FlagIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import styles from "./ReviewLabel.module.css";

/** Marks a job whose details the user has not confirmed. Filled, unlike a status, because the user has to act on it. */
export function ReviewLabel({ className }: { className?: string }) {
  return (
    <StatusLabel
      tone="orange"
      size="small"
      icon={<FlagIcon className={styles.icon} />}
      className={clsx(styles.reviewLabel, className)}
    >
      Needs review
    </StatusLabel>
  );
}
