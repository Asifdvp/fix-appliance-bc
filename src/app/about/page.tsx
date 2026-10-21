import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { ABOUT_FAQS, ABOUT_HERO } from "@/content/about";
import AboutStats from "@/sections/about/AboutStats";
import Certifications from "@/sections/about/Certifications";
import Comparison from "@/sections/about/Comparison";
import Mission from "@/sections/about/Mission";
import Story from "@/sections/about/Story";
import Team from "@/sections/about/Team";
import Warranty from "@/sections/about/Warranty";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph and Organization JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "About Us — Master-Certified Appliance Repair Since 2011",
  description:
    "Meet Fix Appliance: locally owned, EPA 608 & 609 certified, licensed and insured technicians serving Baltimore County since 2011, with a written repair warranty.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Home", href: ROUTES.home }, { label: "About Us" }]} {...ABOUT_HERO} />
      <AboutStats />
      <Certifications />
      <Story />
      <Mission />
      <Team />
      <Comparison />
      <Warranty />
      <Reviews />
      <Faq items={ABOUT_FAQS} />
      <RevealOnScroll />
    </>
  );
}
