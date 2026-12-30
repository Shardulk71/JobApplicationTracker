import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { Greeting } from "@/features/home/Greeting/Greeting";
import { NextUpCard } from "@/features/home/NextUpCard/NextUpCard";
import { PipelineCard } from "@/features/home/PipelineCard/PipelineCard";
import { RecentUpdates } from "@/features/home/RecentUpdates/RecentUpdates";
import { SkillGapsCard } from "@/features/home/SkillGapsCard/SkillGapsCard";
import { PasteJobCard } from "@/features/jobs/PasteJobCard/PasteJobCard";
import { getContacts, getJobs, getNextUp, getResumeInsights, getUpdates } from "@/lib/data/tracker";
import { CHAT_STATUSES, JOB_STATUS_ORDER, JOB_STATUSES } from "@/lib/job/status";
import { requireUser } from "@/lib/server/auth";
import { countActiveJobs, countByStatus, getAverageMatch, getChatSummary, getTopSkillGaps } from "@/lib/summary";
import { getFirstName, pluralize } from "@/lib/utils/text";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Home" };

export default async function HomePage() {
  const user = await requireUser();
  const [jobs, contacts, updates, nextUp, resumeInsights] = await Promise.all([
    getJobs(),
    getContacts(),
    getUpdates(),
    getNextUp(),
    getResumeInsights(),
  ]);

  const jobsById = new Map(jobs.map((job) => [job.id, job]));
  const contactsById = new Map(contacts.map((contact) => [contact.id, contact]));
  const updatesWithDetails = updates.flatMap((update) => {
    const job = jobsById.get(update.jobId);
    const contact = update.contactId ? contactsById.get(update.contactId) : undefined;
    return job ? [{ ...update, job, contact }] : [];
  });

  const nextUpWithTones = nextUp.flatMap((item) => {
    const job = jobsById.get(item.jobId);
    const contact = item.contactId ? contactsById.get(item.contactId) : undefined;
    if (contact) return [{ ...item, tone: CHAT_STATUSES[contact.status].tone }];
    return job ? [{ ...item, tone: JOB_STATUSES[job.status].tone }] : [];
  });

  const attention = `${pluralize(nextUpWithTones.length, "item")} ${nextUpWithTones.length === 1 ? "needs" : "need"} your attention`;
  const scope = `${pluralize(countActiveJobs(jobs), "active role")} and ${pluralize(contacts.length, "coffee chat")}`;

  return (
    <>
      <PageHeading
        title={<Greeting firstName={user.name ? getFirstName(user.name) : undefined} />}
        description={`${attention} across ${scope}`}
      />
      <div className={styles.overview}>
        <PipelineCard
          jobCounts={countByStatus(jobs, JOB_STATUS_ORDER)}
          averageMatch={getAverageMatch(jobs)}
          chats={getChatSummary(contacts)}
        />
        <NextUpCard items={nextUpWithTones} />
      </div>
      <div className={styles.details}>
        <RecentUpdates updates={updatesWithDetails} />
        <div className={styles.sidebar}>
          <PasteJobCard rows={5} hasResume={resumeInsights !== null} />
          <SkillGapsCard gaps={getTopSkillGaps(jobs)} jobCount={jobs.length} />
        </div>
      </div>
    </>
  );
}
