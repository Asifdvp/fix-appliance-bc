import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REVIEWS_HREF, ROUTES, WARRANTY } from "@/constants";
import { getServiceJobs, heroPhoto, jobPhoto } from "@/content/jobs";
import { SERVICE_DETAILS, SERVICE_SEO } from "@/content/service-details";
import { SERVICE_GUIDES } from "@/content/service-guides";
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
  const cover = getServiceJobs(slug).jobs[0];
  return pageMetadata({
    title: seo.title,
    description: seo.description,
    path: ROUTES.service(slug),
    image: cover && jobPhoto(cover),
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const data = getService((await params).slug);
  if (!data) notFound();
  const { service, detail } = data;

  const seo = SERVICE_SEO[service.slug];
  const photo = heroPhoto(getServiceJobs(service.slug).jobs[0]);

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
        // This page has no Reviews section, so the rating links to the reviews on Google.
        reviewsHref={REVIEWS_HREF}
        size="sm"
        title={seo?.heading ?? `${detail.name} Repair in Baltimore County`}
        lead={seo?.lead}
        trust={TRUST}
        image={photo.url}
        imageAlt={photo.alt}
      />
      <ServiceOverview service={service} detail={detail} />
      <ServiceProblems service={service} detail={detail} />
      <GuideSections sections={SERVICE_GUIDES[service.slug]} label={`${detail.name} repair details`} />
      <ServiceJobs slug={service.slug} name={detail.name} />
      <ServiceGuides slug={service.slug} name={detail.name} />
      <Faq path={ROUTES.service(service.slug)} title={`${detail.name} Repair FAQ`} />
      <RevealOnScroll />
    </>
  );
}
