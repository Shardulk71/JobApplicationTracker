"use client";

import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useState } from "react";
import { signOut } from "@/app/auth/actions";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import { getInitials } from "@/lib/utils/text";
import styles from "./AccountMenu.module.css";

type AccountMenuProps = {
  name: string | null;
  email: string | null;
};

export function AccountMenu({ name, email }: AccountMenuProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const displayName = name ?? email ?? "Your account";

  return (
    <>
      <IconButton
        aria-label="Account"
        aria-haspopup="dialog"
        aria-expanded={anchor !== null}
        onClick={(event) => setAnchor(event.currentTarget)}
        className={styles.trigger}
      >
        <ToneAvatar>{getInitials(displayName)}</ToneAvatar>
      </IconButton>
      <Popover
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <div className={styles.panel}>
          <div>
            <Typography variant="subtitle1" component="p">
              {displayName}
            </Typography>
            {name && email && (
              <Typography variant="body2" color="textSecondary">
                {email}
              </Typography>
            )}
          </div>
          <Button component={Link} href="/resume" variant="neutral" size="small" fullWidth onClick={() => setAnchor(null)}>
            My Resume
          </Button>
          <form action={signOut}>
            <Button type="submit" variant="neutral" size="small" fullWidth>
              Sign Out
            </Button>
          </form>
        </div>
      </Popover>
    </>
  );
}
