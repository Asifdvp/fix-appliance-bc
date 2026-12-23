import Image from "next/image";
import Link from "next/link";
import { CONTACT, HOURS, ROUTES, SITE_NAME, WARRANTY, WORDMARK } from "@/constants";
import { SERVICES } from "@/content/services";
import { SmartLink } from "@/shared/ui";

// Design: Home — desktop (updated), 2026-11-05 — no social row, all nine services, plain call button.
const QUICK_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "Appliances", href: ROUTES.services },
  { label: "Brands", href: ROUTES.brands },
  { label: "About Us", href: ROUTES.about },
  { label: "Recent Jobs", href: ROUTES.jobs },
  { label: "Service Area", href: ROUTES.area },
  { label: "Repair Pricing", href: ROUTES.cost },
];

const LINK = "text-[13px] text-ink-400 hover:text-brand";
/** 13px rows 10px apart (26px pitch, as in the design). */
const LIST = "flex flex-col gap-2.5 text-[13px] leading-4";
const HEADING = "text-[13px] font-extrabold tracking-[0.8px] text-white uppercase";

export function SiteFooter() {
  return (
    <footer id="contact" data-menu-inert className="bg-ink px-4 pt-12 pb-6 text-ink-400 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.png"
                alt=""
                width={520}
                height={349}
                sizes="72px"
                className="h-12 w-18 object-contain"
              />
              <p className="flex flex-col">
                <span className="text-lg font-extrabold tracking-[-0.4px] whitespace-nowrap text-white">
                  {WORDMARK.name.toUpperCase()}
                </span>
                <span className="text-xs font-bold tracking-[1px] text-ink-400">{WORDMARK.region.toUpperCase()}</span>
              </p>
            </div>
            <p className="text-[13px] leading-4.75">
              Locally owned residential appliance repair serving Reisterstown, Owings Mills and nearby Maryland
              communities. Honest diagnosis, clear quotes and professional workmanship.
            </p>
          </div>

          <nav aria-label="Quick links" className="flex flex-col gap-2.5">
            <h2 className={HEADING}>Quick links</h2>
            <ul className={LIST}>
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <SmartLink href={href} className={LINK}>
                    {label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="flex flex-col gap-2.5">
            <h2 className={HEADING}>Services</h2>
            <ul className={LIST}>
              {SERVICES.map(({ slug, repairLabel }) => (
                <li key={slug}>
                  <Link href={ROUTES.service(slug)} className={LINK}>
                    {repairLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2.5 text-[13px] leading-4 lg:gap-3">
            <h2 className={HEADING}>Contact</h2>
            <a href={CONTACT.phoneHref} className="text-[15px] font-bold text-white hover:text-brand lg:text-sm">
              {CONTACT.phone}
            </a>
            <address className="text-[13px] not-italic">{CONTACT.address}</address>
            <p className="text-[13px]">{HOURS.long}</p>
            <Link href={ROUTES.warranty} className={LINK}>
              {WARRANTY.title}
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="mt-1.5 flex min-h-11 items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-bold text-white shadow-cta transition-all duration-180 hover:-translate-y-px hover:bg-brand-hover hover:text-white lg:mt-0"
            >
              Call to Schedule a Repair
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-ink-800 pt-5 text-[13px] text-ink-400 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-1.5">
            <Link href={ROUTES.privacy} className="whitespace-nowrap text-ink-400 hover:text-brand">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="hidden lg:inline">
              ·
            </span>
            <Link href={ROUTES.terms} className="whitespace-nowrap text-ink-400 hover:text-brand">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
