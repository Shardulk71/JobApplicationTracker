import Link from "next/link";
import { Brand } from "@/components/layout/Brand/Brand";
import { TopBar } from "@/components/layout/TopBar/TopBar";
import { ActionButton } from "@/components/ui/ActionButton/ActionButton";
import { AddPhotoIcon } from "@/components/ui/icons/icons";
import { StatusLabel } from "@/components/ui/StatusLabel/StatusLabel";
import type { User } from "@/lib/auth";
import { AccountMenu } from "./AccountMenu";
import styles from "./AppHeader.module.css";
import { MainNav, type NavItem } from "./MainNav";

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
        label="Add Job Screenshot"
        variant="contained"
        startIcon={<AddPhotoIcon />}
        className={styles.addButton}
      />
      <AccountMenu name={user.name} email={user.email} />
    </TopBar>
  );
}
