import Image from "next/image";
import Link from "next/link";
import { CONTACT, ROUTES } from "@/constants";
import { BRAND_PROFILES } from "@/content/brands";
import { ArrowRightIcon, PhoneIcon } from "@/shared/icons";
import { Eyebrow, buttonClasses } from "@/shared/ui";
import type { Service, ServiceDetail } from "@/types";

const FACTS = [
  { title: "Same day", note: "When available" },
  { title: "Up to 1 yr", note: "Parts & labor" },
  { title: "All brands", note: "Incl. high-end" },
];

type ServiceOverviewProps = { service: Service; detail: ServiceDetail };

/** "About the service": copy, types we service, product panel and primary actions. */
export default function ServiceOverview({ service, detail }: ServiceOverviewProps) {
  // Brand pages that cover this appliance: links that tie the service to "brand + appliance" searches. Brands without
  // a page (Whirlpool ovens, for example) are repaired too, which the line under the chips says.
  const brands = BRAND_PROFILES.filter((brand) => brand.appliances.includes(service.slug));

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-4 pt-6 pb-2 sm:px-6 sm:pb-6 lg:px-8 lg:pt-6 lg:pb-14"
    >
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-4 lg:gap-4.5">
          <div className="flex flex-col gap-2 lg:gap-4.5">
            <Eyebrow>About the service</Eyebrow>
            <h2
              id="about-title"
              className="text-[28px] leading-8.25 font-extrabold tracking-[-0.7px] text-pretty text-ink lg:text-4xl lg:leading-10 lg:tracking-[-0.9px]"
            >
              {detail.aboutTitle}
            </h2>
          </div>
          {detail.intro.map((text) => (
            <p
              key={text.slice(0, 24)}
              className="text-[15px] leading-6 text-pretty text-ink-600 lg:text-base lg:leading-6.5 lg:text-ink-700"
            >
              {text}
            </p>
          ))}
          <div className="flex flex-col gap-2.5 pt-1.5">
            <p className="text-[13px] font-extrabold tracking-[0.6px] text-ink-500 uppercase">Types we service</p>
            <ul className="flex flex-wrap gap-2">
              {detail.types.map((type) => (
                <li
                  key={type}
                  className="rounded-full bg-surface-muted px-3.5 py-2 text-sm font-semibold text-ink-700 lg:py-1.5"
                >
                  {type}
                </li>
              ))}
            </ul>
          </div>
          {brands.length > 0 && (
            <div className="flex flex-col gap-2.5 pt-1.5">
              <p id="service-brands" className="text-[13px] font-extrabold tracking-[0.6px] text-ink-500 uppercase">
                Brands we repair
              </p>
              <ul aria-labelledby="service-brands" className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      href={ROUTES.brand(brand.slug)}
                      className="inline-flex min-h-11 items-center rounded-full bg-surface-muted px-3.5 text-sm font-semibold text-ink-700 hover:text-brand-hover lg:min-h-9"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {/* The chips are only the brands with their own page; without this line the list reads as complete. */}
              <p className="text-sm text-ink-500">Plus every other major brand, except Miele.</p>
            </div>
          )}
          <div className="order-last flex gap-3 pt-2.5 max-lg:hidden">
            <Actions />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 rounded-mobile-card bg-surface-subtle px-4 pt-6 pb-4 shadow-ring sm:p-8 lg:items-stretch lg:gap-5 lg:rounded-hero">
          <div className="flex h-42.5 justify-center lg:h-65">
            <Image
              src={service.image}
              alt={service.imageAlt}
              width={320}
              height={320}
              priority
              sizes="(min-width: 1024px) 260px, 170px"
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
          <ul className="grid w-full grid-cols-3 gap-2 lg:gap-3">
            {FACTS.map(({ title, note }) => (
              <li key={title} className="flex flex-col gap-0.5 rounded-tile bg-surface px-3 py-3.5 shadow-ring lg:px-4">
                <span className="text-[15px] font-extrabold text-ink">{title}</span>
                <span className="text-[13px] text-ink-500">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2.5 lg:hidden">
          <Actions mobile />
        </div>
      </div>
    </section>
  );
}

function Actions({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <a
        href={CONTACT.phoneHref}
        className={buttonClasses({
          className: mobile ? "h-12 flex-[1.4_1_0] px-4 text-[15px] whitespace-nowrap" : "px-6 py-3.5 text-[15px]",
        })}
      >
        <PhoneIcon className="size-4" />
        {mobile ? CONTACT.phone : `Call ${CONTACT.phone}`}
      </a>
      <Link
        href={ROUTES.services}
        className={buttonClasses({
          variant: "secondary",
          className: mobile ? "h-12 flex-1 px-4 text-[15px] whitespace-nowrap" : "gap-1.5 px-5.5 py-3.5 text-[15px]",
        })}
      >
        All Services
        <ArrowRightIcon className="size-3.75" />
      </Link>
    </>
  );
}
