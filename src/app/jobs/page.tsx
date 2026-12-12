import type { Metadata } from "next";
import { ROUTES, SITE_NAME, WARRANTY } from "@/constants";
import { JOB_FAQS } from "@/content/faq";
import JobGrid from "@/sections/jobs/JobGrid";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph URL/image and JSON-LD once the domain is known.
const TITLE = "Recent Appliance Repair Jobs in Baltimore County";
const DESCRIPTION =
  "Real refrigerator, washer, dryer, dishwasher and range repairs we completed for Baltimore County homeowners, with photos, the cause we found and the fix.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: SITE_NAME, locale: "en_US" },
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Recent Jobs" }]}
        eyebrow="Real repairs in your community"
        title={TITLE}
        lead="Real appliance repairs we completed for your neighbors across Baltimore County, with photos, what we found and how we fixed it."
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
