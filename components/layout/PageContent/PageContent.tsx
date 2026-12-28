import type { ReactNode } from "react";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import styles from "./PageContent.module.css";

/** The main area below the top bar. Stacks its children with the standard gap. */
export function PageContent({ children }: { children: ReactNode }) {
  return (
    <PageContainer as="main" className={styles.pageContent}>
      {children}
    </PageContainer>
  );
}
