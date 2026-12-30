import clsx from "clsx";
import { StackedBar } from "@/components/ui/charts/StackedBar/StackedBar";
import { SegmentedControl } from "@/components/ui/inputs/SegmentedControl/SegmentedControl";
import type { StatusFilter as StatusFilterValue } from "@/lib/job/filter";
import type { Tone } from "@/theme/tone";
import styles from "./StatusFilter.module.css";

type StatusFilterProps<Status extends string> = {
  /** Listed in the order to show them. */
  statuses: readonly Status[];
  details: Record<Status, { shortLabel: string; tone: Tone }>;
  counts: Record<Status, number>;
  value: StatusFilterValue<Status>;
  onChange: (value: StatusFilterValue<Status>) => void;
  className?: string;
};

/** Filters a list by status, under a thin bar showing how many items are in each one. */
export function StatusFilter<Status extends string>({
  statuses,
  details,
  counts,
  value,
  onChange,
  className,
}: StatusFilterProps<Status>) {
  const total = statuses.reduce((sum, status) => sum + counts[status], 0);

  return (
    <div className={clsx(styles.statusFilter, className)}>
      <StackedBar
        variant="thin"
        segments={statuses.map((status) => ({ id: status, value: counts[status], tone: details[status].tone }))}
      />
      <SegmentedControl<StatusFilterValue<Status>>
        variant="rail"
        label="Filter by status"
        value={value}
        onChange={onChange}
        options={[
          { value: "all", label: "All", count: total },
          ...statuses.map((status) => ({
            value: status,
            label: details[status].shortLabel,
            count: counts[status],
            tone: details[status].tone,
          })),
        ]}
      />
    </div>
  );
}
