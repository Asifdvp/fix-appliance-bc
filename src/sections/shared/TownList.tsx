"use client";

import Link from "next/link";
import { useId, type MouseEvent } from "react";
import { AREA_COPY } from "@/content/service-area";
import { CheckIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import type { MapTown } from "@/types";
import { useAreaMap } from "./AreaMapContext";

const TEXT = "flex items-center gap-2 text-sm leading-5 font-medium text-ink-800 lg:font-semibold";
// The negative margins grow the hit area to 32px without moving the layout; the selected town gets a brand tint.
const CHIP =
  "-mx-2 -my-1.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:text-brand-hover data-active:bg-brand-50 data-active:text-brand";

const isPlainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

type TownListProps = { towns: MapTown[] };

/**
 * The main towns beside the map: picking one flies the map there and opens its card. A town with its own page is a
 * real link (crawlable, and it still opens in a new tab with a modifier key); a plain click shows it on the map, and
 * the card there links on to the page.
 */
export function TownList({ towns }: TownListProps) {
  const { selected, select } = useAreaMap();
  const hintId = useId();

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:grid-cols-3 lg:grid-cols-2 lg:gap-x-5">
        {towns.map(({ name, href }) => {
          const props = {
            "data-active": selected?.name === name || undefined,
            className: cn(TEXT, CHIP),
            children: (
              <>
                <CheckIcon className="size-3.5 shrink-0 text-success" strokeWidth={2.4} />
                {name}
              </>
            ),
          };
          return (
            <li key={name} className="flex">
              {href ? (
                <Link
                  href={href}
                  aria-describedby={hintId}
                  onClick={(e) => {
                    if (!isPlainClick(e)) return;
                    e.preventDefault();
                    select({ name, from: "list" });
                  }}
                  {...props}
                />
              ) : (
                <button
                  type="button"
                  aria-pressed={selected?.name === name}
                  onClick={() => select({ name, from: "list" })}
                  {...props}
                />
              )}
            </li>
          );
        })}
        <li className={TEXT}>
          <CheckIcon className="size-3.5 shrink-0 text-success" strokeWidth={2.4} />
          {AREA_COPY.nearby}
        </li>
      </ul>
      <span id={hintId} hidden>
        {AREA_COPY.map.linkHint}
      </span>
    </>
  );
}
