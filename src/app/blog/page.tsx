import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import BlogGrid from "@/sections/blog/BlogGrid";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

// TODO(BACKLOG): canonical URL, OpenGraph and Blog JSON-LD once the domain is known.
export const metadata: Metadata = {
  title: "Appliance Care & Repair Guides",
  description:
    "Maintenance tips, troubleshooting guides and energy-saving advice for refrigerators, washers, dryers, ovens and more from Fix Appliance Baltimore County, a locally owned repair business.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Blog" }]}
        eyebrow="Expert advice & insights"
        title="Appliance Care & Repair Guides"
        lead="Maintenance tips, troubleshooting guides and energy-saving advice from your local appliance repair company."
        trust={["EPA 608 Certified", "Upfront Quotes", "Locally Owned", WARRANTY.title]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance repair in progress on a front-load washer"
      />
      <BlogGrid />
      <RevealOnScroll />
    </>
  );
}
