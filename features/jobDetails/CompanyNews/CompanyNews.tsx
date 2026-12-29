"use client";

import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { findNews } from "@/app/(app)/jobs/[jobId]/actions";
import { ExternalLink } from "@/components/ui/ExternalLink/ExternalLink";
import { SearchIcon } from "@/components/ui/icons/icons";
import { getGoogleNewsUrl } from "@/lib/companyNews";
import type { Job, NewsItem } from "@/lib/types";
import { DetailSection } from "../DetailSection/DetailSection";
import { useJobRequest } from "../useJobRequest";
import styles from "./CompanyNews.module.css";

type CompanyNewsProps = {
  job: Pick<Job, "id" | "company" | "location">;
  /** Null until the user searches. */
  news: NewsItem[] | null;
};

/** Every headline shows its date and links to its source, so the user can check it. */
export function CompanyNews({ job, news }: CompanyNewsProps) {
  const { run, isPending, error } = useJobRequest(() => findNews(job.id));

  return (
    <DetailSection
      title="In the News"
      description={news === null && "See what the company has been up to lately"}
      aside={
        <Button variant="text" size="small" startIcon={<SearchIcon />} onClick={run} disabled={isPending}>
          {isPending ? "Searching…" : news ? "Check Again" : "Find News"}
        </Button>
      }
    >
      {error && (
        <Typography role="alert" variant="body2" color="error">
          {error}
        </Typography>
      )}
      {news?.length === 0 && <Typography className={styles.empty}>No news from the last 6 months found.</Typography>}
      {news && news.length > 0 && (
        <ul className={styles.news}>
          {news.map(({ id, date, headline, url, source }) => (
            <li key={id} className={styles.newsItem}>
              <Typography variant="overline" component="span" className={styles.date}>
                {date}
              </Typography>
              <div className={styles.story}>
                {url ? (
                  <Link
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="textPrimary"
                    underline="hover"
                    className={styles.headline}
                  >
                    {headline}
                  </Link>
                ) : (
                  <span className={styles.headline}>{headline}</span>
                )}
                {source && (
                  <Typography variant="body2" color="textSecondary">
                    {source}
                  </Typography>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {(news || error) && <ExternalLink href={getGoogleNewsUrl(job)} label="See more on Google News" className={styles.more} />}
    </DetailSection>
  );
}
