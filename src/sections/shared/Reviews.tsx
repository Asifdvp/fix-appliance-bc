import Image from "next/image";
import { RATING, REVIEWS_HREF } from "@/constants";
import { REVIEWS } from "@/content/reviews";
import { cn } from "@/shared/lib/utils";
import { Section, SectionHeader, Stars, TextLink } from "@/shared/ui";
import { ReviewsCarousel } from "./ReviewsCarousel";

const initials = (name: string) => name.replace(/[^A-Z]/g, "");

type ReviewsProps = {
  tone?: "surface" | "subtle";
  /** `compact` (About): summary row on phones only, three larger quote cards and initials instead of photos. */
  variant?: "full" | "compact";
};

export default function Reviews({ tone = "surface", variant = "full" }: ReviewsProps) {
  const compact = variant === "compact";
  return (
    <Section
      id="reviews"
      tone={tone}
      aria-labelledby="reviews-title"
      padding={compact ? "py-12 lg:py-18" : undefined}
      className={compact ? "lg:bg-surface-subtle" : undefined}
      containerClassName={cn("flex flex-col gap-5 lg:gap-8", compact && "lg:gap-10")}
      data-reveal
    >
      <SectionHeader
        id="reviews-title"
        eyebrow="Customer reviews"
        title="Trusted by Your Neighbors"
        action={REVIEWS_HREF ? <TextLink href={REVIEWS_HREF}>View All Reviews</TextLink> : undefined}
      />
      <div
        className={cn(
          "grid gap-5 sm:grid-cols-2 sm:gap-6",
          compact ? "lg:grid-cols-3" : "lg:grid-cols-[0.8fr_repeat(3,minmax(0,1fr))]",
        )}
      >
        {compact ? (
          <div className="flex items-center gap-4 rounded-panel bg-surface-subtle px-5 py-4.5 shadow-ring lg:hidden">
            <p className="text-[34px] font-extrabold text-ink">
              {RATING.value}
              <span className="sr-only"> out of 5 stars</span>
            </p>
            <div className="flex flex-col gap-0.5">
              <Stars size="size-4" />
              <p className="text-[13px] text-ink-500">{RATING.count} Google reviews</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5 rounded-mobile-card bg-surface-subtle p-7 text-center shadow-ring lg:gap-2 lg:rounded-card lg:p-6">
            <p className="text-[34px] leading-none font-extrabold text-ink lg:text-[44px] lg:leading-12 lg:tracking-[-1.5px]">
              {RATING.value}
              <span className="sr-only"> out of 5 stars</span>
            </p>
            <Stars size="size-4.5" />
            <p className="text-sm text-ink-500 lg:text-[13px]">Based on {RATING.count} Google reviews</p>
            <p className="text-sm font-bold text-ink-800 lg:text-[13px]">{RATING.source}</p>
          </div>
        )}

        <ReviewsCarousel count={REVIEWS.length}>
          {REVIEWS.map(({ quote, author, town, avatar }) => (
            <li
              key={author}
              className={cn(
                "flex w-75 max-w-[calc(100vw-56px)] shrink-0 sm:w-auto sm:max-w-none snap-start flex-col gap-3.5 rounded-mobile-card bg-surface p-6 shadow-[inset_0_0_0_1px_var(--color-line),0px_10px_30px_-5px_rgba(15,23,42,0.06)] lg:shadow-card lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover",
                compact ? "lg:gap-4 lg:p-7" : "lg:rounded-card",
              )}
            >
              <Stars />
              <blockquote
                className={cn(
                  "flex-1 text-sm leading-5 text-ink-700 italic",
                  compact ? "lg:text-[15px] lg:leading-5.75" : "lg:text-[13px] lg:leading-4.75",
                )}
              >
                “{quote}”
              </blockquote>
              <div
                className={cn(
                  "flex items-center gap-3 border-t border-surface-muted pt-3.5",
                  compact ? "lg:pt-4" : "lg:gap-2.5 lg:pt-3",
                )}
              >
                {compact ? (
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-hover lg:size-10.5"
                  >
                    {initials(author)}
                  </span>
                ) : (
                  <Image
                    src={avatar}
                    alt=""
                    width={80}
                    height={80}
                    sizes="40px"
                    className="size-10 rounded-full object-cover"
                  />
                )}
                <p className="flex flex-col">
                  <span className={cn("text-sm font-bold text-ink", compact ? "lg:text-[15px]" : "lg:text-[13px]")}>
                    {author}
                  </span>
                  <span className="text-[13px] text-ink-500">{town}</span>
                </p>
              </div>
            </li>
          ))}
        </ReviewsCarousel>
      </div>
    </Section>
  );
}
