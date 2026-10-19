import Image from "next/image";
import Link from "next/link";
import { CONTACT, HOURS, ROUTES, SITE_NAME, SITE_REGION, SOCIAL_LINKS } from "@/constants";
import { FOOTER_SERVICES } from "@/content/services";
import {
  ArrowRightIcon,
  FacebookIcon,
  GoogleIcon,
  HeartIcon,
  LinkedInIcon,
  PhoneIcon,
  XIcon,
  YouTubeIcon,
} from "@/shared/icons";

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  google: GoogleIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  x: XIcon,
} as const;

const QUICK_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "Appliances", href: ROUTES.services },
  { label: "Brands", href: ROUTES.brands },
  { label: "About Us", href: ROUTES.about },
  { label: "How It Works", href: `${ROUTES.home}#process` },
  { label: "Recent Jobs", href: ROUTES.jobs },
  { label: "Service Area", href: `${ROUTES.home}#area` },
];

const LINK = "text-[13px] text-ink-400 hover:text-brand";
const HEADING = "text-[13px] font-extrabold tracking-[0.8px] text-white uppercase";

export function SiteFooter() {
  return (
    <footer id="contact" data-menu-inert className="bg-ink px-4 pt-12 pb-6 text-ink-400 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:gap-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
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
                  {SITE_NAME.toUpperCase()}
                </span>
                <span className="text-xs font-bold tracking-[1px] text-ink-400">{SITE_REGION.toUpperCase()}</span>
              </p>
            </div>
            <p className="text-[13px] leading-4.75">
              Professional residential appliance repair services in Baltimore County, MD. Dedicated to honest pricing,
              prompt same-day service, and superior technical craftsmanship.
            </p>
            <ul className="flex gap-2" aria-label="Social media">
              {SOCIAL_LINKS.map(({ label, href, icon }) => {
                const Icon = SOCIAL_ICONS[icon];
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      className="flex size-8 items-center justify-center rounded-full bg-ink-800 text-line hover:bg-brand hover:text-white"
                    >
                      <Icon className="size-3.75" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Quick links" className="flex flex-col gap-2.5">
            <h2 className={HEADING}>Quick links</h2>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="flex flex-col gap-2.5">
            <h2 className={HEADING}>Services</h2>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_SERVICES.map(({ slug, repairLabel }) => (
                <li key={slug}>
                  <Link href={ROUTES.service(slug)} className={LINK}>
                    {repairLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2.5 lg:gap-3">
            <h2 className={HEADING}>Contact &amp; dispatch</h2>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 text-[15px] font-bold text-white hover:text-brand lg:text-sm"
            >
              {CONTACT.phone}
              <PhoneIcon className="size-3.75" />
            </a>
            <a href={CONTACT.emailHref} className={LINK}>
              {CONTACT.email}
            </a>
            <p className="text-[13px]">{CONTACT.town}</p>
            <p className="text-[13px]">{HOURS.long}</p>
            <a
              href={CONTACT.phoneHref}
              className="mt-1.5 flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-3 text-sm font-bold text-white shadow-cta transition-all duration-180 hover:-translate-y-px hover:bg-brand-hover hover:text-white lg:mt-0"
            >
              Call for Immediate Dispatch
              <ArrowRightIcon className="size-3.75" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 border-t border-ink-800 pt-5 text-[13px] text-ink-400 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:border-t-0">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={ROUTES.privacy} className="whitespace-nowrap text-ink-400 hover:text-brand">
              Privacy Policy
            </Link>
            <Link href={ROUTES.terms} className="whitespace-nowrap text-ink-400 hover:text-brand">
              Terms of Service
            </Link>
            <span className="whitespace-nowrap">
              Built with <HeartIcon className="inline size-3 align-[-1px] text-emergency" />
              <span className="sr-only">love</span> in {SITE_REGION}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
