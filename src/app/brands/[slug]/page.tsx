import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOK_HREF, CONTACT, ROUTES } from "@/constants";
import { BRAND_PROFILES, getBrand, getBrandJobs } from "@/content/brands";
import BrandAppliances from "@/sections/brand/BrandAppliances";
import BrandJobs from "@/sections/brand/BrandJobs";
import BrandProblems from "@/sections/brand/BrandProblems";
import OtherBrands from "@/sections/brand/OtherBrands";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { PhoneIcon } from "@/shared/icons";

type BrandPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_PROFILES.map(({ slug }) => ({ slug }));
}

// TODO(BACKLOG): canonical URL, OpenGraph and JSON-LD once the domain is known.
export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const brand = getBrand((await params).slug);
  if (!brand) return {};
  return {
    title: `${brand.name} Appliance Repair in Baltimore County`,
    description: `${brand.name} appliance repair in Baltimore County. Same-day service, factory-trained technicians, genuine OEM parts and an upfront written quote.`,
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const brand = getBrand((await params).slug);
  if (!brand) notFound();

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Brands", href: ROUTES.brands }, { label: brand.name }]}
        eyebrow={`${brand.name} appliance repair`}
        size="base"
        title={`${brand.name} Repair in Baltimore County`}
        lead={brand.lead}
        trust={[
          `Factory-Trained on ${brand.name}`,
          "Genuine OEM Parts",
          "Upfront Written Quote",
          "90-Day to 1-Yr Warranty",
        ]}
        image="/images/photos/hero-technician-washer.jpg"
        imageAlt="Fix Appliance technician at work"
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
      <BrandProblems brand={brand} />
      <BrandJobs brand={brand} jobs={getBrandJobs(brand.slug)} />
      <OtherBrands current={brand.slug} />
      <RevealOnScroll />
    </>
  );
}
