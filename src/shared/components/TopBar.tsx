import { AREA_SHORT, CONTACT, HOURS } from "@/constants";
import { PhoneIcon } from "@/shared/icons";

export function TopBar() {
  return (
    <div data-menu-inert className="border-b border-line bg-surface px-4 text-[13px] leading-4 sm:px-6 lg:px-8 lg:py-2">
      <div className="mx-auto flex h-7.5 max-w-7xl items-center justify-between gap-6 lg:h-auto">
        <div className="hidden items-center gap-2 font-medium text-ink-600 lg:flex">
          <span className="size-2 rounded-full bg-success-bright" aria-hidden="true" />
          <span>{AREA_SHORT}</span>
        </div>
        <div className="flex w-full items-center justify-between gap-3 sm:justify-center sm:gap-6 lg:w-auto">
          <p className="flex items-center gap-1.5 font-semibold whitespace-nowrap text-emergency">
            <span
              className="size-1.75 rounded-full bg-emergency motion-safe:animate-pulse-dot lg:size-2"
              aria-hidden="true"
            />
            <span>
              Same-Day Appointments<span className="hidden sm:inline"> Available</span>
            </span>
          </p>
          <p className="flex items-center gap-1 font-medium whitespace-nowrap text-ink-600">
            <span className="hidden sm:inline">Call:</span>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 leading-none font-bold text-ink hover:text-brand"
            >
              {CONTACT.phone}
              <PhoneIcon className="hidden size-3.5 sm:block" />
            </a>
          </p>
          <p className="hidden font-medium text-ink-500 xl:block">{HOURS.short}</p>
        </div>
      </div>
    </div>
  );
}
