"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/shared/lib/utils";
import type { BrandProblem } from "@/types";

export type ProblemTab = { slug: string; label: string; image: string; problems: BrandProblem[] };

/** Next tab index for each navigation key; arrows wrap around. */
const KEY_MOVES: Record<string, (current: number, last: number) => number> = {
  ArrowRight: (i, last) => (i === last ? 0 : i + 1),
  ArrowLeft: (i, last) => (i === 0 ? last : i - 1),
  Home: () => 0,
  End: (_, last) => last,
};

/**
 * One tab per appliance (WAI-ARIA tabs, automatic activation). Every panel is server-rendered and the inactive ones
 * are `hidden`, so all problems stay in the HTML.
 */
export function ProblemTabs({ tabs }: { tabs: ProblemTab[] }) {
  const [selected, setActive] = useState(0);
  const active = Math.min(selected, tabs.length - 1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    setActive(index);
    const tab = tabRefs.current[index];
    tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const move = KEY_MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    select(move(active, tabs.length - 1));
  }

  if (!tabs.length) return null;

  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <div
        role="tablist"
        aria-label="Appliance"
        onKeyDown={onKeyDown}
        className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 pt-1.5 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:p-0"
      >
        {tabs.map((tab, i) => {
          const on = i === active;
          return (
            <button
              key={tab.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`problems-tab-${tab.slug}`}
              aria-selected={on}
              aria-controls={`problems-panel-${tab.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm whitespace-nowrap transition-all duration-180 lg:pl-2",
                on
                  ? "bg-brand font-bold text-white shadow-cta"
                  : "bg-surface font-semibold text-ink-700 shadow-ring hover:text-brand-hover lg:bg-surface-muted lg:shadow-none",
              )}
            >
              <span className="flex size-6.5 items-center justify-center rounded-full bg-white lg:size-7.5">
                <Image src={tab.image} alt="" width={48} height={48} className="size-4.5 object-contain lg:size-6" />
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.slug}
          role="tabpanel"
          id={`problems-panel-${tab.slug}`}
          aria-labelledby={`problems-tab-${tab.slug}`}
          tabIndex={0}
          hidden={i !== active}
          className="rounded-tile focus-visible:outline-offset-4"
        >
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] lg:gap-3">
            {tab.problems.map((problem) => (
              <li
                key={problem.title}
                className="flex flex-col gap-1.25 rounded-tile bg-surface px-4 py-3.5 shadow-ring lg:gap-1.5 lg:px-4.5 lg:py-4"
              >
                <div className="flex items-center justify-between gap-2 lg:items-start lg:gap-2.5">
                  <h3 className="text-[15px] font-extrabold text-ink lg:leading-5.5">{problem.title}</h3>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.25 py-0.5 text-[11px] font-bold whitespace-nowrap lg:px-2.5 lg:py-0.75 lg:text-xs",
                      problem.sameDay
                        ? "bg-success-soft text-success-ink shadow-[inset_0_0_0_1px_var(--color-success-ring)]"
                        : "bg-surface-muted text-ink-600",
                    )}
                  >
                    {problem.sameDay ? "Same day" : "1–2 days"}
                  </span>
                </div>
                <p className="text-[13px] leading-4.5 text-ink-600 lg:leading-4.75">{problem.description}</p>
                <p className="text-xs leading-4.5 text-ink-500">
                  Usual fix: <strong className="font-bold text-ink-800">{problem.fix}</strong>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
