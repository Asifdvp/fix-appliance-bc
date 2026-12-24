import Image from "next/image";
import { BOOK_HREF } from "@/constants";
import { TRUST_POINTS } from "@/content/perks";
import { CheckIcon, PlayIcon } from "@/shared/icons";
import { getGoogleRating } from "@/shared/lib/google-rating";
import { Button, CheckItem, Stars, buttonClasses } from "@/shared/ui";

export default async function Hero() {
  const rating = await getGoogleRating();
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-linear-to-b from-surface-subtle/70 to-surface px-5 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-2.5 text-[13px] leading-4 font-semibold sm:items-center sm:justify-start sm:gap-2 sm:font-bold">
            <div className="flex flex-col items-start gap-0.5 sm:flex-row sm:items-center sm:gap-2">
              <Stars size="size-3 sm:size-3.25" />
              <span className="text-ink-700">{rating.value} Star Rated Local Service</span>
            </div>
            <span className="hidden size-1.25 rounded-full bg-ink-400 sm:block" aria-hidden="true" />
            <a href="#reviews" className="font-bold">
              {rating.count} Google Reviews
            </a>
          </div>

          <h1
            id="hero-title"
            className="text-[32px] leading-9.25 font-extrabold tracking-[-1px] text-ink sm:text-[38px] sm:leading-11 lg:text-[44px] lg:leading-12.5 lg:tracking-[-1.2px]"
          >
            Reliable Appliance <br className="hidden sm:block" />
            Repair in Baltimore <br className="hidden sm:block" />
            County.
          </h1>

          <div className="flex max-w-130 flex-col gap-1.5 text-base leading-6.5 lg:gap-0">
            <p className="text-ink-600">
              Locally owned appliance repair with professional, honest service in Reisterstown, Owings Mills and
              communities across Baltimore, Carroll, Harford, Howard and Anne Arundel counties.
            </p>
            <p className="font-bold text-ink">Same-day appointments when available.</p>
          </div>

          <ul className="grid max-w-130 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-8">
            {TRUST_POINTS.map((point) => (
              <CheckItem key={point}>{point}</CheckItem>
            ))}
          </ul>

          <div className="hidden flex-wrap items-center gap-4 py-2 sm:flex">
            <Button href={BOOK_HREF} size="lg">
              Book a Repair
            </Button>
            <a href="#video" className={buttonClasses({ variant: "secondary", size: "lg", className: "px-6" })}>
              <span className="flex size-6 items-center justify-center rounded-full bg-brand-100 text-brand-hover">
                <PlayIcon className="size-2.75" />
              </span>
              Watch (1 min)
            </a>
          </div>
        </div>

        <figure className="group relative h-65 overflow-hidden rounded-mobile-card shadow-[0px_20px_30px_-10px_rgba(15,23,42,0.25)] sm:h-110 sm:rounded-card sm:shadow-photo lg:h-auto lg:min-h-124.5 lg:self-stretch lg:rounded-card lg:shadow-photo lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
          <Image
            src="/images/photos/hero-technician-washer.jpg"
            alt="Front-load washing machine being repaired in a home"
            fill
            priority
            sizes="(min-width: 1280px) 616px, (min-width: 1024px) 48vw, 100vw"
            className="object-cover object-[center_30%] lg:object-center"
          />
          <div
            className="absolute inset-0 hidden bg-linear-to-t from-night/80 via-night/0 via-50% to-black/30 lg:block"
            aria-hidden="true"
          />
          <figcaption className="absolute inset-x-6 bottom-6 flex items-center gap-3.5 rounded-tile bg-white/95 p-4 shadow-callout lg:gap-4 lg:rounded-callout lg:p-4.25">
            <span className="flex h-11.5 w-8 shrink-0 items-center justify-center rounded-item bg-brand text-white lg:size-12 lg:rounded-full">
              <CheckIcon className="size-5 lg:size-5.5" strokeWidth={2.4} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-extrabold tracking-[0.6px] text-brand-hover uppercase">Peace of mind</span>
              <span className="text-sm leading-4.5 font-bold text-ink lg:leading-5">
                Keeping Baltimore County Homes Running Smoothly
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
