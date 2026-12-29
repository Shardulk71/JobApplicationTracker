"use client";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import clsx from "clsx";
import type { ComponentType } from "react";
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

export function getTabId(id: string, value: string) {
  return `${id}-${value}-tab`;
}

/** Put these on the element that shows the chosen tab's content. */
export function getPanelProps(id: string, value: string) {
  return { role: "tabpanel", id: `${id}-panel`, "aria-labelledby": getTabId(id, value) } as const;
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
      classes={{ indicator: styles.indicator }}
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
          aria-controls={tabValue === value ? `${id}-panel` : undefined}
          classes={{ selected: styles.selected }}
          className={styles.tab}
        />
      ))}
    </Tabs>
  );
}
