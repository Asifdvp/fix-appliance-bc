"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent, type PointerEvent } from "react";
import { CONTACT, FEE_POLICY, SITE_NAME, WARRANTY } from "@/constants";
import { BOOKING_APPLIANCES as APPLIANCES, BOOKING_TIMES as TIMES } from "@/content/booking";
import { Honeypot } from "@/shared/components/Honeypot";
import { ArrowRightIcon, CheckIcon, CloseIcon, PhoneIcon } from "@/shared/icons";
import { lockScroll } from "@/shared/lib/scrollLock";
import { cn } from "@/shared/lib/utils";
import { Stars } from "@/shared/ui";
import type { GoogleRating } from "@/types";
import type { BookingPrefill } from "./BookingProvider";
import { PhotoPicker } from "./PhotoPicker";
import { submitBooking } from "./submitBooking";
const PROMISES = [
  "Clear quote before any work begins",
  FEE_POLICY,
  WARRANTY.title,
  "Same-day appointments when available",
];

const FIELD =
  "w-full rounded-field bg-surface-subtle px-4 py-3.25 text-[15px] leading-5.5 text-ink shadow-ring transition-all duration-180 outline-none placeholder:text-ink-500 focus:bg-surface focus:shadow-focus";
const LABEL = "flex flex-col gap-2";
const LABEL_TEXT = "text-[13px] font-bold text-ink-700";

type BookingDialogProps = {
  open: boolean;
  rating: GoogleRating;
  prefill: BookingPrefill;
  onClose: () => void;
};

