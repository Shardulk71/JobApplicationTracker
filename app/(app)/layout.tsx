import type { ReactNode } from "react";
import { AppHeader } from "@/components/layout/AppHeader/AppHeader";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { NoticeProvider } from "@/components/ui/Notice/NoticeProvider";
import { requireUser } from "@/lib/auth";
import { getContacts, getJobs } from "@/lib/data/tracker";
import styles from "./layout.module.css";

/** The frame around every signed-in page. Each page must still call requireUser itself. */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const [jobs, contacts] = await Promise.all([getJobs(), getContacts()]);

  return (
    <NoticeProvider>
      <AppHeader
        user={user}
        navItems={[
          { href: "/", label: "Home" },
          { href: "/jobs", label: "My Jobs", count: jobs.length },
          { href: "/chats", label: "Coffee Chats", count: contacts.length },
        ]}
      />
      <PageContainer as="main" className={styles.main}>
        {children}
      </PageContainer>
    </NoticeProvider>
  );
}
