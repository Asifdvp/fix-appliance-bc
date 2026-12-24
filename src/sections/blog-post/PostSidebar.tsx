import Link from "next/link";
import { CONTACT, ROUTES } from "@/constants";
import { ArrowRightIcon, PhoneIcon } from "@/shared/icons";
import type { BlogPost, BlogSection } from "@/types";
import { sectionId } from "./PostArticle";
import { TocNav } from "@/shared/components/TocNav";

type PostSidebarProps = { post: BlogPost; sections: BlogSection[] };

/** Table of contents + service CTA; sticky beside the article on desktop, stacked after it on phones. */
export default function PostSidebar({ post, sections }: PostSidebarProps) {
  const toc = sections.map((s, i) => ({ id: sectionId(i), label: s.heading }));
  const appliance = post.appliance;
  return (
    <aside aria-label="Guide navigation and help" className="flex flex-col gap-4.5 lg:sticky lg:top-42.5 lg:gap-5">
      <div className="rounded-mobile-card bg-surface p-5 shadow-card lg:rounded-card lg:p-6">
        <TocNav items={toc} />
      </div>

      <div className="flex flex-col gap-3 rounded-card bg-brand px-5.5 py-6 lg:gap-3.5 lg:px-6 lg:py-7">
        <p className="text-[22px] leading-7 font-extrabold tracking-[-0.3px] text-white">
          Need {appliance ? appliance.name.toLowerCase() : "appliance"} repair?
        </p>
        <p className="text-sm leading-5.25 text-white lg:leading-5.5">
          Same-day appointments when available. Upfront quote before any work begins.
        </p>
        <a
          href={CONTACT.phoneHref}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white lg:min-h-11 px-5 text-[15px] font-bold text-brand-hover transition-transform duration-180 hover:-translate-y-px hover:text-brand"
        >
          <PhoneIcon className="size-4" />
          {CONTACT.phone}
        </a>
        <Link
          href={appliance ? ROUTES.service(appliance.slug) : ROUTES.services}
          className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-ink lg:min-h-11 px-5 text-[15px] font-bold text-white transition-colors duration-180 hover:bg-ink-800 hover:text-white"
        >
          {appliance ? `View ${appliance.name} Service` : "View All Services"}
          <ArrowRightIcon className="size-3.75" />
        </Link>
      </div>
    </aside>
  );
}
