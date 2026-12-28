import { CupIcon } from "@/components/icons/icons";
import { APP_NAME } from "@/lib/site";
import styles from "./Brand.module.css";

export function Brand() {
  return (
    <span className={styles.root}>
      <span className={styles.mark}>
        <CupIcon className={styles.icon} />
      </span>
      {APP_NAME}
    </span>
  );
}
