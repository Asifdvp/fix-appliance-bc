"use client";

import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/utils";

type TocItem = { id: string; label: string };

type TocNavProps = { items: TocItem[]; title?: string };

/** Section links ("In this guide"); highlights the section currently being read (scroll-spy). */
export function TocNav({ items, title = "In this guide" }: TocNavProps) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        // The topmost section inside the reading band wins.
        const next = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]?.[0];
        if (next) setActive(next);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-labelledby="toc-title" className="flex flex-col gap-3.5">
      <h2
        id="toc-title"
        className="text-[13px] font-extrabold tracking-[0.8px] text-ink-500 uppercase lg:tracking-[0.6px]"
      >
        {title}
      </h2>
      <ol className="flex flex-col gap-1">
        {items.map(({ id, label }) => {
          const current = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "block rounded-icon px-2.5 py-2 text-sm leading-5 font-semibold transition-colors duration-180 hover:bg-brand-50 hover:text-brand-hover",
                  current ? "bg-brand-50 text-brand-hover" : "text-ink-700",
                )}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
