import Image from "next/image";
import { RATING, REVIEWS_HREF } from "@/constants";
import { REVIEWS } from "@/content/reviews";
import { Section, SectionHeader, Stars, TextLink } from "@/shared/ui";
import { ReviewsCarousel } from "./ReviewsCarousel";

export default function Reviews({ tone = "surface" }: { tone?: "surface" | "subtle" }) {
  return (
    <Section
      id="reviews"
      tone={tone}
      aria-labelledby="reviews-title"
      containerClassName="flex flex-col gap-5 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="reviews-title"
        eyebrow="Customer reviews"
        title="Trusted by Your Neighbors"
        action={REVIEWS_HREF ? <TextLink href={REVIEWS_HREF}>View All Reviews</TextLink> : undefined}
      />
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-[0.8fr_repeat(3,minmax(0,1fr))]">
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-mobile-card bg-surface-subtle p-7 text-center shadow-ring lg:gap-2 lg:rounded-card lg:p-6">
          <p className="text-[34px] leading-none font-extrabold text-ink lg:text-[44px] lg:leading-12 lg:tracking-[-1.5px]">
            {RATING.value}
            <span className="sr-only"> out of 5 stars</span>
          </p>
          <Stars size="size-4.5" />
          <p className="text-sm text-ink-500 lg:text-[13px]">Based on {RATING.count} Google reviews</p>
          <p className="text-sm font-bold text-ink-800 lg:text-[13px]">{RATING.source}</p>
        </div>

        <ReviewsCarousel count={REVIEWS.length}>
          {REVIEWS.map(({ quote, author, town, avatar }) => (
            <li
              key={author}
              className="flex w-75 max-w-[calc(100vw-56px)] shrink-0 sm:w-auto sm:max-w-none snap-start flex-col gap-3.5 rounded-mobile-card bg-surface p-6 shadow-[inset_0_0_0_1px_var(--color-line),0px_10px_30px_-5px_rgba(15,23,42,0.06)] lg:rounded-card lg:shadow-card lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
            >
              <Stars />
              <blockquote className="flex-1 text-sm leading-5 text-ink-700 italic lg:text-[13px] lg:leading-4.75">
                “{quote}”
              </blockquote>
              <div className="flex items-center gap-3 border-t border-surface-muted pt-3.5 lg:gap-2.5 lg:pt-3">
                <Image
                  src={avatar}
                  alt=""
                  width={80}
                  height={80}
                  sizes="40px"
                  className="size-10 rounded-full object-cover"
                />
                <p className="flex flex-col">
                  <span className="text-sm font-bold text-ink lg:text-[13px]">{author}</span>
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
