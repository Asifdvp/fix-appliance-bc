import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import { BRAND_FAQS } from "@/content/faq";
import BrandGrid from "@/sections/brands/BrandGrid";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { BRANDS_GUIDE } from "@/content/hub-guides";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

// TODO(BACKLOG): canonical URL, OpenGraph and JSON-LD once the domain is known.
export const metadata: Metadata = pageMetadata({
  title: "Appliance Brands We Repair in Baltimore County",
  description:
    "Samsung, LG, Whirlpool, GE, Maytag, Bosch, Sub-Zero, Viking and more. EPA 608 certified local repair with upfront quotes across Baltimore County, MD.",
  path: ROUTES.brands,
});

export default function BrandsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Brands" }]}
        eyebrow="Brands we repair"
        size="base"
        title="We Repair All Major Appliance Brands"
        lead="From built-in Sub-Zero and Thermador to everyday Whirlpool and Samsung, we have the experience and know-how for the brands in your kitchen and laundry room."
        trust={["Experienced With Major Brands", "Upfront Repair Quotes", "EPA 608 Certified", WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Front-load washer being repaired in a home"
      />
      <BrandGrid />
      <GuideSections sections={BRANDS_GUIDE} label="About the brands we repair" />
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
