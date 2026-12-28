import type { ReactNode } from "react";
import { AppHeader } from "@/components/layout/AppHeader/AppHeader";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { requireUser } from "@/lib/auth";
import { getContacts, getJobs } from "@/lib/data/tracker";

/** The frame for pages in the main menu. Pages with their own top bar go outside this folder. */
export default async function MainLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const [jobs, contacts] = await Promise.all([getJobs(), getContacts()]);

  return (
    <>
      <AppHeader
        user={user}
        navItems={[
          { href: "/", label: "Home" },
          { href: "/jobs", label: "My Jobs", count: jobs.length },
          { href: "/chats", label: "Coffee Chats", count: contacts.length },
        ]}
      />
      <PageContent>{children}</PageContent>
    </>
  );
}
