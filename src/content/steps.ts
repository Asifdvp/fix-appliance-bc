import type { Step } from "@/types";
import { CalendarLinesIcon, ClipboardCheckIcon, MapPinIcon, ShieldCheckIcon } from "@/shared/icons";

// Client wording (2026-10-30). Icons and layout stay; no promises we cannot support (ETA, first-visit fix, 1-year).
export const STEPS: Step[] = [
  {
    label: "Step one",
    title: "Request an Appointment",
    description: "Choose your appliance and submit an appointment request online, or call us directly.",
    tag: "Online Requests 24/7",
    tone: "blue",
    icon: CalendarLinesIcon,
  },
  {
    label: "Step two",
    title: "Professional Diagnosis",
    description: "We inspect your appliance, identify the problem, and explain our findings.",
    tag: "Clear Explanation",
    tone: "amber",
    icon: MapPinIcon,
  },
  {
    label: "Step three",
    title: "Upfront Repair Quote",
    description: "Receive a clear repair quote before any work begins. You decide whether to proceed.",
    tag: "No Work Without Approval",
    tone: "green",
    icon: ClipboardCheckIcon,
  },
  {
    label: "Step four",
    title: "Quality Repair & Warranty",
    description:
      "We complete the approved repair using suitable replacement parts and provide applicable warranty coverage.",
    tag: "90-Day to 1-Year Warranty",
    tone: "green",
    icon: ShieldCheckIcon,
  },
];
