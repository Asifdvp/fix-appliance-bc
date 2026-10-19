import type { Metadata } from "next";
import { BOOK_HREF, CONTACT, ROUTES } from "@/constants";
import { PhoneIcon } from "@/shared/icons";
import { Button, Eyebrow, buttonClasses } from "@/shared/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="bg-linear-to-b from-surface-subtle/70 to-surface px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto flex max-w-140 flex-col items-center gap-5 text-center">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="text-[32px] leading-9.25 font-extrabold tracking-[-1px] text-ink lg:text-[44px] lg:leading-12.5 lg:tracking-[-1.2px]">
          This Page Is Being Repaired
        </h1>
        <p className="text-base leading-6.5 text-ink-600">
          The page you are looking for is not available yet. Head back home, book a repair, or call us — we answer every
          day from 8AM to 8PM.
        </p>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button href={ROUTES.home} size="lg">
            Back to Home
          </Button>
          <a href={BOOK_HREF} className={buttonClasses({ variant: "secondary", size: "lg" })}>
            Book a Repair
          </a>
          <a href={CONTACT.phoneHref} className="inline-flex items-center justify-center gap-2 font-bold">
            <PhoneIcon className="size-4" />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
