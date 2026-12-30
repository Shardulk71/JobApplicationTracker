import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { JobReview } from "@/features/jobReview/JobReview/JobReview";
import { getJob, getPostText, getResumeInsights } from "@/lib/data/tracker";
import { getJobPath } from "@/lib/routes";
import { requireUser } from "@/lib/server/auth";

type ReviewPageProps = { params: Promise<{ jobId: string }> };

export async function generateMetadata({ params }: ReviewPageProps): Promise<Metadata> {
  await requireUser();
  const job = await getJob((await params).jobId);
  return { title: job ? `Check the Details · ${job.company}` : "Job Not Found" };
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  await requireUser();
  const { jobId } = await params;
  const [job, postText, resumeInsights] = await Promise.all([getJob(jobId), getPostText(jobId), getResumeInsights()]);
  if (!job) notFound();
  if (!job.needsReview) redirect(getJobPath(job.id));

  return <JobReview job={job} postText={postText} hasResume={resumeInsights !== null} />;
}
