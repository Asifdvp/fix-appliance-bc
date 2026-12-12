import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import { FAQS } from "@/content/faq";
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
  description: `Refrigerator, washer, dryer, dishwasher, range, oven, cooktop, disposal and ice maker repair across Baltimore County. ${WARRANTY.title}.`,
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
        trust={["Same-Day Appointments", "EPA 608 Certified", "Upfront Quotes", WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Front-load washer being repaired in a home"
      />
      <ServiceGrid />
      <BrandStrip />
      <WhyChooseUs />
      <Reviews tone="subtle" />
      <Faq items={FAQS} />
      <BookCta />
      <RevealOnScroll />
    </>
  );
}
