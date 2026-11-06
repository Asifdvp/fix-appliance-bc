import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { ABOUT_FAQS, ABOUT_HERO } from "@/content/about";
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

// TODO(BACKLOG): canonical URL, OpenGraph and Organization JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "About Us — A Local Appliance Repair Company Built on Trust",
  description:
    "Fix Appliance Baltimore County is a locally owned appliance repair company built on honesty, respect and personal service. EPA 608 certified, with upfront quotes and honest recommendations.",
};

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
      <Faq items={ABOUT_FAQS} />
      <RevealOnScroll />
    </>
  );
}
