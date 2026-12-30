import Typography from "@mui/material/Typography";
import { formatPost, type PostBlock } from "@/lib/jobPost/postFormat";
import type { Job } from "@/lib/types";
import styles from "./FullJobPost.module.css";

type FullJobPostProps = {
  job: Pick<Job, "title" | "company">;
  text: string | null;
};

/**
 * The saved copy of the job post, because posts get taken down.
 * It has no title of its own, because the tab above already names it.
 */
export function FullJobPost({ job, text }: FullJobPostProps) {
  const blocks = formatPost(text ?? "", job);
  if (blocks.length === 0) return <Typography className={styles.empty}>No job post was saved for this job.</Typography>;

  return (
    <div className={styles.post}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "heading") return <h2 className={styles.heading}>{block.text}</h2>;
  if (block.type === "paragraph") return <p className={styles.paragraph}>{block.text}</p>;
  return (
    <ul className={styles.list}>
      {block.items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
