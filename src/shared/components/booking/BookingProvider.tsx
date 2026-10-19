"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { BookingDialog } from "./BookingDialog";

export type BookingPrefill = {
  zip?: string;
  appliance?: string;
};

type BookingContextValue = {
  openBooking: (prefill?: BookingPrefill) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

/**
 * Owns the single booking dialog. Any `a[href="#book"]` or `[data-book]` element on the page opens it,
 * so server components can keep using plain links (progressive enhancement: without JS the link jumps
 * to the ZIP / booking card).
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  // Bumped on every open so the dialog remounts its form with fresh state.
  const [session, setSession] = useState(0);

  const openBooking = useCallback((next: BookingPrefill = {}) => {
    setPrefill(next);
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const trigger = (e.target as Element | null)?.closest<HTMLElement>('a[href="#book"], [data-book]');
      if (!trigger) return;
      e.preventDefault();
      openBooking({ appliance: trigger.dataset.book || undefined });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openBooking]);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog key={session} open={open} prefill={prefill} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  );
}
