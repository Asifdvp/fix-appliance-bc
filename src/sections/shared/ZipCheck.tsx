"use client";

import { useId, useState, type FormEvent } from "react";
import { useBooking } from "@/shared/components/booking/BookingProvider";
import { ArrowRightIcon, BoltIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";

/** Validates a 5-digit ZIP, then opens the booking dialog with the ZIP pre-filled. */
export function ZipCheck() {
  const { openBooking } = useBooking();
  const inputId = useId();
  const errorId = useId();
  const [error, setError] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const zip = String(new FormData(e.currentTarget).get("zip") ?? "").trim();
    if (!/^\d{5}$/.test(zip)) {
      setError(true);
      return;
    }
    setError(false);
    openBooking({ zip });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3.5 lg:gap-4">
      <label
        htmlFor={inputId}
        className="text-xs font-extrabold tracking-[1px] text-ink-500 uppercase lg:tracking-[0.8px]"
      >
        Enter your ZIP code
      </label>
      <input
        id={inputId}
        name="zip"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={5}
        placeholder="e.g. 21136, 21117"
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={() => error && setError(false)}
        className={cn(
          "h-11.5 rounded-full bg-surface px-4 text-[15px] font-semibold text-ink shadow-ring outline-none transition-shadow placeholder:font-normal placeholder:text-ink-500 focus:shadow-focus lg:h-auto lg:py-3.25 lg:text-sm",
          error && "shadow-[inset_0_0_0_1.5px_var(--color-emergency)]",
        )}
      />
      {error && (
        <p id={errorId} role="alert" className="-mt-1.5 text-[13px] font-semibold text-emergency">
          Please enter a 5-digit ZIP code.
        </p>
      )}
      <button
        type="submit"
        className="flex h-11.5 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[15px] font-bold text-white shadow-cta transition-all duration-180 hover:-translate-y-px hover:bg-brand-hover lg:h-auto lg:gap-1.5 lg:py-3.5 lg:text-sm"
      >
        Check Availability
        <ArrowRightIcon className="size-3.75" />
      </button>
      <p className="inline-flex items-center gap-1.25 text-xs text-ink-500 lg:font-semibold">
        <BoltIcon className="size-3 text-brand" />
        We confirm coverage before scheduling
      </p>
    </form>
  );
}
