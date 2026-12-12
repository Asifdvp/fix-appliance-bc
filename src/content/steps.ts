import type { Step } from "@/types";
import { CalendarLinesIcon, ClipboardCheckIcon, MapPinIcon, ShieldCheckIcon } from "@/shared/icons";
import { WARRANTY } from "@/constants";

// Client wording (2026-10-30); warranty and OEM parts updated by the owner (2026-12-12). No ETA or first-visit promises.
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
    description: `We complete the approved repair with genuine OEM parts and back it with our warranty: ${WARRANTY.short}.`,
    tag: WARRANTY.title,
    tone: "green",
    icon: ShieldCheckIcon,
  },
];
