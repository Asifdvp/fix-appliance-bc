"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { BOOK_HREF } from "@/constants";
import { FEEDBACK_TOPICS, RATING_LABELS } from "@/content/contact";
import { CircleCheckIcon, SendIcon, StarIcon } from "@/shared/icons";
import { cn } from "@/shared/lib/utils";
import { submitFeedback } from "./submitFeedback";

const FIELD =
  "w-full rounded-field bg-surface-subtle px-4 py-3.25 text-[15px] leading-5.5 text-ink shadow-ring transition-all duration-180 outline-none placeholder:text-ink-500 focus:bg-surface focus:shadow-focus aria-invalid:shadow-[inset_0_0_0_1.5px_var(--color-emergency)] aria-invalid:focus:shadow-[inset_0_0_0_1.5px_var(--color-emergency),0_0_0_4px_rgba(225,29,72,0.15)]";
const LABEL_TEXT = "text-[13px] font-bold text-ink-700";

type FieldName = "name" | "contact" | "message";
const REQUIRED: Record<FieldName, string> = {
  name: "Please enter your name.",
  contact: "Please add a phone number or email so we can follow up.",
  message: "Please tell us what happened.",
};

/** Feedback for existing customers: topic, star rating, contact details and message, then a thank-you state. */
export function FeedbackForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const id = (name: string) => `${uid}-${name}`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const found: Partial<Record<FieldName, string>> = {};
    (Object.keys(REQUIRED) as FieldName[]).forEach((name) => {
      if (!value(name)) found[name] = REQUIRED[name];
    });
    // Render aria-invalid / error text before focusing so the error is announced with the field.
    flushSync(() => setErrors(found));
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const result = await submitFeedback({
      topic: value("topic"),
      rating,
      name: value("name"),
      contact: value("contact"),
      date: value("date") || undefined,
      invoice: value("invoice") || undefined,
      message: value("message"),
      callback: data.get("callback") === "on",
    });
    setStatus(result.ok ? "sent" : "error");
    if (result.ok) requestAnimationFrame(() => doneRef.current?.focus());
  }

  function reset() {
    setStatus("idle");
    setRating(0);
    setErrors({});
    requestAnimationFrame(() => titleRef.current?.focus());
  }

  const fieldProps = (name: FieldName) => ({
    id: id(name),
    name,
    "aria-required": true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-error`) : undefined,
    onChange: () => errors[name] && setErrors((e) => ({ ...e, [name]: undefined })),
  });

  const errorText = (name: FieldName) =>
    errors[name] && (
      <p id={id(`${name}-error`)} className="text-[13px] font-semibold text-emergency-ink">
        {errors[name]}
      </p>
    );

  return (
    <div
      id="feedback"
      className="rounded-mobile-card bg-surface px-5 py-6 shadow-card lg:rounded-hero lg:p-10 lg:shadow-[inset_0_0_0_1px_var(--color-line),0px_18px_40px_-8px_rgba(15,23,42,0.10)]"
    >
      {status === "sent" ? (
        <div className="flex flex-col items-center gap-4 px-2 py-10 text-center lg:py-12">
          <span className="flex size-16 items-center justify-center rounded-full bg-brand-100 text-brand">
            <CircleCheckIcon className="size-8" />
          </span>
          <h2
            ref={doneRef}
            tabIndex={-1}
            className="text-2xl leading-7.5 font-extrabold tracking-[-0.4px] text-ink outline-none"
          >
            Thank You for Your Feedback
          </h2>
          <p className="max-w-100 text-[15px] leading-6 text-ink-600">
            Our service manager will review your message. If you asked us to follow up, we’ll be in touch within one
            business day.
          </p>
          <button
            type="button"
            onClick={reset}
            className="min-h-11 cursor-pointer rounded-full bg-surface-muted px-4.5 text-sm font-bold text-ink-800 transition-colors duration-180 hover:bg-line"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          aria-labelledby={id("title")}
          className="flex flex-col gap-5.5"
        >
          <div className="flex flex-col gap-1.5">
            <p className="text-[13px] font-bold tracking-[0.6px] text-brand-ink uppercase">For existing customers</p>
            <h2
              ref={titleRef}
              tabIndex={-1}
              id={id("title")}
              className="text-[22px] leading-7 font-extrabold tracking-[-0.4px] text-ink outline-none lg:text-2xl lg:leading-7.5"
            >
              Share Your Feedback
            </h2>
            <p className="text-sm leading-5.25 text-ink-600">
              Had a repair with us? Send a complaint, suggestion or compliment. Our service manager reviews every
              message.
            </p>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className={cn(LABEL_TEXT, "mb-2.5")}>What is this about?</legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {FEEDBACK_TOPICS.map((topic, i) => (
                <label key={topic.value} className="group relative cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={topic.value}
                    defaultChecked={i === 0}
                    className="peer absolute inset-0 opacity-0"
                  />
                  <span className="flex h-full flex-col gap-1 rounded-tile bg-surface px-4 py-3.5 text-ink shadow-ring transition-all duration-180 peer-checked:bg-brand-50 peer-checked:shadow-[inset_0_0_0_1.5px_var(--color-brand)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand group-hover:shadow-[inset_0_0_0_1px_var(--color-ink-300)]">
                    <span className="text-[15px] leading-5 font-extrabold">{topic.label}</span>
                    <span className="text-[13px] leading-4.5 text-ink-600">{topic.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2.5">
            <legend className={cn(LABEL_TEXT, "mb-2.5")}>How would you rate your experience?</legend>
            <div className="flex flex-wrap items-center lg:gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="relative flex size-11 cursor-pointer items-center justify-center">
                  <input
                    type="radio"
                    name="rating"
                    value={n}
                    checked={rating === n}
                    onChange={() => setRating(n)}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    className="peer absolute inset-0 cursor-pointer opacity-0"
                  />
                  <StarIcon
                    className={cn(
                      "size-7 rounded-icon stroke-[1.5] transition-transform duration-150 peer-hover:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-brand",
                      n <= rating ? "stroke-amber-ink text-star" : "stroke-ink-500 text-surface",
                    )}
                  />
                </label>
              ))}
              <span aria-live="polite" className="ml-2 text-sm font-semibold whitespace-nowrap text-ink-500 lg:ml-2.5">
                {RATING_LABELS[rating]}
              </span>
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor={id("name")} className={LABEL_TEXT}>
                Full name
              </label>
              <input
                {...fieldProps("name")}
                type="text"
                autoComplete="name"
                placeholder="Jane Smith"
                className={FIELD}
              />
              {errorText("name")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={id("contact")} className={LABEL_TEXT}>
                Phone or email
              </label>
              <input {...fieldProps("contact")} type="text" placeholder="So we can follow up" className={FIELD} />
              {errorText("contact")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={id("date")} className={LABEL_TEXT}>
                Date of service <span className="font-medium text-ink-500">(optional)</span>
              </label>
              <input id={id("date")} name="date" type="date" className={FIELD} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={id("invoice")} className={LABEL_TEXT}>
                Invoice or job number <span className="font-medium text-ink-500">(optional)</span>
              </label>
              <input id={id("invoice")} name="invoice" type="text" placeholder="e.g. FA-20418" className={FIELD} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor={id("message")} className={LABEL_TEXT}>
              Your message
            </label>
            <textarea
              {...fieldProps("message")}
              rows={5}
              placeholder="Tell us what happened, or what we could do better."
              className={cn(FIELD, "resize-y")}
            />
            {errorText("message")}
          </div>

          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-semibold text-ink-700">
            <input type="checkbox" name="callback" defaultChecked className="size-4.5 cursor-pointer accent-brand" />
            Please contact me about this
          </label>

          {status === "error" && (
            <p
              role="alert"
              className="rounded-item bg-emergency-soft px-4 py-3 text-sm font-semibold text-emergency-ink"
            >
              Something went wrong. Please try again or call us.
            </p>
          )}

          <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            <p className="text-[13px] leading-4.75 text-ink-500">
              Need a new repair instead?{" "}
              <a href={BOOK_HREF} className="font-bold">
                Book a repair
              </a>
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6.5 text-[15px] font-bold text-white shadow-cta transition-all duration-180 hover:-translate-y-px hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Send Feedback"}
              <SendIcon className="size-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
