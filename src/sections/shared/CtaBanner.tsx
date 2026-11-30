import { BOOK_HREF, CONTACT } from "@/constants";
import { PhoneIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

type CtaBannerProps = { id: string; title: string; description: string; className?: string };

/**
 * Closing blue banner (Book + Call): stacked card on phones, one row with the full phone number on desktop.
 * Focus rings are white (a brand ring would vanish on the brand ground); the phone Call button sits on `brand-hover`,
 * not translucent white, to keep its text at 4.5:1 (WCAG 2.4.7, 1.4.3).
 */
export function CtaBanner({ id, title, description, className }: CtaBannerProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn("px-4 pt-2 pb-12 sm:px-6 lg:px-8 lg:pt-0 lg:pb-16", className)}
      data-reveal
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3.5 rounded-card bg-brand px-5.5 py-7 text-white shadow-[0px_20px_30px_-10px_rgba(0,102,255,0.35)] sm:p-9 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-10 lg:gap-y-6 lg:rounded-hero lg:px-11 lg:py-10 lg:shadow-none">
        <div className="flex max-w-160 flex-col gap-3.5 lg:gap-2">
          <h2
            id={id}
            className="text-2xl leading-7.25 font-extrabold tracking-[-0.5px] sm:text-[28px] sm:leading-8.5 lg:text-[32px] lg:leading-9.5 lg:tracking-[-0.8px]"
          >
            {title}
          </h2>
          <p className="text-[15px] leading-5.5 text-white lg:text-base lg:leading-6.25">{description}</p>
        </div>
        <div className="flex gap-2.5 pt-1 sm:max-w-120 lg:max-w-none lg:gap-3 lg:pt-0">
          <a
            href={BOOK_HREF}
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-white px-3 text-[15px] font-bold whitespace-nowrap text-brand-hover hover:text-brand focus-visible:outline-white lg:flex-none lg:px-6.5"
          >
            Book a Repair
          </a>
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phone}`}
            className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-brand-hover px-3 text-[15px] font-bold whitespace-nowrap text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)] hover:bg-brand-ink hover:text-white focus-visible:outline-white lg:flex-none lg:gap-2 lg:bg-ink lg:px-6 lg:shadow-none lg:hover:bg-ink-800"
          >
            <PhoneIcon className="size-4.5 lg:hidden" />
            <span className="lg:hidden">Call</span>
            <span className="hidden lg:inline">Call {CONTACT.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
