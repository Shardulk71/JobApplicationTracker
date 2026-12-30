import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { JobHeader } from "@/features/jobDetails/JobHeader/JobHeader";
import { JobOverview } from "@/features/jobDetails/JobOverview/JobOverview";
import { OutreachCard } from "@/features/jobDetails/sidebar/OutreachCard/OutreachCard";
import { ContactFinder } from "@/features/jobDetails/sidebar/ContactFinder/ContactFinder";
import { getContactQuery } from "@/lib/contacts/contactSearch";
import { getJob, getJobContacts, getJobDetails, getPotentialContacts, getProfile, getResumeInsights, hasSampleData } from "@/lib/data/tracker";
import { requireUser } from "@/lib/server/auth";
import styles from "./page.module.css";

type JobPageProps = { params: Promise<{ jobId: string }> };

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  await requireUser();
  const job = await getJob((await params).jobId);
  return { title: job ? `${job.title} · ${job.company}` : "Job Not Found" };
}

export default async function JobPage({ params }: JobPageProps) {
  await requireUser();
  const { jobId } = await params;
  const [job, details, contacts, potentialContacts, profile, insights, isSample] = await Promise.all([
    getJob(jobId),
    getJobDetails(jobId),
    getJobContacts(jobId),
    getPotentialContacts(jobId),
    getProfile(),
    getResumeInsights(),
    hasSampleData(jobId),
  ]);
  if (!job || !details) notFound();

  return (
    <>
      <JobHeader job={job} isSample={isSample} />
      <PageContent>
        <div className={styles.columns}>
          <JobOverview job={job} details={details} contacts={contacts} hasResume={insights !== null} />
          <div className={styles.sidebar}>
            <ContactFinder job={job} contacts={potentialContacts} defaultQuery={getContactQuery(job, profile)} />
            <OutreachCard company={job.company} contacts={contacts} />
          </div>
        </div>
      </PageContent>
    </>
  );
}
