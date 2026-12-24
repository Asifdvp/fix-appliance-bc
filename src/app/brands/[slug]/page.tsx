import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOOK_HREF, CONTACT, PARTS, ROUTES, WARRANTY } from "@/constants";
import { BRAND_PROFILES, brandHeading, brandTitle, getBrand, getBrandJobs, getBrandPageJobs } from "@/content/brands";
import { heroPhoto, jobPhoto } from "@/content/jobs";
import BrandAppliances from "@/sections/brand/BrandAppliances";
import BrandJobs from "@/sections/brand/BrandJobs";
import BrandProblems from "@/sections/brand/BrandProblems";
import OtherBrands from "@/sections/brand/OtherBrands";
import Faq from "@/sections/shared/Faq";
import { JsonLd } from "@/shared/components/JsonLd";
import { PageHero } from "@/shared/components/PageHero";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { PhoneIcon } from "@/shared/icons";
import { pageMetadata, serviceJsonLd } from "@/shared/lib/seo";

type BrandPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BRAND_PROFILES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const brand = getBrand((await params).slug);
  if (!brand) return {};
  const cover = getBrandJobs(brand.slug)[0];
  return pageMetadata({
    title: brandTitle(brand),
    description: brand.description,
    path: ROUTES.brand(brand.slug),
    image: cover && jobPhoto(cover),
  });
}

export default async function BrandPage({ params }: BrandPageProps) {
  const brand = getBrand((await params).slug);
  if (!brand) notFound();
  // The hero photo comes only from the brand's own jobs, never from a related job on another brand.
  const photo = heroPhoto(getBrandJobs(brand.slug)[0]);
  const { jobs, related } = getBrandPageJobs(brand);
  const path = ROUTES.brand(brand.slug);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: brandTitle(brand),
          serviceType: "Appliance repair",
          description: brand.description,
          path,
          brands: brand.name.split(" & "),
        })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: ROUTES.home }, { label: "Brands", href: ROUTES.brands }, { label: brand.name }]}
        eyebrow={brand.products}
        size="base"
        title={brandHeading(brand)}
        lead={brand.lead}
        trust={[`Experienced With ${brand.name}`, PARTS.title, "Upfront Written Quote", WARRANTY.title]}
        image={photo.url}
        imageAlt={photo.alt}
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
      <BrandJobs brand={brand} jobs={jobs} related={related} />
      <Faq path={path} title={`${brand.name} Repair FAQ`} />
      <OtherBrands current={brand.slug} />
      <RevealOnScroll />
    </>
  );
}
