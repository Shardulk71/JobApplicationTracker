import clsx from "clsx";
import { FlagIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import styles from "./ReviewLabel.module.css";

/** Marks a job whose screenshot details the user has not confirmed. */
export function ReviewLabel({ className }: { className?: string }) {
  return (
    <StatusLabel
      tone="neutral"
      size="small"
      icon={<FlagIcon className={styles.icon} />}
      className={clsx(styles.reviewLabel, className)}
    >
      Needs review
    </StatusLabel>
  );
}
