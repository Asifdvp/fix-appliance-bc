"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/** The town on show, and whether the town list picked it (the map then flies there) or a click on the map did. */
export type AreaMapSelection = { name: string; from: "list" | "map" };

type AreaMapContextValue = {
  selected: AreaMapSelection | null;
  select: (selection: AreaMapSelection) => void;
  clear: () => void;
  /** The map's box. On phones it sits above the list, so picking a town scrolls it back into view. */
  mapRef: RefObject<HTMLDivElement | null>;
};

const AreaMapContext = createContext<AreaMapContextValue | null>(null);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True when the box is hidden behind the sticky header or the phone action bar (its scroll margins say how tall). */
function isOutOfView(el: HTMLElement) {
  const { top, bottom } = el.getBoundingClientRect();
  const { scrollMarginTop, scrollMarginBottom } = getComputedStyle(el);
  return top < parseFloat(scrollMarginTop) || bottom > window.innerHeight - parseFloat(scrollMarginBottom);
}

/** Shares the selected town between the town list and the map of the service area section. */
export function AreaMapProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<AreaMapSelection | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const select = useCallback((selection: AreaMapSelection) => {
    setSelected(selection);
    const map = mapRef.current;
    if (selection.from === "list" && map && isOutOfView(map)) {
      map.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }, []);
  const clear = useCallback(() => setSelected(null), []);

  const value = useMemo(() => ({ selected, select, clear, mapRef }), [selected, select, clear]);
  return <AreaMapContext value={value}>{children}</AreaMapContext>;
}

export function useAreaMap() {
  const value = useContext(AreaMapContext);
  if (!value) throw new Error("useAreaMap must be used inside <AreaMapProvider>.");
  return value;
}
