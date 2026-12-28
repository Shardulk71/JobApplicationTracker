import clsx from "clsx";
import { CupIcon } from "@/components/ui/icons/icons";
import { APP_NAME } from "@/lib/site";
import styles from "./Brand.module.css";

export function Brand({ className }: { className?: string }) {
  return (
    <span className={clsx(styles.brand, className)}>
      <span className={styles.mark}>
        <CupIcon className={styles.icon} />
      </span>
      {APP_NAME}
    </span>
  );
}
