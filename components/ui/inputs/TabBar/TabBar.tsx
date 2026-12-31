"use client";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import clsx from "clsx";
import type { ComponentType } from "react";
import chipStyles from "../glossyChip.module.css";
import styles from "./TabBar.module.css";

type TabBarProps<Value extends string> = {
  /** Names the set of tabs for screen readers. */
  label: string;
  tabs: { value: Value; label: string; Icon: ComponentType<SvgIconProps> }[];
  value: Value;
  onChange: (value: Value) => void;
  /** Connects the tabs to their panel. Use the same one in getPanelProps. */
  id: string;
  className?: string;
};

function getTabId(id: string, value: string) {
  return `${id}-${value}-tab`;
}

/** Put these on the element that holds one tab's content. The others stay on the page, hidden, so work in progress is kept. */
export function getPanelProps(id: string, value: string, selected: string) {
  return { role: "tabpanel", id: `${id}-${value}-panel`, "aria-labelledby": getTabId(id, value), hidden: value !== selected } as const;
}

/** Switches between views of the same thing. To filter a list, use SegmentedControl. */
export function TabBar<Value extends string>({ label, tabs, value, onChange, id, className }: TabBarProps<Value>) {
  return (
    <Tabs
      aria-label={label}
      value={value}
      onChange={(_, next: Value) => onChange(next)}
      variant="scrollable"
      scrollButtons={false}
      data-tone="primary"
      // MUI slides the indicator between tabs, so it is drawn as the selected chip.
      classes={{ list: styles.list, indicator: clsx(styles.indicator, chipStyles.glossyChip) }}
      className={clsx(styles.tabBar, className)}
    >
      {tabs.map(({ value: tabValue, label: tabLabel, Icon }) => (
        <Tab
          key={tabValue}
          value={tabValue}
          label={tabLabel}
          icon={<Icon className={styles.icon} />}
          iconPosition="start"
          id={getTabId(id, tabValue)}
          aria-controls={`${id}-${tabValue}-panel`}
          classes={{ selected: styles.selected }}
          className={styles.tab}
        />
      ))}
    </Tabs>
  );
}
