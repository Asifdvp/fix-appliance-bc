import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import BlogGrid from "@/sections/blog/BlogGrid";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph and Blog JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Care & Repair Guides",
  description:
    "Maintenance tips, troubleshooting guides and energy-saving advice for refrigerators, washers, dryers, ovens and more from Fix Appliance’s certified technicians in Baltimore County.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Blog" }]}
        eyebrow="Expert advice & insights"
        title="Appliance Care & Repair Guides"
        lead="Maintenance tips, troubleshooting guides and energy-saving advice from our master certified technicians."
        trust={[
          "EPA 608 & 609 Certified",
          "Licensed & Insured in Maryland",
          "Factory-Trained Technicians",
          "90-Day to 1-Yr Warranty",
        ]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance technician at work"
      />
      <BlogGrid />
      <RevealOnScroll />
    </>
  );
}
