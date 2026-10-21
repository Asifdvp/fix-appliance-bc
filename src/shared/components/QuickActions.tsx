import { BOOK_HREF, CONTACT } from "@/constants";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "@/shared/icons";

const BAR_LINK =
  "flex min-h-13 items-center justify-center gap-1.5 rounded-full px-2.5 text-[15px] font-bold whitespace-nowrap active:scale-[0.98] motion-reduce:active:scale-100 sm:max-w-70 sm:flex-1";

/** Fixed Call / WhatsApp / Book bar for phones and tablets (contact always one tap away). */
export function ActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      data-menu-inert
      className="fixed inset-x-0 bottom-0 z-40 flex justify-center gap-2 bg-white/97 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-bar sm:gap-3 sm:px-6 lg:hidden touch-tablet:flex"
    >
      <a
        href={CONTACT.phoneHref}
        aria-label={`Call ${CONTACT.phone}`}
        className={`${BAR_LINK} flex-[0.8_1_0] bg-surface-muted text-ink hover:text-ink`}
      >
        <PhoneIcon className="size-4.5 shrink-0" />
        <span className="max-[359px]:sr-only">Call</span>
      </a>
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${BAR_LINK} flex-[1.15_1_0] bg-whatsapp text-white hover:text-white`}
      >
        <WhatsAppIcon className="size-4.5 shrink-0" />
        WhatsApp
      </a>
      <a href={BOOK_HREF} className={`${BAR_LINK} flex-[1.45_1_0] bg-brand text-white shadow-cta hover:text-white`}>
        <CalendarIcon className="size-4.5 shrink-0" />
        Book a Repair
      </a>
    </nav>
  );
}

/** Floating WhatsApp pill for desktop pointers; label slides out on hover. */
export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="group fixed right-5 bottom-21 z-50 hidden items-center rounded-full bg-whatsapp px-3.5 py-3 text-white shadow-float transition-colors duration-200 hover:bg-whatsapp-hover hover:text-white lg:flex touch-tablet:hidden"
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap opacity-0 transition-all duration-300 ease-out-expo group-hover:ml-1 group-hover:max-w-45 group-hover:opacity-100 group-focus-visible:ml-1 group-focus-visible:max-w-45 group-focus-visible:opacity-100">
        Contact us on WhatsApp
      </span>
    </a>
  );
}
