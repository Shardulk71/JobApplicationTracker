import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/layout/PageContent/PageContent";
import { JobHeader } from "@/features/jobDetails/JobHeader/JobHeader";
import { JobOverview } from "@/features/jobDetails/JobOverview/JobOverview";
import { LeadFinder } from "@/features/jobDetails/sidebar/LeadFinder/LeadFinder";
import { OutreachCard } from "@/features/jobDetails/sidebar/OutreachCard/OutreachCard";
import { getJob, getJobContacts, getJobDetails, getProfile, getResumeInsights, hasSampleData } from "@/lib/data/tracker";
import { getLeadSearch } from "@/lib/job/leadSearch";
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
  const [job, details, contacts, profile, insights, isSample] = await Promise.all([
    getJob(jobId),
    getJobDetails(jobId),
    getJobContacts(jobId),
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
            <LeadFinder company={job.company} search={getLeadSearch(job, profile)} leads={details.leads} />
            <OutreachCard company={job.company} contacts={contacts} />
          </div>
        </div>
      </PageContent>
    </>
  );
}
