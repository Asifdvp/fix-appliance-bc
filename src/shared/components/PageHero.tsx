import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import { CheckIcon, ChevronRightIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { JsonLd } from "@/shared/components/JsonLd";
import { getGoogleRating } from "@/shared/lib/google-rating";
import { breadcrumbJsonLd } from "@/shared/lib/seo";
import { SmartLink, Stars } from "@/shared/ui";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  crumbs: Crumb[];
  /** Small uppercase line above the title; omitted when `rating` is shown instead. */
  eyebrow?: string;
  /** Show the Google rating row in place of the eyebrow (design: Services hero). */
  rating?: boolean;
  /**
   * Where the rating row's review link goes. Defaults to the page's own Reviews section (`#reviews`);
   * pages without that section pass the Google profile URL instead.
   */
  reviewsHref?: string;
  /** Desktop banner height: sm 360px (Service Detail), base 400px (Brands), md 420px (Services), lg 440px (default). */
  size?: "sm" | "base" | "md" | "lg";
  title: string;
  lead?: string;
  trust: string[];
  image: string;
  imageAlt: string;
  /** Extra row under the trust list, e.g. phone-only Book/Call buttons (design: Brand). */
  actions?: ReactNode;
};

const MIN_HEIGHT = { sm: "lg:min-h-90", base: "" /* sm:min-h-100 */, md: "lg:min-h-105", lg: "lg:min-h-110" } as const;

/**
 * Opener of every inner page (design: PageHero): dark photo banner with breadcrumb, eyebrow, the page `h1`,
 * lead paragraph and a trust row. Phones use a vertical scrim; desktop keeps the subject visible on the right.
 */
export async function PageHero({
  crumbs,
  eyebrow,
  rating,
  reviewsHref = "#reviews",
  size = "lg",
  title,
  lead,
  trust,
  image,
  imageAlt,
  actions,
}: PageHeroProps) {
  const google = await getGoogleRating();
  return (
    <section
      aria-labelledby="page-title"
      className="bg-surface px-4 pt-4 pb-2 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8 lg:pb-10"
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-7xl overflow-hidden rounded-card bg-ink sm:min-h-100 lg:rounded-hero",
          MIN_HEIGHT[size],
        )}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          quality={50}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover object-[center_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-night/72 to-night/88 sm:bg-linear-to-r sm:from-night/92 sm:via-night/78 sm:via-42% sm:to-night/15"
        />
        <div className="relative flex flex-1 flex-col gap-4 px-5 py-6 sm:justify-between sm:gap-10 sm:px-8 sm:py-7 lg:px-12 lg:pt-9 lg:pb-8">
          <JsonLd data={breadcrumbJsonLd(crumbs)} />
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink-300 sm:text-sm sm:font-semibold sm:text-white/75">
              {crumbs.map(({ label, href }, i) => (
                <li key={label} className="flex items-center gap-2">
                  {i > 0 && <ChevronRightIcon className="size-3 text-white/60" />}
                  {href ? (
                    <Link
                      href={href}
                      // Hit area enlarged to 44px tall without moving the row.
                      className="relative text-ink-300 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] hover:text-white sm:text-white/75"
                    >
                      {label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-white">
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className={cn("flex flex-col gap-4 sm:gap-4.5", size === "md" ? "max-w-155" : "max-w-160")}>
            {rating ? (
              <>
                {/* Phones: compact eyebrow-style line (mobile export) */}
                <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase sm:hidden">
                  <span aria-hidden="true">★★★★★ </span>
                  {google.value} ·{" "}
                  <SmartLink href={reviewsHref} className="text-brand-300 hover:text-white">
                    {google.count} Google Reviews
                  </SmartLink>
                </p>
                {/* Tablet & desktop: stars + text + underlined review link */}
                <p className="hidden items-center gap-2 text-[13px] font-bold text-white sm:flex">
                  <Stars size="size-3.25" />
                  <span>{google.value} Star Rated</span>
                  <span aria-hidden="true" className="size-1.25 rounded-full bg-ink-400" />
                  <SmartLink
                    href={reviewsHref}
                    className="text-white underline underline-offset-3 hover:text-brand-200"
                  >
                    {google.count} Google Reviews
                  </SmartLink>
                </p>
              </>
            ) : (
              <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">{eyebrow}</p>
            )}
            <h1
              id="page-title"
              className="text-[30px] leading-8.75 font-extrabold tracking-[-0.9px] text-pretty text-white sm:text-[40px] sm:leading-11.5 lg:text-5xl lg:leading-13.5 lg:tracking-[-1.3px]"
            >
              {title}
            </h1>
            {lead && (
              <p className="text-[15px] leading-5.75 text-pretty text-line sm:text-[17px] sm:leading-6.75 sm:text-white/85">
                {lead}
              </p>
            )}
          </div>

          <ul className="flex flex-col gap-2.5 border-t border-white/18 pt-4 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3.5 sm:pt-5.5">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand">
                  <CheckIcon className="size-3" strokeWidth={2.8} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          {actions}
        </div>
      </div>
    </section>
  );
}
