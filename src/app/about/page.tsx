import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { ABOUT_HERO } from "@/content/about";
import AboutStats from "@/sections/about/AboutStats";
import Certifications from "@/sections/about/Certifications";
import Programs from "@/sections/about/Programs";
import Story from "@/sections/about/Story";
import Values from "@/sections/about/Values";
import Warranty from "@/sections/about/Warranty";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";

// TODO(BACKLOG): canonical URL, OpenGraph and Organization JSON-LD once the domain is known.
export const metadata: Metadata = pageMetadata({
  // The brand is already in the title, so the usual " | Fix Appliance" suffix would repeat it.
  absoluteTitle: "About Fix Appliance Baltimore County | Reisterstown, MD",
  description:
    "Fix Appliance Baltimore County is a locally owned appliance repair company in Reisterstown, MD: honest diagnosis, upfront quotes, EPA 608 certified.",
  path: ROUTES.about,
});

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: ROUTES.home }, { label: "About Us" }]} {...ABOUT_HERO} />
      <AboutStats />
      <Story />
      <Values />
      <Certifications />
      <Warranty />
      <Programs />
      <Reviews variant="compact" />
      <Faq path={ROUTES.about} />
      <RevealOnScroll />
    </>
  );
}
