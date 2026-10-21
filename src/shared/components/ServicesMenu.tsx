"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constants";
import { SERVICES } from "@/content/services";
import { ArrowRightIcon, ChevronDownIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

/** Desktop "Services" link with a CSS-only two-column mega-menu (hover or keyboard focus). */
export function ServicesMenu() {
  const pathname = usePathname();
  const current = pathname === ROUTES.services || pathname.startsWith(`${ROUTES.services}/`);
  return (
    <div className="group relative">
      <Link
        href={ROUTES.services}
        aria-current={current ? "page" : undefined}
        className={cn(
          "flex items-center gap-1 border-b-2 py-1.5 hover:border-brand hover:text-brand",
          current ? "border-brand text-brand" : "border-transparent text-ink-700",
        )}
      >
        Services
        <ChevronDownIcon className="size-3 transition-transform duration-180 group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className="invisible absolute top-full -left-4 z-60 pt-3 opacity-0 transition-opacity duration-180 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="grid w-130 grid-cols-2 gap-x-1 gap-y-0.5 rounded-panel bg-surface p-2.5 shadow-menu">
          {SERVICES.map(({ slug, repairLabel, icon: Icon }) => (
            <li key={slug}>
              <Link
                href={ROUTES.service(slug)}
                className="flex items-center gap-3 rounded-item px-2.5 py-2 text-sm font-semibold text-ink hover:bg-brand-50 hover:text-brand-hover"
              >
                <span className="flex size-8.5 shrink-0 items-center justify-center rounded-icon bg-brand-100 text-brand-hover">
                  <Icon className="size-4.5" />
                </span>
                {repairLabel}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={ROUTES.services}
              className="flex h-full items-center gap-1.5 rounded-item px-2.5 py-2 text-sm font-bold text-brand-hover hover:text-brand"
            >
              View All Services
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
