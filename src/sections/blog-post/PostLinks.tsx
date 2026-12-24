import Link from "next/link";
import { ROUTES } from "@/constants";
import { BRAND_PROFILES } from "@/content/brands";
import { SERVICES } from "@/content/services";
import { TOWN_PAGES } from "@/content/town-pages";
import { ArrowRightIcon } from "@/shared/icons";
import type { BlogPost, BlogSection } from "@/types";

const LINK =
  "group flex min-h-11 items-center justify-between gap-3 rounded-callout bg-surface px-4 py-3 text-[15px] font-bold text-ink shadow-ring hover:text-ink lg:rounded-panel";

/**
 * Internal links at the end of a guide: its service page, then the brand and town pages the article mentions
 * (found in the text, so a link only appears where the guide talks about that brand or town).
 */
export default function PostLinks({ post, sections }: { post: BlogPost; sections: BlogSection[] }) {
  const text = sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? []), s.tip ?? ""]).join(" ");
  const has = (name: string) => new RegExp(`\\b${name.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`).test(text);
  const appliance = post.appliance;
  const service = appliance && SERVICES.find((s) => s.slug === appliance.slug);
  const links = [
    service && { href: ROUTES.service(service.slug), label: service.repairLabel },
    ...TOWN_PAGES.filter((t) => has(t.town)).map((t) => ({
      href: ROUTES.town(t.slug),
      label: `Appliance Repair in ${t.town}`,
    })),
    ...BRAND_PROFILES.filter((b) => b.name.split(" & ").some(has))
      .slice(0, 5)
      .map((b) => ({ href: ROUTES.brand(b.slug), label: `${b.name} Repair` })),
  ].filter((l): l is { href: string; label: string } => !!l);
  if (!links.length) return null;
  return (
    <nav aria-label="Related pages" className="flex flex-col gap-3 border-t border-line pt-5 lg:pt-7">
      <h2 className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase">Related services and areas</h2>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={LINK}>
              {label}
              <ArrowRightIcon className="size-3.5 shrink-0 text-brand-hover transition-transform duration-180 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
