import { BOOK_HREF, CONTACT, HOURS } from "@/constants";
import { PhoneIcon } from "@/shared/icons";

/** Closing call to action — phones and tablets only (hidden in the desktop export). */
export default function BookCta() {
  return (
    <section aria-labelledby="book-cta-title" className="px-4 pt-2 pb-12 sm:px-6 lg:hidden">
      <div className="flex flex-col gap-3.5 rounded-card bg-brand px-5.5 py-7 text-white shadow-[0px_20px_30px_-10px_rgba(0,102,255,0.35)] sm:p-9">
        <h2
          id="book-cta-title"
          className="text-2xl leading-7.25 font-extrabold tracking-[-0.5px] sm:text-[28px] sm:leading-8.5"
        >
          Appliance acting up? Get it fixed today.
        </h2>
        <p className="text-[15px] leading-5.5 text-brand-100">
          Same-day service across Baltimore County. {HOURS.short}.
        </p>
        <div className="flex gap-2.5 pt-1 sm:max-w-120">
          <a
            href={BOOK_HREF}
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-white px-3 text-[15px] whitespace-nowrap font-bold text-brand-hover hover:text-brand"
          >
            Book a Repair
          </a>
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phone}`}
            className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-white/16 px-3 whitespace-nowrap text-[15px] font-bold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)] hover:bg-white/24 hover:text-white"
          >
            <PhoneIcon className="size-4.5" />
            Call
          </a>
        </div>
      </div>
    </section>
  );
}
