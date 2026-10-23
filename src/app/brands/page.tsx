import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { BRAND_FAQS } from "@/content/faq";
import BrandGrid from "@/sections/brands/BrandGrid";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph and JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Brands We Repair in Baltimore County",
  description:
    "Sub-Zero, Thermador, Bosch, Wolf, Viking, Miele, Whirlpool, Samsung, LG, GE and more. Factory-trained technicians, genuine OEM parts and same-day repair across Baltimore County.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Brands" }]}
        eyebrow="Brands we repair"
        size="base"
        title="We Repair All Major Appliance Brands"
        lead="From built-in Sub-Zero and Thermador to everyday Whirlpool and Samsung, our factory-trained technicians carry the parts and know-how for the brands in your kitchen and laundry room."
        trust={[
          "Factory-Trained Technicians",
          "Genuine OEM Parts",
          "EPA 608 & 609 Certified",
          "90-Day to 1-Yr Warranty",
        ]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Fix Appliance technician repairing a washer"
      />
      <BrandGrid />
      <CtaBanner
        id="brand-cta-title"
        title="Don’t See Your Brand?"
        description="We work on most residential kitchen and laundry brands, including older and discontinued models. Tell us the brand and model number and we will confirm before we come out."
      />
      <Faq items={BRAND_FAQS} title="Brand Repair Questions" />
      <RevealOnScroll />
    </>
  );
}
