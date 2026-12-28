import AppBar from "@mui/material/AppBar";
import Link from "next/link";
import { Brand } from "@/components/layout/Brand/Brand";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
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
};

export function AppHeader({ user, navItems }: AppHeaderProps) {
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.appHeader}>
      <PageContainer className={styles.content}>
        <Link href="/" className={styles.homeLink}>
          <Brand />
        </Link>
        <MainNav items={navItems} className={styles.nav} />
        <StatusLabel tone="neutral">Sample data</StatusLabel>
        <ActionButton
          label="Add Job Screenshot"
          variant="contained"
          startIcon={<AddPhotoIcon />}
          className={styles.addButton}
        />
        <AccountMenu name={user.name} email={user.email} />
      </PageContainer>
    </AppBar>
  );
}
