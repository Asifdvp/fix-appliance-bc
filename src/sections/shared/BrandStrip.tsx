import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { BRAND_PROFILES, BRANDS } from "@/content/brands";
import { TextLink } from "@/shared/ui";
import type { Brand } from "@/types";

function LogoRow({ brands, hidden = false }: { brands: Brand[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10 lg:gap-16 lg:pr-16" aria-hidden={hidden || undefined}>
      {brands.map((brand) => {
        const image = (
          <Image
            src={brand.logo}
            alt={hidden ? "" : `${brand.name} appliance repair`}
            width={brand.width}
            height={brand.height}
            style={{ height: brand.displayHeight, width: "auto" }}
            className="max-w-30 object-contain opacity-85 transition-opacity duration-180 hover:opacity-100 lg:max-w-none"
          />
        );
        // Wolf shares the Sub-Zero & Wolf page.
        const profile = BRAND_PROFILES.find((p) => p.name.split(" & ").includes(brand.name));
        return (
          <li key={brand.name} className="shrink-0">
            {profile && !hidden ? (
              <Link href={ROUTES.brand(profile.slug)} className="flex min-h-11 items-center">
                {image}
              </Link>
            ) : (
              <span className="flex min-h-11 items-center">{image}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function BrandStrip() {
  return (
    <section
      id="brands"
      aria-label="Brands we repair"
      className="bg-surface-subtle pt-10 pb-9 lg:px-8 lg:py-10"
      data-reveal
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4.5 lg:flex-row lg:justify-between lg:gap-10">
        <p className="shrink-0 text-center text-[13px] leading-4 font-extrabold tracking-[1.2px] text-ink-600 uppercase lg:text-left lg:tracking-[0.8px] lg:text-ink-500">
          We repair all
          <br />
          major brands
        </p>
        <div className="w-full min-w-0 overflow-hidden mask-x-from-90% mask-x-to-100% lg:flex-1 lg:mask-x-from-92%">
          {/* Pauses on hover/focus; stops entirely for reduced-motion users (WCAG 2.2.2). */}
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none">
            <LogoRow brands={BRANDS} />
            <LogoRow brands={BRANDS} hidden />
          </div>
        </div>
        <TextLink href={ROUTES.brands} className="shrink-0">
          View All Brands
        </TextLink>
      </div>
    </section>
  );
}
