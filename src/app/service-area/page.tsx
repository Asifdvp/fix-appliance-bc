import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { SERVICE_AREA_FAQS } from "@/content/faq";
import { SERVICE_AREA_PAGE } from "@/content/service-area";
import CoverageList from "@/sections/service-area/CoverageList";
import TownGrid from "@/sections/service-area/TownGrid";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { AREA_GUIDE } from "@/content/hub-guides";
import { ServiceLinks } from "@/sections/shared/ServiceLinks";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

const { meta, hero, cta, faqTitle, services } = SERVICE_AREA_PAGE;

export const metadata: Metadata = pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.area });

// The LocalBusiness JSON-LD (towns, counties, services) is rendered once for the whole site in the root layout.

export default function ServiceAreaPage() {
  return (
    <>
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
      <CoverageList />
      <GuideSections sections={AREA_GUIDE} label="How we cover the area" />
      <ServiceLinks id="area-services-title" {...services} />
      <CtaBanner id="area-cta-title" title={cta.title} description={cta.description} />
      <Faq items={SERVICE_AREA_FAQS} title={faqTitle} />
      <RevealOnScroll />
    </>
  );
}
