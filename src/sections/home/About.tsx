import Image from "next/image";
import { BOOK_HREF, CONTACT } from "@/constants";
import { PERKS } from "@/content/perks";
import { Button, Eyebrow, Section, TextLink } from "@/shared/ui";

export default function About() {
  return (
    <Section
      id="about"
      tone="subtle"
      aria-labelledby="about-title"
      padding="pt-10 pb-12 lg:py-14"
      containerClassName="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12"
      data-reveal
    >
      <figure
        id="video"
        className="relative h-65 scroll-mt-28 overflow-hidden rounded-mobile-card sm:h-85 lg:h-120 lg:rounded-card lg:shadow-photo lg:transition-all lg:duration-180 lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover"
      >
        <Image
          src="/images/photos/about-kitchen.jpg"
          alt="Modern kitchen with built-in appliances under warm cabinet lighting"
          fill
          sizes="(min-width: 1280px) 616px, (min-width: 1024px) 48vw, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-night/0 from-40% to-night/85 lg:from-45%"
          aria-hidden="true"
        />
        <figcaption className="absolute inset-x-5 bottom-4.5 flex flex-col gap-1 text-white lg:gap-0.5">
          <span className="text-[19px] font-extrabold lg:text-lg">Local, Owner-Operated Service</span>
          <span className="text-sm leading-4.5 text-line lg:text-[13px] lg:font-medium lg:text-white/85">
            Honest repairs for homeowners across central Maryland.
          </span>
        </figcaption>
      </figure>

      <div className="flex flex-col gap-7 lg:gap-5">
        <div className="flex flex-col gap-3 lg:gap-5">
          <Eyebrow>About us</Eyebrow>
          <h2
            id="about-title"
            className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
          >
            More Than Repairs. <br className="hidden lg:block" />A Local Company You Can Trust.
          </h2>
          <p className="text-[15px] leading-5.75 text-ink-600 lg:text-sm lg:leading-5.5">
            At Fix Appliance Baltimore County, we are a locally owned appliance repair service based in Reisterstown. We
            handle appliance repair in Reisterstown, Owings Mills, Towson and nearby Maryland communities. We take
            personal responsibility for a careful diagnosis, a clear quote before any work begins and professional
            workmanship, and we treat every customer like a neighbor.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PERKS.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="flex items-center gap-3.5 rounded-tile bg-surface px-4 py-3.5 shadow-ring lg:gap-3"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand lg:size-8 lg:bg-brand-100 lg:text-brand-hover">
                <Icon className="size-4.25" />
              </span>
              <span className="flex flex-col gap-px lg:gap-0">
                <span className="text-[15px] font-bold text-ink lg:text-sm">{title}</span>
                <span className="text-[13px] text-ink-500">{description}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5">
          <Button href={BOOK_HREF} className="min-h-11.5 text-[15px] lg:min-h-11 lg:px-6 lg:py-3 lg:text-sm">
            Book With Confidence
          </Button>
          <TextLink href={CONTACT.phoneHref} className="justify-center">
            Talk to Us Directly
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
