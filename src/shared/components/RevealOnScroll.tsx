"use client";

import { useEffect } from "react";

const HIDDEN = { opacity: "0", transform: "translateY(24px)" };

/**
 * Fades `[data-reveal]` sections up 24px the first time they enter the viewport (design motion spec).
 * Content is visible without JS; sections already on screen at load and reduced-motion users are skipped.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top >= window.innerHeight * 0.9,
    );
    if (!targets.length) return;

    const reveal = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            reveal(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );

    for (const el of targets) {
      el.style.transition = "opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      Object.assign(el.style, HIDDEN);
      io.observe(el);
    }

    // Failsafe: never leave content hidden (e.g. anchor jumps, print).
    const failsafe = window.setTimeout(() => targets.forEach(reveal), 8000);

    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
      targets.forEach(reveal);
    };
  }, []);

  return null;
}
