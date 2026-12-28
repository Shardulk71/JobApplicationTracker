import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { BoltIcon } from "@/components/ui/icons/icons";
import { ListRow } from "@/components/ui/ListRow/ListRow";
import { SectionCard } from "@/components/ui/SectionCard/SectionCard";
import type { NextUpItem } from "@/lib/types";
import styles from "./NextUpCard.module.css";

export function NextUpCard({ items }: { items: NextUpItem[] }) {
  return (
    <SectionCard
      title="Next up"
      titleStyle="label"
      titleIcon={<BoltIcon className={styles.icon} />}
      aside={items.length > 0 && <span className={styles.count}>{items.length} urgent</span>}
      className={styles.nextUpCard}
    >
      {items.length === 0 ? (
        <Typography variant="body2">Nothing needs your attention right now.</Typography>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <ListRow
              key={item.id}
              title={item.title}
              description={item.summary}
              action={
                item.isPrimary ? (
                  <ActionButton label={item.actionLabel} variant="contained" color="tertiary" />
                ) : (
                  <ActionButton label={item.actionLabel} variant="neutral" />
                )
              }
              className={styles.item}
            />
          ))}
        </ul>
      )}
      <Typography variant="body2" className={styles.note}>
        All outreach notes stay linked to their specific job.
      </Typography>
    </SectionCard>
  );
}
