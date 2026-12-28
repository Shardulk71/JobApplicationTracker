import type { Metadata } from "next";
import { JobList } from "@/features/jobs/JobList/JobList";
import { requireUser } from "@/lib/auth";
import { getContacts, getJobs } from "@/lib/data/tracker";
import { getChatSummary } from "@/lib/summary";

export const metadata: Metadata = { title: "My Jobs" };

export default async function JobsPage() {
  await requireUser();
  const [jobs, contacts] = await Promise.all([getJobs(), getContacts()]);

  const jobsWithOutreach = jobs.map((job) => {
    const { reachedOut, replied } = getChatSummary(contacts.filter((contact) => contact.jobId === job.id));
    return { ...job, reachedOut, replied };
  });

  return <JobList jobs={jobsWithOutreach} />;
}
