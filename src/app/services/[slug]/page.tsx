import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES, WARRANTY } from "@/constants";
import { SERVICE_DETAILS, SERVICE_SEO } from "@/content/service-details";
import { SERVICE_FAQS, SERVICE_GUIDES } from "@/content/service-guides";
import { SERVICES } from "@/content/services";
import ServiceGuides from "@/sections/service-detail/ServiceGuides";
import ServiceJobs from "@/sections/service-detail/ServiceJobs";
import ServiceOverview from "@/sections/service-detail/ServiceOverview";
import ServiceProblems from "@/sections/service-detail/ServiceProblems";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { PageHero } from "@/shared/components/PageHero";
import { JsonLd } from "@/shared/components/JsonLd";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata, serviceJsonLd } from "@/shared/lib/seo";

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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const slug = (await params).slug;
  const seo = SERVICE_SEO[slug];
  if (!getService(slug) || !seo) return {};
  return pageMetadata({ title: seo.title, description: seo.description, path: ROUTES.service(slug) });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const data = getService((await params).slug);
  if (!data) notFound();
  const { service, detail } = data;

  const seo = SERVICE_SEO[service.slug];

  return (
    <>
      {seo && (
        <JsonLd
          data={serviceJsonLd({
            name: seo.title,
            serviceType: seo.serviceType,
            description: seo.description,
            path: ROUTES.service(service.slug),
          })}
        />
      )}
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
      <GuideSections sections={SERVICE_GUIDES[service.slug]} label={`${detail.name} repair details`} />
      <ServiceJobs slug={service.slug} name={detail.name} />
      <ServiceGuides slug={service.slug} name={detail.name} />
      <Faq items={[...detail.faqs, ...(SERVICE_FAQS[service.slug] ?? [])]} title={`${detail.name} Repair FAQ`} />
      <RevealOnScroll />
    </>
  );
}
