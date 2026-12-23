import type { Metadata } from "next";
import { ROUTES } from "@/constants";
import { getBlogPost } from "@/content/blog";
import { heroPhoto } from "@/content/jobs";
import { REPAIR_COST_PAGE } from "@/content/repair-cost";
import { RelatedPosts } from "@/sections/shared/RelatedPosts";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { ServiceLinks } from "@/sections/shared/ServiceLinks";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata } from "@/shared/lib/seo";
import type { BlogPost } from "@/types";

export const metadata: Metadata = pageMetadata({
  title: REPAIR_COST_PAGE.title,
  description: REPAIR_COST_PAGE.description,
  path: ROUTES.cost,
});

/** Guides that help with the repair-or-replace decision. */
const GUIDES = ["repair-or-replace", "refrigerator-not-cooling", "washer-not-draining"]
  .map((slug) => getBlogPost(slug))
  .filter((post): post is BlogPost => post !== undefined);

export default function RepairCostPage() {
  const { hero } = REPAIR_COST_PAGE;
  const photo = heroPhoto();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Repair Cost" }]}
        eyebrow={hero.eyebrow}
        size="sm"
        title={REPAIR_COST_PAGE.title}
        lead={hero.lead}
        trust={hero.trust}
        image={photo.url}
        imageAlt={photo.alt}
      />
      <GuideSections sections={REPAIR_COST_PAGE.sections} label="How appliance repair pricing works" />
      <ServiceLinks
        id="cost-services-title"
        eyebrow="By appliance"
        title="What Affects the Cost for Each Appliance"
        description="Each appliance page covers its common problems, what usually fails and how we fix it."
      />
      <RelatedPosts posts={GUIDES} />
      <CtaBanner
        id="cost-cta-title"
        title="Get a Clear Quote Before Any Work"
        description="Book a diagnosis online or call us, and we come to your home across Baltimore County."
      />
      <Faq path={ROUTES.cost} title="Repair Cost Questions" />
      <RevealOnScroll />
    </>
  );
}
