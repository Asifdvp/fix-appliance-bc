import type { Metadata } from "next";
import { DIAGNOSTIC_FEE, ROUTES, SITE_NAME, WARRANTY } from "@/constants";
import { SERVICES } from "@/content/services";
import BookCta from "@/sections/services/BookCta";
import ServiceGrid from "@/sections/services/ServiceGrid";
import WhyChooseUs from "@/sections/services/WhyChooseUs";
import BrandStrip from "@/sections/shared/BrandStrip";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

// TODO(BACKLOG): canonical URL, OpenGraph and Service JSON-LD once the domain is known.
export const metadata: Metadata = pageMetadata({
  title: "Appliance Repair Services in Baltimore County",
  description: `Appliance repair services across Baltimore County for refrigerators, washers, dryers, dishwashers, stoves, ovens and more. ${WARRANTY.title}.`,
  path: ROUTES.services,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Services" }]}
        rating
        size="md"
        title="Appliance Repair Services in Baltimore County"
        // Answer-first lead (pre-deploy audit, 2026-12-27): who, where, what and the fee, in the page's first lines.
        lead={`${SITE_NAME} is a locally owned, owner-operated repair business in Reisterstown, MD, fixing ${SERVICES.length} kinds of household appliances across Baltimore County and nearby counties. Pick yours below to see real local jobs; every visit starts with a ${DIAGNOSTIC_FEE} diagnosis that is credited toward the repair.`}
        trust={["Same-Day Appointments", "EPA 608 Certified", "Upfront Quotes", WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Front-load washer being repaired in a home"
      />
      <ServiceGrid />
      <BrandStrip />
      <WhyChooseUs />
      <Reviews tone="subtle" />
      <Faq path={ROUTES.services} />
      <BookCta />
      <RevealOnScroll />
    </>
  );
}
