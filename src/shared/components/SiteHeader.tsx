import Image from "next/image";
import Link from "next/link";
import { BOOK_HREF, CONTACT, NAV_LINKS, ROUTES, SITE_NAME } from "@/constants";
import { PhoneIcon } from "@/shared/icons";
import { Button } from "@/shared/ui";
import { MobileMenu } from "./MobileMenu";
import { ServicesMenu } from "./ServicesMenu";
import { TopBar } from "./TopBar";

/**
 * Top bar + sticky header. Below `lg` only the header sticks (the wrapper is `display: contents`);
 * from `lg` up the top bar and header stick together, as in the desktop design.
 */
export function SiteHeader() {
  return (
    <div className="contents lg:sticky lg:top-0 lg:z-50 lg:block">
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-surface-muted bg-white/95 px-4 sm:px-6 lg:static lg:border-b-0 lg:px-8 lg:shadow-header">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 sm:h-20 lg:gap-5 xl:gap-8">
          <Link href={ROUTES.home} aria-label={`${SITE_NAME} home`} className="shrink-0">
            <Image
              src="/images/brand/logo.png"
              alt={SITE_NAME}
              width={520}
              height={349}
              priority
              sizes="84px"
              className="h-11 w-16.5 object-contain sm:h-14 sm:w-21"
            />
          </Link>

          <nav
            aria-label="Main"
            className="mr-auto ml-1 hidden items-center gap-5 text-sm font-semibold text-ink-700 lg:flex xl:ml-4 xl:gap-7"
          >
            <ServicesMenu />
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="border-b-2 border-transparent py-1.5 text-ink-700 hover:border-brand hover:text-brand"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              aria-label={`Call ${CONTACT.phone}`}
              className="hidden min-h-11 items-center gap-2 rounded-full bg-surface-muted px-4 text-sm font-bold text-ink-800 hover:bg-line hover:text-ink-800 sm:flex"
            >
              {CONTACT.phone}
              <PhoneIcon className="size-3.75" />
            </a>
            <Button href={BOOK_HREF} className="hidden lg:inline-flex">
              Book a Repair
            </Button>
            <MobileMenu />
          </div>
        </div>
      </header>
    </div>
  );
}
