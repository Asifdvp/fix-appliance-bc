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
import { FAQS, HOME_FAQS } from "@/content/faq";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { DIAGNOSTIC_FEE, ROUTES } from "@/constants";
import { pageMetadata } from "@/shared/lib/seo";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Appliance Repair in Baltimore County, MD | Fix Appliance",
  description: `Fridge, washer, dryer or oven down? Local appliance repair across Baltimore County. ${DIAGNOSTIC_FEE} service call, fully credited toward your repair.`,
  path: ROUTES.home,
});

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
      <Faq items={[...HOME_FAQS, ...FAQS]} />
      <RevealOnScroll />
    </>
  );
}
