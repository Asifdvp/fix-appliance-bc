import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import { JOB_FAQS } from "@/content/faq";
import JobGrid from "@/sections/jobs/JobGrid";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph and JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Recent Appliance Repair Jobs in Baltimore County",
  description:
    "Real refrigerator, washer, dryer, dishwasher and oven repairs we completed for homeowners in Reisterstown, Owings Mills, Pikesville and across Baltimore County.",
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Recent Jobs" }]}
        eyebrow="Real repairs in your community"
        title="Recent Appliance Repair Jobs in Baltimore County"
        lead="Appliance repairs we completed for your neighbors in Reisterstown, Owings Mills, Pikesville and nearby communities."
        trust={["EPA 608 Certified", "Upfront Quotes", "Locally Owned", WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance repair in progress on a front-load washer"
      />
      <JobGrid />
      <Reviews />
      <Faq items={JOB_FAQS} />
      <RevealOnScroll />
    </>
  );
}
