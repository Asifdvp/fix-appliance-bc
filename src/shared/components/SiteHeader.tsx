import Image from "next/image";
import Link from "next/link";
import { BOOK_HREF, CONTACT, ROUTES, SITE_NAME } from "@/constants";
import { PhoneIcon } from "@/shared/icons";
import { Button } from "@/shared/ui";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ServicesMenu } from "./ServicesMenu";
import { TopBar } from "./TopBar";

/**
 * Top bar + sticky header. Below `lg` only the header sticks (the wrapper is `display: contents`);
 * from `lg` up the top bar and header stick together, as in the desktop design.
 * The phone pill steps aside from `lg` to `xl` so the seven nav links fit; the top bar still shows the number there.
 */
export function SiteHeader() {
  return (
    <div className="contents lg:sticky lg:top-0 lg:z-50 lg:block">
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-surface-muted bg-white/95 px-4 sm:px-6 lg:static lg:border-b-0 lg:px-8 lg:shadow-header">
        <div className="mx-auto flex h-21 max-w-7xl items-center justify-between gap-3 sm:h-25 lg:gap-5 xl:gap-8">
          <Link href={ROUTES.home} aria-label={`${SITE_NAME} home`} className="shrink-0">
            <Image
              src="/images/brand/logo.png"
              alt={SITE_NAME}
              width={520}
              height={349}
              priority
              sizes="(min-width: 640px) 137px, 113px"
              className="h-19 w-28.25 object-contain sm:h-23 sm:w-34.25"
            />
          </Link>

          <nav
            aria-label="Main"
            className="mr-auto ml-1 hidden items-center gap-5 text-sm font-semibold text-ink-700 lg:flex xl:ml-4 xl:gap-7"
          >
            <ServicesMenu />
            <NavLinks />
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              aria-label={`Call ${CONTACT.phone}`}
              className="hidden min-h-11 items-center gap-2 rounded-full bg-surface-muted px-4 text-sm font-bold text-ink-800 hover:bg-line hover:text-ink-800 sm:flex lg:hidden xl:flex"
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
