import Link from "next/link";
import { Brand } from "@/components/layout/Brand/Brand";
import { TopBar } from "@/components/layout/TopBar/TopBar";
import { ActionButton } from "@/components/ui/actions/ActionButton/ActionButton";
import { AddIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/labels/StatusLabel/StatusLabel";
import type { User } from "@/lib/server/auth";
import { AccountMenu } from "./AccountMenu";
import { MainNav, type NavItem } from "./MainNav";
import styles from "./AppHeader.module.css";

type AppHeaderProps = {
  user: User;
  navItems: NavItem[];
  /** Set when parts of the page are made up. */
  isSample: boolean;
};

export function AppHeader({ user, navItems, isSample }: AppHeaderProps) {
  return (
    <TopBar>
      <Link href="/" className={styles.homeLink}>
        <Brand />
      </Link>
      <MainNav items={navItems} className={styles.nav} />
      {isSample && <StatusLabel tone="neutral">Includes sample data</StatusLabel>}
      <ActionButton
        label="Add Job"
        href="/jobs/new"
        variant="contained"
        startIcon={<AddIcon />}
        className={styles.addButton}
      />
      <AccountMenu name={user.name} email={user.email} />
    </TopBar>
  );
}
