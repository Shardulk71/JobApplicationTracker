import AppBar from "@mui/material/AppBar";
import clsx from "clsx";
import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import styles from "./TopBar.module.css";

type TopBarProps = {
  /** Applied to the row that holds the content. */
  className?: string;
  children: ReactNode;
};

/** The bar that stays at the top of a page. */
export function TopBar({ className, children }: TopBarProps) {
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.topBar}>
      <PageContainer className={clsx(styles.content, className)}>{children}</PageContainer>
    </AppBar>
  );
}
