"use client";

import Snackbar from "@mui/material/Snackbar";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type ShowNotice = (message: string) => void;

const NoticeContext = createContext<ShowNotice | null>(null);

/** Shows one short message at a time at the bottom of the page. */
export function NoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState({ id: 0, message: "", isOpen: false });

  const showNotice = useCallback<ShowNotice>((message) => {
    setNotice((current) => ({ id: current.id + 1, message, isOpen: true }));
  }, []);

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
          if (reason !== "clickaway") setNotice((current) => ({ ...current, isOpen: false }));
        }}
      />
    </NoticeContext>
  );
}

export function useNotice() {
  const showNotice = useContext(NoticeContext);
  if (!showNotice) throw new Error("useNotice must be used inside NoticeProvider");
  return showNotice;
}
