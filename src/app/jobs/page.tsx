import type { Metadata } from "next";
import { ROUTES } from "@/constants";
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
    "Real refrigerator, washer, dryer, dishwasher and oven repairs finished by our technicians in Reisterstown, Owings Mills, Pikesville and across Baltimore County.",
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Recent Jobs" }]}
        eyebrow="Proof of work"
        title="Recent Appliance Repair Jobs in Baltimore County"
        lead="Real jobs completed by our technicians across Reisterstown, Owings Mills, Pikesville and nearby communities."
        trust={[
          "EPA 608 & 609 Certified",
          "Licensed & Insured in Maryland",
          "Factory-Trained Technicians",
          "90-Day to 1-Yr Warranty",
        ]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance technician at work"
      />
      <JobGrid />
      <Reviews />
      <Faq items={JOB_FAQS} />
      <RevealOnScroll />
    </>
  );
}
