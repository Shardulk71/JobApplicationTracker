import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { ResumeForm } from "@/features/resume/ResumeForm/ResumeForm";
import { ResumeInsights } from "@/features/resume/ResumeInsights/ResumeInsights";
import { getResumeInsights } from "@/lib/data/tracker";
import { requireUser } from "@/lib/server/auth";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "My Resume" };

export default async function ResumePage() {
  const user = await requireUser();
  const insights = await getResumeInsights();

  return (
    <>
      <PageHeading title="My Resume" description="We keep structured insights to compare with each job post, never your raw resume" />
      <div className={styles.cards}>
        {insights && <ResumeInsights insights={insights} />}
        <ResumeForm isReplacing={insights !== null} userName={user.name} />
      </div>
    </>
  );
}
