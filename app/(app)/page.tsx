import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/PageHeading/PageHeading";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import { Greeting } from "@/features/home/Greeting/Greeting";
import { NextUpCard } from "@/features/home/NextUpCard/NextUpCard";
import { PipelineCard } from "@/features/home/PipelineCard/PipelineCard";
import { RecentUpdates } from "@/features/home/RecentUpdates/RecentUpdates";
import { ScreenshotCard } from "@/features/home/ScreenshotCard/ScreenshotCard";
import { SkillGapsCard } from "@/features/home/SkillGapsCard/SkillGapsCard";
import { requireUser } from "@/lib/auth";
import { getContacts, getJobs, getNextUp, getUpdates } from "@/lib/data/tracker";
import { countActiveJobs, countJobsByStatus, getAverageMatch, getChatSummary, getTopSkillGaps } from "@/lib/summary";
import { pluralize } from "@/lib/text";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Home" };

export default async function HomePage() {
  const user = await requireUser();
  const [jobs, contacts, updates, nextUp] = await Promise.all([getJobs(), getContacts(), getUpdates(), getNextUp()]);

  const jobsById = new Map(jobs.map((job) => [job.id, job]));
  const contactsById = new Map(contacts.map((contact) => [contact.id, contact]));
  const updatesWithDetails = updates.flatMap((update) => {
    const job = jobsById.get(update.jobId);
    const contact = update.contactId ? contactsById.get(update.contactId) : undefined;
    return job ? [{ ...update, job, contact }] : [];
  });

  const attention = `${pluralize(nextUp.length, "item")} ${nextUp.length === 1 ? "needs" : "need"} your attention`;
  const scope = `${pluralize(countActiveJobs(jobs), "active role")} and ${pluralize(contacts.length, "coffee chat")}`;

  return (
    <>
      <PageHeading
        title={<Greeting firstName={user.name?.split(/\s+/)[0]} />}
        description={`${attention} across ${scope}`}
        aside={<StatusLabel tone="neutral">Sample data</StatusLabel>}
      />
      <div className={styles.overview}>
        <PipelineCard
          jobCounts={countJobsByStatus(jobs)}
          averageMatch={getAverageMatch(jobs)}
          chats={getChatSummary(contacts)}
        />
        <NextUpCard items={nextUp} />
      </div>
      <div className={styles.details}>
        <RecentUpdates updates={updatesWithDetails} />
        <div className={styles.sidebar}>
          <ScreenshotCard />
          <SkillGapsCard gaps={getTopSkillGaps(jobs)} jobCount={jobs.length} />
        </div>
      </div>
    </>
  );
}
