import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { NewsItem } from "@/lib/types";
import { DetailSection } from "../DetailSection/DetailSection";
import styles from "./CompanyNews.module.css";

type CompanyNewsProps = {
  company: string;
  summary: string | null;
  news: NewsItem[];
};

/** Every headline shows its date and links to its source, so the user can check it. */
export function CompanyNews({ company, summary, news }: CompanyNewsProps) {
  return (
    <DetailSection
      title={`About ${company} & Recent News`}
      aside={
        news.length > 0 && (
          <Typography variant="overline" component="span" className={styles.source}>
            From Exa
          </Typography>
        )
      }
    >
      <Typography className={styles.summary}>{summary ?? "No company summary yet."}</Typography>
      {news.length === 0 ? (
        <Typography className={styles.summary}>No recent news found yet.</Typography>
      ) : (
        <ul className={styles.news}>
          {news.map(({ id, date, headline, url }) => (
            <li key={id} className={styles.newsItem}>
              <Typography variant="overline" component="span" className={styles.date}>
                {date}
              </Typography>
              {url ? (
                <Link href={url} target="_blank" rel="noopener noreferrer" className={styles.headline}>
                  {headline}
                </Link>
              ) : (
                <span className={styles.headline}>{headline}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </DetailSection>
  );
}
