import type { Metadata } from "next";
import About from "@/sections/home/About";
import BrandStrip from "@/sections/shared/BrandStrip";
import Faq from "@/sections/shared/Faq";
import GivingBack from "@/sections/home/GivingBack";
import Guides from "@/sections/home/Guides";
import Hero from "@/sections/home/Hero";
import Process from "@/sections/home/Process";
import RecentJobs from "@/sections/home/RecentJobs";
import Reviews from "@/sections/shared/Reviews";
import ServiceArea from "@/sections/shared/ServiceArea";
import Services from "@/sections/home/Services";
import { FAQS } from "@/content/faq";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): full SEO metadata, canonical URL and JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Repair in Baltimore County, MD | Fix Appliance",
  description:
    "Locally owned appliance repair in Reisterstown, Owings Mills and nearby Maryland communities. Same-day appointments when available, upfront quotes and a 90-day to 1-year warranty.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <Services />
      <About />
      <GivingBack />
      <Process />
      <RecentJobs />
      <Reviews />
      <ServiceArea />
      <Guides />
      <Faq items={FAQS} />
      <RevealOnScroll />
    </>
  );
}
