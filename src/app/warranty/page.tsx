import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { WARRANTY_PAGE } from "@/content/warranty";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: WARRANTY_PAGE.title,
  description: WARRANTY_PAGE.description,
  path: ROUTES.warranty,
});

export default function WarrantyPage() {
  const { hero } = WARRANTY_PAGE;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Warranty" }]}
        eyebrow={hero.eyebrow}
        size="sm"
        title={WARRANTY_PAGE.title}
        lead={hero.lead}
        trust={hero.trust}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance repair in progress on a front-load washer"
      />
      <GuideSections sections={WARRANTY_PAGE.sections} label="Warranty and service terms" />
      <CtaBanner
        id="warranty-cta-title"
        title="Need a Repair You Can Count On?"
        description="Every repair is quoted before any work and backed by our warranty."
      />
      <Faq path={ROUTES.warranty} title="Warranty Questions" />
      <RevealOnScroll />
    </>
  );
}
