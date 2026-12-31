"use client";

import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type NoticeAction = { label: string; onClick: () => void };
type Notice = { id: number; message: string; action?: NoticeAction; isOpen: boolean };
type ShowNotice = (message: string, action?: NoticeAction) => void;

const NoticeContext = createContext<ShowNotice | null>(null);

/** Shows one short message at a time at the bottom of the page, with a button such as "Undo" when given one. */
export function NoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice>({ id: 0, message: "", isOpen: false });

  const showNotice = useCallback<ShowNotice>((message, action) => {
    setNotice((current) => ({ id: current.id + 1, message, action, isOpen: true }));
  }, []);

  const { action } = notice;
  const close = () => setNotice((current) => ({ ...current, isOpen: false }));

  return (
    <NoticeContext value={showNotice}>
      {children}
      <Snackbar
        // A new key restarts the timer when a second notice replaces the first.
        key={notice.id}
        open={notice.isOpen}
        message={notice.message}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        autoHideDuration={5000}
        onClose={(_, reason) => {
          if (reason !== "clickaway") close();
        }}
        action={
          action && (
            <Button
              variant="text"
              color="inherit"
              size="small"
              onClick={() => {
                close();
                action.onClick();
              }}
            >
              {action.label}
            </Button>
          )
        }
      />
    </NoticeContext>
  );
}

export function useNotice() {
  const showNotice = useContext(NoticeContext);
  if (!showNotice) throw new Error("useNotice must be used inside NoticeProvider");
  return showNotice;
}
