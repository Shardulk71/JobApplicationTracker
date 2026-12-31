import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { ContactAvatar } from "@/components/ui/labels/ContactAvatar/ContactAvatar";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import { ContactFacts } from "@/features/contactDetails/ContactFacts/ContactFacts";
import { ContactNotes } from "@/features/contactDetails/ContactNotes/ContactNotes";
import { JobTopBar } from "@/features/jobDetails/JobTopBar/JobTopBar";
import { getRoleAtCompany } from "@/lib/contacts/coffeeChat";
import { getContact, getJob } from "@/lib/data/tracker";
import { requireUser } from "@/lib/server/auth";
import styles from "./page.module.css";

type ContactPageProps = { params: Promise<{ contactId: string }> };

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  await requireUser();
  const contact = await getContact((await params).contactId);
  return { title: contact?.name ?? "Person Not Found" };
}

export default async function ContactPage({ params }: ContactPageProps) {
  await requireUser();
  const contact = await getContact((await params).contactId);
  const job = contact && (await getJob(contact.jobId));
  if (!contact || !job) notFound();

  return (
    <>
      <JobTopBar
        title={contact.name}
        avatar={<ContactAvatar name={contact.name} />}
        subtitle={getRoleAtCompany(contact)}
        back={{ href: "/chats", label: "Back to Coffee Chats" }}
      >
        {contact.channel !== null && <StatusLabel tone="neutral">Sample data</StatusLabel>}
      </JobTopBar>
      <PageContent>
        <div className={styles.columns}>
          <ContactNotes contact={contact} />
          <ContactFacts contact={contact} job={job} />
        </div>
      </PageContent>
    </>
  );
}
