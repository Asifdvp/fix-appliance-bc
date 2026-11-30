import type { Metadata } from "next";
import { CONTACT, ROUTES, SERVICE_COUNTIES, SITE_DESCRIPTION, SITE_NAME } from "@/constants";
import { SERVICE_AREA_FAQS } from "@/content/faq";
import { SERVICE_AREA_PAGE, SERVICE_TOWNS } from "@/content/service-area";
import { SERVICES } from "@/content/services";
import AreaServices from "@/sections/service-area/AreaServices";
import TownGrid from "@/sections/service-area/TownGrid";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

const { meta, hero, cta, faqTitle } = SERVICE_AREA_PAGE;

// TODO(BACKLOG): canonical URL, OpenGraph URL/image and url/@id in the JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
};

const HOME_TOWN = SERVICE_TOWNS.find((t) => t.home) ?? SERVICE_TOWNS[0];

/** LocalBusiness with every town and county we serve. Town and ZIP only: no street address (service-area business). */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  telephone: CONTACT.phoneHref.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: HOME_TOWN.name,
    postalCode: HOME_TOWN.zips[0],
    addressRegion: "MD",
    addressCountry: "US",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
  areaServed: [
    ...SERVICE_TOWNS.map(({ name, county }) => ({
      "@type": "City",
      name: `${name}, MD`,
      containedInPlace: { "@type": "AdministrativeArea", name: `${county}, MD` },
    })),
    ...SERVICE_COUNTIES.map((county) => ({ "@type": "AdministrativeArea", name: `${county}, MD` })),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Appliance repair services",
    itemListElement: SERVICES.map(({ repairLabel }) => ({
      "@type": "Offer",
      name: repairLabel,
      itemOffered: { "@type": "Service", name: repairLabel },
    })),
  },
};

export default function ServiceAreaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // `<` is escaped so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Service Area" }]}
        eyebrow={hero.eyebrow}
        size="base"
        title={hero.title}
        lead={hero.lead}
        trust={[...hero.trust]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt={hero.imageAlt}
      />
      <TownGrid />
      <AreaServices />
      <CtaBanner id="area-cta-title" title={cta.title} description={cta.description} />
      <Faq items={SERVICE_AREA_FAQS} title={faqTitle} />
      <RevealOnScroll />
    </>
  );
}
