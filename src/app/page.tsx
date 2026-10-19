import type { Metadata } from "next";
import About from "@/sections/home/About";
import BrandStrip from "@/sections/home/BrandStrip";
import Faq from "@/sections/home/Faq";
import Guides from "@/sections/home/Guides";
import Hero from "@/sections/home/Hero";
import Process from "@/sections/home/Process";
import RecentJobs from "@/sections/home/RecentJobs";
import Reviews from "@/sections/home/Reviews";
import ServiceArea from "@/sections/home/ServiceArea";
import Services from "@/sections/home/Services";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): full SEO metadata, canonical URL and JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Repair in Baltimore County, MD | Fix Appliance",
  description:
    "Same-day appliance repair in Reisterstown, Owings Mills & Baltimore County. 5.0★ from 115+ Google reviews, upfront pricing, 90-day to 1-year warranty.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <Services />
      <About />
      <Process />
      <RecentJobs />
      <Reviews />
      <ServiceArea />
      <Guides />
      <Faq />
      <RevealOnScroll />
    </>
  );
}
