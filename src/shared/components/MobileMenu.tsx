"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BOOK_HREF, CONTACT, HOURS, MOBILE_NAV_LINKS, ROUTES } from "@/constants";
import { SERVICES } from "@/content/services";
import { CalendarIcon, ChevronRightIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/shared/icons";
import { lockScroll } from "@/shared/lib/scrollLock";
import { cn } from "@/shared/lib/utils";

const PANEL_ID = "mobile-menu";

/**
 * Burger button + full-screen navigation panel, below the `lg` breakpoint.
 * Behaves as a modal: page regions marked `data-menu-inert` become inert, focus moves into the panel
 * and returns to the burger on close.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const unlockScroll = lockScroll();
    const burger = burgerRef.current;
    const inertTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-menu-inert]"));
    inertTargets.forEach((el) => (el.inert = true));
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      unlockScroll();
      inertTargets.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      if (!desktop.matches) burger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={burgerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-muted text-ink lg:hidden"
      >
        {open ? <CloseIcon className="size-5.5" /> : <MenuIcon className="size-5.5" />}
      </button>

      {/* Portalled to <body> so the fixed panel is not clipped by the sticky header. */}
      {open &&
        createPortal(
          <div
            ref={panelRef}
            id={PANEL_ID}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-surface px-5 pt-32.5 pb-30 lg:hidden"
          >
            <div className="mx-auto flex max-w-180 flex-col gap-5">
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {MOBILE_NAV_LINKS.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={close}
                        aria-current={href === pathname ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-surface-muted px-1 py-4 text-lg",
                          href === pathname ? "font-extrabold text-brand" : "font-semibold text-ink",
                        )}
                      >
                        {label}
                        <ChevronRightIcon className="size-4 text-ink-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-2.5">
                <p className="text-xs font-extrabold tracking-[0.8px] text-ink-500 uppercase">Appliances we repair</p>
                <ul className="grid grid-cols-1 gap-1.5 min-[381px]:grid-cols-2">
                  {SERVICES.map(({ slug, repairLabel }) => (
                    <li key={slug}>
                      <Link
                        href={ROUTES.service(slug)}
                        onClick={close}
                        className="flex min-h-11 items-center rounded-item bg-surface-subtle px-3 text-sm font-semibold text-ink-800"
                      >
                        {repairLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={BOOK_HREF}
                  onClick={close}
                  className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-brand text-base font-bold text-white shadow-cta hover:text-white"
                >
                  <CalendarIcon className="size-5" />
                  Book a Repair
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-surface-muted text-base font-bold text-ink hover:text-ink"
                >
                  <PhoneIcon className="size-5" />
                  Call {CONTACT.phone}
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-whatsapp text-base font-bold text-white hover:text-white"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp us
                </a>
              </div>

              <p className="flex items-center justify-center gap-2 text-center text-[13px] font-semibold text-ink-600">
                <span className="size-2 shrink-0 rounded-full bg-emergency" aria-hidden="true" />
                Emergency service available · {HOURS.short}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
