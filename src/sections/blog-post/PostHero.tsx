import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { ChevronRightIcon } from "@/shared/icons";
import { initials } from "@/shared/lib/utils";
import { Badge, type BadgeTone } from "@/shared/ui";
import type { BlogPost } from "@/types";
import { JsonLd } from "@/shared/components/JsonLd";
import { breadcrumbJsonLd, isoDate } from "@/shared/lib/seo";

export const CATEGORY_TONE: Record<string, BadgeTone> = {
  Maintenance: "brand",
  Troubleshooting: "amber",
  "Homeowner Tips": "green",
};

/** Article opener: cover photo banner with badges, title (h1), excerpt and author/date/read-time row. */
export default function PostHero({ post }: { post: BlogPost }) {
  return (
    <section
      aria-labelledby="post-title"
      className="bg-surface px-4 pt-4 pb-2 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8 lg:pb-10"
    >
      <div className="relative mx-auto flex max-w-7xl overflow-hidden rounded-card bg-ink sm:min-h-100 lg:min-h-110 lg:rounded-hero">
        <Image
          src={post.cover}
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-night/75 to-night/90 sm:bg-linear-to-r sm:from-night/92 sm:via-night/80 sm:via-45% sm:to-night/30"
        />
        <div className="relative flex flex-1 flex-col gap-4 px-5 py-6 sm:justify-between sm:gap-10 sm:px-8 sm:py-7 lg:px-12 lg:pt-9 lg:pb-8">
          <JsonLd
            data={breadcrumbJsonLd([
              { label: "Home", href: ROUTES.home },
              { label: "Blog", href: ROUTES.blog },
              { label: post.title },
            ])}
          />
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink-300 sm:text-sm sm:font-semibold sm:text-white/75">
              <li>
                <Link href={ROUTES.home} className="text-ink-300 hover:text-white sm:text-white/75">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRightIcon className="size-3 text-white/60" />
                <Link href={ROUTES.blog} className="text-ink-300 hover:text-white sm:text-white/75">
                  Blog
                </Link>
              </li>
              {/* The post itself, as in the BreadcrumbList above (the category is the badge below). */}
              <li className="flex min-w-0 items-center gap-2">
                <ChevronRightIcon className="size-3 shrink-0 text-white/60" />
                {/* line-clamp, not truncate: nowrap would widen the hero column to the whole title on phones. */}
                <span aria-current="page" className="line-clamp-1 font-semibold text-white">
                  {post.title}
                </span>
              </li>
            </ol>
          </nav>

          <div className="flex max-w-190 flex-col gap-4 sm:gap-4.5">
            <div className="flex flex-wrap gap-1.5">
              <Badge tone={CATEGORY_TONE[post.category] ?? "brand"} className="px-2.5 py-1 lg:tracking-[0.4px]">
                {post.category}
              </Badge>
              {post.appliance && (
                <Badge
                  tone="ink"
                  className="bg-white/16 px-2.5 py-1 sm:bg-ink sm:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)] lg:tracking-[0.4px]"
                >
                  {post.appliance.name}
                </Badge>
              )}
            </div>
            <h1
              id="post-title"
              className="text-[28px] leading-8.5 font-extrabold tracking-[-0.8px] text-pretty text-white sm:text-[38px] sm:leading-11.5 lg:text-[46px] lg:leading-13.5 lg:tracking-[-1.2px]"
            >
              {post.title}
            </h1>
            <p className="text-[15px] leading-5.75 text-pretty text-line sm:text-[17px] sm:leading-6.75 sm:text-white/85">
              {post.excerpt}
            </p>
          </div>

          {/* Phones: avatar + author, date/read time right-aligned (mobile export) */}
          <div className="flex items-center gap-3 border-t border-white/18 pt-4 sm:hidden">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-hover"
            >
              {initials(post.author.name)}
            </span>
            <p className="flex flex-1 flex-col">
              <span className="text-sm font-bold text-white">{post.author.name}</span>
              <span className="text-xs text-ink-300">{post.author.role}</span>
            </p>
            <p className="flex flex-col items-end text-xs text-ink-300">
              <span>
                Published <time dateTime={isoDate(post.date)}>{post.date}</time>
              </span>
              <span>{post.readTime}</span>
            </p>
          </div>

          {/* Tablet & desktop meta row */}
          <div className="hidden flex-wrap items-center gap-x-8 gap-y-3.5 border-t border-white/18 pt-5.5 text-sm font-semibold text-white sm:flex">
            <p className="flex flex-col gap-0.5">
              <span className="font-extrabold">{post.author.name}</span>
              <span className="text-[13px] font-medium text-white/75">{post.author.role}</span>
            </p>
            <span aria-hidden="true" className="h-8 w-px bg-white/20" />
            <span>
              Published <time dateTime={isoDate(post.date)}>{post.date}</time>
            </span>
            <span aria-hidden="true" className="h-8 w-px bg-white/20" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
