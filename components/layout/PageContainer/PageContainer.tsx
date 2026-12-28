import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./PageContainer.module.css";

type PageContainerProps = {
  as?: "div" | "main";
  className?: string;
  children: ReactNode;
};

/** Centers content at the page width, with the standard side margins. */
export function PageContainer({ as: Element = "div", className, children }: PageContainerProps) {
  return <Element className={clsx(styles.pageContainer, className)}>{children}</Element>;
}
