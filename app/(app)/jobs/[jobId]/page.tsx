import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { JobHeader } from "@/features/jobDetails/JobHeader/JobHeader";
import { JobOverview } from "@/features/jobDetails/JobOverview/JobOverview";
import { OutreachCard } from "@/features/jobDetails/sidebar/OutreachCard/OutreachCard";
import { PeopleCard } from "@/features/jobDetails/sidebar/PeopleCard/PeopleCard";
import { getBackground } from "@/lib/contacts/background";
import { getContactQuery } from "@/lib/contacts/contactSearch";
import { getJob, getJobContacts, getJobDetails, getPotentialContacts, getResumeInsights, hasSampleData } from "@/lib/data/tracker";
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
  const [job, details, contacts, potentialContacts, insights, isSample] = await Promise.all([
    getJob(jobId),
    getJobDetails(jobId),
    getJobContacts(jobId),
    getPotentialContacts(jobId),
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
            <PeopleCard
              job={job}
              contacts={potentialContacts}
              defaultQuery={getContactQuery(job)}
              background={getBackground(insights, job)}
            />
            <OutreachCard company={job.company} contacts={contacts} />
          </div>
        </div>
      </PageContent>
    </>
  );
}
