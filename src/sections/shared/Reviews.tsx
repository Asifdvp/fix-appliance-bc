import { REVIEWS_HREF } from "@/constants";
import { REVIEWS } from "@/content/reviews";
import { getGoogleRating } from "@/shared/lib/google-rating";
import { cn, initials } from "@/shared/lib/utils";
import { Section, SectionHeader, Stars, TextLink } from "@/shared/ui";
import { ReviewsCarousel } from "./ReviewsCarousel";

type ReviewsProps = {
  tone?: "surface" | "subtle";
  /**
   * `compact` (About): summary row on phones only, three larger quote cards.
   * Both variants show the reviewer's initials: no photos, real or stock (client, 2026-11-08).
   */
  variant?: "full" | "compact";
};

export default async function Reviews({ tone = "surface", variant = "full" }: ReviewsProps) {
  const compact = variant === "compact";
  const rating = await getGoogleRating();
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
        action={REVIEWS_HREF && REVIEWS.length ? <TextLink href={REVIEWS_HREF}>View All Reviews</TextLink> : undefined}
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
              {rating.value}
              <span className="sr-only"> out of 5 stars</span>
            </p>
            <div className="flex flex-col gap-0.5">
              <Stars size="size-4" />
              <p className="text-[13px] text-ink-500">{rating.count} Google reviews</p>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "flex flex-col items-center justify-center gap-1.5 rounded-mobile-card bg-surface-subtle p-7 text-center shadow-ring lg:gap-2 lg:rounded-card lg:p-6",
              // Six quotes fill two rows of three next to a rating card that spans both.
              REVIEWS.length > 3 && "lg:row-span-2",
            )}
          >
            <p className="text-[34px] leading-none font-extrabold text-ink lg:text-[44px] lg:leading-12 lg:tracking-[-1.5px]">
              {rating.value}
              <span className="sr-only"> out of 5 stars</span>
            </p>
            <Stars size="size-4.5" />
            <p className="text-sm text-ink-500 lg:text-[13px]">Based on {rating.count} Google reviews</p>
            <p className="text-sm font-bold text-ink-800 lg:text-[13px]">{rating.source}</p>
          </div>
        )}

        {!REVIEWS.length && (
          // No quotes until the owner picks real Google reviews: point to the profile instead of inventing any.
          <div
            className={cn(
              "flex flex-col justify-center gap-4 rounded-mobile-card bg-surface p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:col-span-1 lg:rounded-card lg:p-8",
              compact ? "lg:col-span-2" : "lg:col-span-3",
            )}
          >
            <p className="text-lg leading-6.5 font-extrabold text-ink lg:text-xl lg:leading-7">
              {rating.count} customers have reviewed us on Google, with an average of {rating.value} stars.
            </p>
            <p className="text-sm leading-5.5 text-ink-500 lg:text-[15px]">
              Read what homeowners across Baltimore County say about their repairs, in their own words.
            </p>
            {REVIEWS_HREF && (
              <a
                href={REVIEWS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-fit items-center rounded-full bg-brand px-5 text-[15px] font-bold text-white shadow-cta hover:bg-brand-hover hover:text-white"
              >
                Read Our Google Reviews
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
        {REVIEWS.length > 0 && (
          <ReviewsCarousel count={REVIEWS.length}>
            {REVIEWS.map(({ quote, author, source }) => (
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
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-hover",
                      compact && "lg:size-10.5",
                    )}
                  >
                    {initials(author)}
                  </span>
                  <p className="flex flex-col">
                    <span className={cn("text-sm font-bold text-ink", compact ? "lg:text-[15px]" : "lg:text-[13px]")}>
                      {author}
                    </span>
                    <span className="text-[13px] text-ink-500">{source}</span>
                  </p>
                </div>
              </li>
            ))}
          </ReviewsCarousel>
        )}
      </div>
    </Section>
  );
}
