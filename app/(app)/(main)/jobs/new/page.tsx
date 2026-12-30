import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ScreenshotCard } from "@/features/home/ScreenshotCard/ScreenshotCard";
import { PasteJobCard } from "@/features/jobs/PasteJobCard/PasteJobCard";
import { getResumeInsights } from "@/lib/data/tracker";
import { requireUser } from "@/lib/server/auth";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Add Job" };

export default async function AddJobPage() {
  await requireUser();
  const resumeInsights = await getResumeInsights();

  return (
    <>
      <PageHeading title="Add Job" description="Paste a job post to see its skills and your match" />
      <div className={styles.columns}>
        <PasteJobCard rows={16} hasResume={resumeInsights !== null} />
        <ScreenshotCard />
      </div>
    </>
  );
}
