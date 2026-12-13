import type { Metadata } from "next";
import { ROUTES, WARRANTY } from "@/constants";
import BlogGrid from "@/sections/blog/BlogGrid";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";
import { GuideSections } from "@/sections/shared/GuideSections";
import { BLOG_GUIDE } from "@/content/hub-guides";

// TODO(BACKLOG): canonical URL, OpenGraph and Blog JSON-LD once the domain is known.
export const metadata: Metadata = pageMetadata({
  title: "Appliance Care & Repair Guides",
  description:
    "Maintenance tips and troubleshooting guides for refrigerators, washers, dryers and ovens from a locally owned appliance repair company in Baltimore County.",
  path: ROUTES.blog,
});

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
      <GuideSections sections={BLOG_GUIDE} label="About these guides" />
      <RevealOnScroll />
    </>
  );
}
