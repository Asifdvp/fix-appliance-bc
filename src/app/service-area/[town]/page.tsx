import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PARTS, ROUTES, WARRANTY } from "@/constants";
import { getServiceTown, getTownJobs, getTownPage, TOWN_PAGES, townFaqs } from "@/content/town-pages";
import { CtaBanner } from "@/sections/shared/CtaBanner";
import Faq from "@/sections/shared/Faq";
import { GuideSections } from "@/sections/shared/GuideSections";
import { ServiceLinks } from "@/sections/shared/ServiceLinks";
import TownJobs from "@/sections/town/TownJobs";
import TownLinks from "@/sections/town/TownLinks";
import { JsonLd } from "@/shared/components/JsonLd";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { pageMetadata, serviceJsonLd } from "@/shared/lib/seo";

type Params = { town: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return TOWN_PAGES.map(({ slug }) => ({ town: slug }));
}

const titleFor = (town: string) => `Appliance Repair in ${town}, MD`;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = getTownPage((await params).town);
  if (!page) return {};
  const cover = getTownJobs(page.town)[0];
  return pageMetadata({
    title: titleFor(page.town),
    description: page.description,
    path: ROUTES.town(page.slug),
    image: cover ? { url: cover.cover, alt: `${cover.title} in ${page.town}` } : undefined,
  });
}

export default async function TownPage({ params }: { params: Promise<Params> }) {
  const page = getTownPage((await params).town);
  if (!page) notFound();
  const town = getServiceTown(page.town);
  const jobs = getTownJobs(page.town);
  const cover = jobs[0];

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: titleFor(page.town),
          serviceType: "Appliance repair",
          description: page.description,
          path: ROUTES.town(page.slug),
          areaServed: page.town,
        })}
      />
      <PageHero
        crumbs={[
          { label: "Home", href: ROUTES.home },
          { label: "Service Area", href: ROUTES.area },
          { label: page.town },
        ]}
        eyebrow={`${town.county}, MD`}
        size="sm"
        title={titleFor(page.town)}
        lead={page.lead}
        trust={["Open 7 Days a Week", "Upfront Repair Quotes", PARTS.title, WARRANTY.title]}
        image={cover?.cover ?? "/images/photos/hero-technician-washer.jpg"}
        imageAlt={cover ? `${cover.title} in ${page.town}` : "Appliance repair in progress"}
      />
      <TownJobs town={page.town} jobs={jobs} />
      <GuideSections sections={page.sections} label={`Appliance repair in ${page.town}`} />
      <ServiceLinks
        id="town-services-title"
        eyebrow={`Services in ${page.town}`}
        title={`What We Repair in ${page.town}`}
        description="Every appliance we repair, in every brand we service. Each page covers the common problems and how we fix them."
      />
      <TownLinks current={page.slug} />
      <CtaBanner
        id="town-cta-title"
        title={`Need an Appliance Repair in ${page.town}?`}
        description="Same-day appointments when our schedule allows. A clear quote before any work begins."
      />
      <Faq items={townFaqs(town)} title={`Appliance Repair in ${page.town}: Questions`} />
      <RevealOnScroll />
    </>
  );
}
