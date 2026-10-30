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

// TODO(BACKLOG): canonical URL, OpenGraph and Service JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Repair Services in Baltimore County",
  description:
    "Refrigerator and freezer, washer, dryer, dishwasher, range, oven, cooktop, garbage disposal and built-in ice maker repair across central Maryland. Upfront quotes and a 90-day to 1-year warranty.",
};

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
        imageAlt="Appliance technician repairing a front-load washer"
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
