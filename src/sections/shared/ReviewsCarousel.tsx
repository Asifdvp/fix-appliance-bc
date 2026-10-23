"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

const ARROW =
  "flex size-11 items-center justify-center rounded-full transition-colors duration-180 aria-disabled:cursor-default";

/**
 * Swipeable review track below `lg` (scroll-snap + prev/next + dots); a plain 3-column grid from `lg` up.
 * Children are the review cards, already rendered on the server.
 */
export function ReviewsCarousel({ children, count }: { children: ReactNode; count: number }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      setActive(atEnd ? count - 1 : Math.round(track.scrollLeft / step()));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [count, step]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(count - 1, index));
    const maxScroll = track.scrollWidth - track.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: Math.min(clamped * step(), maxScroll), behavior: reduce ? "auto" : "smooth" });
  };

  // From `sm` up the wrapper and track use `display: contents`, so the cards join the parent grid.
  return (
    <div className="flex min-w-0 flex-col gap-5 sm:contents">
      <ul
        ref={trackRef}
        aria-label="Customer reviews"
        // Focusable so keyboard users can scroll the strip with arrow keys (WCAG 2.1.1).
        tabIndex={0}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-4 sm:contents"
      >
        {children}
      </ul>
      <div className="flex items-center justify-between sm:hidden">
        <div className="flex items-center gap-1">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              className="flex size-7 items-center justify-center"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-250",
                  i === active ? "w-6 bg-brand" : "w-2 bg-line",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-disabled={active === 0}
            aria-label="Previous review"
            className={cn(ARROW, active > 0 ? "bg-brand text-white" : "bg-surface-muted text-ink-400")}
          >
            <ArrowLeftIcon className="size-4.5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-disabled={active === count - 1}
            aria-label="Next review"
            className={cn(ARROW, active < count - 1 ? "bg-brand text-white" : "bg-surface-muted text-ink-400")}
          >
            <ArrowRightIcon className="size-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