export function BookingDialog({ open, rating, prefill, onClose }: BookingDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [appliance, setAppliance] = useState(
    prefill.appliance && APPLIANCES.includes(prefill.appliance) ? prefill.appliance : APPLIANCES[0],
  );
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [photos, setPhotos] = useState<File[]>([]);
  const [preparingPhotos, setPreparingPhotos] = useState(false);
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Start on the selected appliance chip rather than the "Call now" link in the dark panel.
      dialog.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
    return open ? lockScroll() : undefined;
  }, [open]);

  // The form unmounts on success; move focus to the confirmation so it is announced and focus is not lost.
  useEffect(() => {
    if (status === "sent") sentHeadingRef.current?.focus();
  }, [status]);

  // Close only when the press *and* the release both happen on the backdrop, so dragging a text
  // selection out of a field does not dismiss a half-filled form.
  const pressedOnBackdrop = useRef(false);
  const isBackdrop = (e: PointerEvent<HTMLDialogElement> | MouseEvent<HTMLDialogElement>) =>
    e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop !== undefined;
  const onBackdropPointerDown = (e: PointerEvent<HTMLDialogElement>) => {
    pressedOnBackdrop.current = isBackdrop(e);
  };
  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (pressedOnBackdrop.current && isBackdrop(e)) onClose();
    pressedOnBackdrop.current = false;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const result = await submitBooking(new FormData(e.currentTarget), { appliance, photos });
    setStatus(result.ok ? "sent" : "error");
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={onBackdropPointerDown}
      onClick={onBackdropClick}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 backdrop:bg-night/62 backdrop:backdrop-blur-[4px]"
    >
      <div data-backdrop className="flex min-h-full items-stretch justify-center sm:items-center sm:px-6 sm:py-10">
        <div className="relative grid w-full max-w-260 overflow-hidden bg-surface shadow-modal sm:rounded-hero lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          {/* Night panel */}
          <div className="relative flex flex-col gap-4.5 overflow-hidden bg-ink px-5 py-6 sm:gap-7 sm:px-9 sm:py-10">
            <Image
              src="/images/photos/hero-technician-washer.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover object-[center_30%] opacity-28"
            />
            <div className="absolute inset-0 bg-linear-to-b from-night/55 to-night/92 to-70%" aria-hidden="true" />
            <div className="relative flex flex-col gap-3">
              <Image
                src="/images/brand/logo.png"
                alt={SITE_NAME}
                width={520}
                height={349}
                sizes="72px"
                className="h-12 w-18 object-contain object-left"
              />
              <p className="text-[13px] font-bold tracking-[0.6px] text-brand-300 uppercase">Book a repair</p>
              <p className="text-[22px] leading-7 font-extrabold tracking-[-0.7px] text-pretty text-white sm:text-[30px] sm:leading-9">
                Same-Day Appliance Repair in Baltimore County
              </p>
            </div>
            <ul className="relative hidden flex-col gap-3.5 sm:flex">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] leading-5.5 font-semibold text-white">
                  <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-brand">
                    <CheckIcon className="size-3" strokeWidth={2.8} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto hidden items-center gap-2.5 border-t border-white/16 pt-5 sm:flex">
              <span className="text-[28px] leading-8 font-extrabold text-white">{rating.value}</span>
              <span className="flex flex-col gap-0.5">
                <Stars />
                <span className="text-[13px] text-ink-300">{rating.count} Google reviews</span>
              </span>
            </div>
            <a
              href={CONTACT.phoneHref}
              className="relative flex items-center gap-3.5 rounded-panel bg-white/8 px-4.5 py-4 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] hover:bg-white/14 hover:text-white"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-brand">
                <PhoneIcon className="size-5" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-ink-300">Prefer to talk? Call now</span>
                <span className="text-lg leading-6 font-extrabold">{CONTACT.phone}</span>
              </span>
            </a>
          </div>

          {/* Form panel */}
          <div className="relative px-5 py-6 sm:px-10 sm:pt-10 sm:pb-9">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-surface-muted text-ink-700 transition-colors hover:bg-line hover:text-ink"
            >
              <CloseIcon className="size-4" />
            </button>

            {status === "sent" ? (
              <div
                role="status"
                className="flex min-h-120 flex-col items-center justify-center gap-4 px-4 py-6 text-center"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-brand-100 text-brand">
                  <CheckIcon className="size-7.5" />
                </span>
                <h2
                  ref={sentHeadingRef}
                  tabIndex={-1}
                  id={titleId}
                  className="text-2xl outline-none leading-7.5 font-extrabold tracking-[-0.4px] text-ink"
                >
                  Request Received
                </h2>
                <p className="max-w-95 text-[15px] leading-6 text-ink-600">
                  Thanks. A coordinator will call you shortly to confirm your appointment. Need it faster? Call{" "}
                  <a href={CONTACT.phoneHref} className="font-bold">
                    {CONTACT.phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-surface-muted px-4.5 py-2.5 text-sm font-bold text-ink-800 transition-colors hover:bg-line"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5.5">
                <div className="flex flex-col gap-1.5 pr-12">
                  <h2
                    id={titleId}
                    className="text-[22px] leading-7 font-extrabold tracking-[-0.5px] text-ink sm:text-[26px] sm:leading-8"
                  >
                    Request an Appointment
                  </h2>
                  <p className="text-sm leading-5.25 text-ink-600">We’ll call you back to confirm a time window.</p>
                </div>

                <fieldset className="flex flex-col gap-2.5">
                  <legend className={cn(LABEL_TEXT, "mb-2.5")}>Which appliance needs repair?</legend>
                  <div className="flex flex-wrap gap-2">
                    {APPLIANCES.map((label) => {
                      const selected = label === appliance;
                      return (
                        <button
                          key={label}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setAppliance(label)}
                          className={cn(
                            "rounded-full px-4 py-2.25 text-sm transition-all duration-180",
                            selected
                              ? "bg-brand font-bold text-white shadow-cta"
                              : "bg-surface-muted font-semibold text-ink-700 hover:bg-line",
                          )}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>Full name</span>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Smith"
                      required
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>Phone</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(443) 555-0123"
                      pattern="\D*(\d\D*){10,}"
                      title="Phone number with area code"
                      required
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>
                      Email<span className="font-medium text-ink-500"> (optional)</span>
                    </span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>ZIP code</span>
                    <input
                      name="zip"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      pattern="\d{5}"
                      title="5-digit ZIP code"
                      maxLength={5}
                      placeholder="21136"
                      required
                      className={FIELD}
                    />
                  </label>
                  <label className={cn(LABEL, "sm:col-span-2")}>
                    <span className={LABEL_TEXT}>
                      Street address<span className="font-medium text-ink-500"> (optional)</span>
                    </span>
                    <input
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      maxLength={200}
                      placeholder="123 Main St, Apt 2, Towson"
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>
                      Brand<span className="font-medium text-ink-500"> (optional)</span>
                    </span>
                    <input name="brand" type="text" placeholder="e.g. Whirlpool, Samsung" className={FIELD} />
                  </label>
                  <label className={LABEL}>
                    <span className={LABEL_TEXT}>Preferred time</span>
                    <select name="time" className={cn(FIELD, "cursor-pointer appearance-none")}>
                      {TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={LABEL}>
                  <span className={LABEL_TEXT}>
                    Describe the problem<span className="font-medium text-ink-500"> (optional)</span>
                  </span>
                  <textarea
                    name="issue"
                    rows={3}
                    maxLength={1000}
                    placeholder="What is it doing (or not doing)? Any error codes?"
                    className={cn(FIELD, "resize-y")}
                  />
                </label>

                <PhotoPicker onChange={setPhotos} onBusyChange={setPreparingPhotos} />
                <Honeypot />

                {status === "error" && (
                  <p role="alert" className="text-sm font-semibold text-emergency">
                    Something went wrong. Please call {CONTACT.phone}.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-5 pt-1">
                  <p className="text-[13px] leading-4.75 text-ink-500">No payment needed now.</p>
                  <button
                    type="submit"
                    disabled={status === "sending" || preparingPhotos}
                    className="flex shrink-0 items-center gap-2 rounded-full bg-brand px-6.5 py-3.5 text-[15px] font-bold text-white shadow-cta transition-all duration-180 hover:-translate-y-px hover:bg-brand-hover disabled:opacity-70 max-sm:w-full max-sm:justify-center"
                  >
                    {status === "sending" ? "Sending…" : preparingPhotos ? "Preparing photos…" : "Send Request"}
                    <ArrowRightIcon className="size-3.75" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
