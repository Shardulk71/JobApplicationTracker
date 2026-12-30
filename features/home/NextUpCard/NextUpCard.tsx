import Typography from "@mui/material/Typography";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { SectionCard } from "@/components/ui/cards/SectionCard/SectionCard";
import { BoltIcon } from "@/components/ui/icons/icons";
import { ListRow } from "@/components/ui/labels/ListRow/ListRow";
import { StatusDot } from "@/components/ui/labels/StatusDot/StatusDot";
import type { NextUpItem } from "@/lib/types";
import type { Tone } from "@/theme/tone";
import styles from "./NextUpCard.module.css";

/** The tone comes from the status of the contact, or of the job when no contact is involved. */
export type NextUpItemWithTone = NextUpItem & { tone: Tone };

export function NextUpCard({ items }: { items: NextUpItemWithTone[] }) {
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
              title={
                <>
                  <StatusDot tone={item.tone} className={styles.dot} />
                  {item.title}
                </>
              }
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
