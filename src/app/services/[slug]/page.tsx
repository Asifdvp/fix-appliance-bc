import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES, WARRANTY } from "@/constants";
import { SERVICE_DETAILS } from "@/content/service-details";
import { SERVICES } from "@/content/services";
import ServiceGuides from "@/sections/service-detail/ServiceGuides";
import ServiceJobs from "@/sections/service-detail/ServiceJobs";
import ServiceOverview from "@/sections/service-detail/ServiceOverview";
import ServiceProblems from "@/sections/service-detail/ServiceProblems";
import Faq from "@/sections/shared/Faq";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

type Params = { slug: string };

const TRUST = ["Same-Day Appointments", "EPA 608 Certified", "Upfront Quotes", WARRANTY.title];

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SERVICES.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  const service = SERVICES.find((s) => s.slug === slug);
  const detail = SERVICE_DETAILS[slug];
  return service && detail ? { service, detail } : null;
}

// TODO(BACKLOG): canonical URL, OpenGraph and Service JSON-LD once the domain is known.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const data = getService((await params).slug);
  if (!data) return {};
  const { detail } = data;
  return {
    title: `${detail.name} Repair in Baltimore County`,
    description: `${detail.name} repair in Reisterstown, Owings Mills & Baltimore County. ${detail.problems
      .slice(0, 3)
      .map((p) => p.title.toLowerCase())
      .join(", ")} and more — same-day appointments when available, upfront quotes and a 90-day to 1-year warranty.`,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const data = getService((await params).slug);
  if (!data) notFound();
  const { service, detail } = data;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: ROUTES.home },
          { label: "Services", href: ROUTES.services },
          { label: `${detail.name} Repair` },
        ]}
        rating
        size="sm"
        title={`${detail.name} Repair in Baltimore County`}
        trust={TRUST}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Appliance repair in progress on a front-load washer"
      />
      <ServiceOverview service={service} detail={detail} />
      <ServiceProblems service={service} detail={detail} />
      <ServiceJobs slug={service.slug} name={detail.name} />
      <ServiceGuides detail={detail} />
      <Faq items={detail.faqs} title={`${detail.name} Repair FAQ`} />
      <RevealOnScroll />
    </>
  );
}
