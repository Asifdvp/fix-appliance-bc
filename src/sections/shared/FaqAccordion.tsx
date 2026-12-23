"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import type { FaqItem } from "@/types";

/** Numbered single-open accordion; the first item starts open (design: FAQ). */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <ul className="flex flex-col gap-3">
      {items.map(({ question, answer }, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li
            key={question}
            className={cn(
              "rounded-[18px] bg-surface transition-shadow duration-180 lg:rounded-panel",
              isOpen
                ? "shadow-[inset_0_0_0_2px_var(--color-brand)] lg:shadow-[inset_0_0_0_1.5px_var(--color-brand),0px_18px_40px_-8px_rgba(15,23,42,0.12)]"
                : "shadow-ring lg:shadow-[inset_0_0_0_1px_var(--color-line),0px_10px_30px_-5px_rgba(15,23,42,0.05)]",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-3.5 px-5 py-4.5 text-left text-base leading-5.5 font-bold text-ink transition-colors hover:text-brand lg:justify-between lg:gap-4 lg:px-6 lg:py-5 lg:leading-6"
              >
                <span className="flex flex-1 items-center gap-3.5 lg:gap-2">
                  <span
                    className={cn(
                      "w-auto shrink-0 text-sm font-extrabold lg:w-8",
                      isOpen ? "text-brand" : "text-ink-500",
                    )}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{question}</span>
                </span>
                <ChevronDownIcon
                  className={cn(
                    "size-4 shrink-0 transition-transform duration-200",
                    isOpen ? "rotate-180 text-brand" : "text-ink-500",
                  )}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="px-5 pb-5 text-sm leading-5.5 text-ink-600 lg:pr-14 lg:pb-5.5 lg:pl-16">{answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
