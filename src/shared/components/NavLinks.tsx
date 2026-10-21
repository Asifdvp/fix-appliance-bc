"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/shared/lib/utils";

/** Desktop header links; the current section gets `aria-current` and the brand underline. */
export function NavLinks() {
  const pathname = usePathname();
  return NAV_LINKS.map(({ label, href }) => {
    const current = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        className={cn(
          "border-b-2 py-1.5 hover:border-brand hover:text-brand",
          current ? "border-brand text-brand" : "border-transparent text-ink-700",
        )}
      >
        {label}
      </Link>
    );
  });
}
