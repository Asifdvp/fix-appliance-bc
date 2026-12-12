import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import { pageMetadata } from "@/shared/lib/seo";
import { JOB_FAQS } from "@/content/faq";
import JobGrid from "@/sections/jobs/JobGrid";
import Faq from "@/sections/shared/Faq";
import Reviews from "@/sections/shared/Reviews";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

const TITLE = "Recent Appliance Repair Jobs in Baltimore County";
const DESCRIPTION =
  "Real refrigerator, washer, dryer, dishwasher and range repairs we completed for Baltimore County homeowners, with photos, the cause we found and the fix.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.jobs });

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
