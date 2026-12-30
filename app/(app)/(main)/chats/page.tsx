import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ContactList } from "@/features/chats/ContactList/ContactList";
import { ReplyRate } from "@/features/chats/ReplyRate/ReplyRate";
import { getContacts, getJobs } from "@/lib/data/tracker";
import { requireUser } from "@/lib/server/auth";
import { getChatSummary } from "@/lib/summary";

export const metadata: Metadata = { title: "Coffee Chats" };

export default async function ChatsPage() {
  await requireUser();
  const [jobs, contacts] = await Promise.all([getJobs(), getContacts()]);

  const jobsById = new Map(jobs.map((job) => [job.id, job]));
  const contactsWithJobs = contacts.flatMap((contact) => {
    const job = jobsById.get(contact.jobId);
    return job ? [{ ...contact, job }] : [];
  });

  return (
    <>
      <PageHeading
        title="Coffee Chats"
        description="Every contact stays linked to their exact job"
        aside={<ReplyRate chats={getChatSummary(contacts)} />}
      />
      <ContactList contacts={contactsWithJobs} />
    </>
  );
}
