import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOK_HREF, CONTACT, PARTS, ROUTES, WARRANTY } from "@/constants";
import { BRAND_PROFILES, getBrand, getBrandJobs } from "@/content/brands";
import BrandAbout from "@/sections/brand/BrandAbout";
import BrandAppliances from "@/sections/brand/BrandAppliances";
import BrandJobs from "@/sections/brand/BrandJobs";
import BrandProblems from "@/sections/brand/BrandProblems";
import OtherBrands from "@/sections/brand/OtherBrands";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { PhoneIcon } from "@/shared/icons";
import { pageMetadata } from "@/shared/lib/seo";

type BrandPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_PROFILES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const brand = getBrand((await params).slug);
  if (!brand) return {};
  return pageMetadata({
    title: brand.seoTitle ?? `${brand.name} Appliance Repair in Baltimore County`,
    description: brand.description,
    path: ROUTES.brand(brand.slug),
  });
}

export default async function BrandPage({ params }: BrandPageProps) {
  const brand = getBrand((await params).slug);
  if (!brand) notFound();
  const jobs = getBrandJobs(brand.slug);
  // A real job photo of this brand when there is one; the stock hero otherwise.
  const cover = jobs[0];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Brands", href: ROUTES.brands }, { label: brand.name }]}
        eyebrow={`${brand.name} appliance repair`}
        size="base"
        title={`${brand.name} Repair in Baltimore County`}
        lead={brand.lead}
        trust={[`Experienced With ${brand.name}`, PARTS.title, "Upfront Written Quote", WARRANTY.title]}
        image={cover?.cover ?? "/images/photos/hero-technician-washer.jpg"}
        imageAlt={cover ? `${cover.title} in ${cover.town}` : "Appliance repair in progress on a front-load washer"}
        actions={
          <div className="flex gap-2.5 sm:hidden">
            <a
              href={BOOK_HREF}
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-brand px-3 text-[15px] font-bold text-white shadow-cta hover:bg-brand-hover hover:text-white"
            >
              Book a Repair
            </a>
            <a
              href={CONTACT.phoneHref}
              aria-label={`Call ${CONTACT.phone}`}
              className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-white/14 px-3 text-[15px] font-bold text-white hover:bg-white/20 hover:text-white"
            >
              <PhoneIcon className="size-4.5" />
              Call
            </a>
          </div>
        }
      />
      <BrandAppliances brand={brand} />
      <BrandAbout brand={brand} />
      <BrandProblems brand={brand} />
      <BrandJobs brand={brand} jobs={jobs} />
      <OtherBrands current={brand.slug} />
      <RevealOnScroll />
    </>
  );
}
