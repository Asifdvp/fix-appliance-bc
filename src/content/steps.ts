import type { Step } from "@/types";
import { CalendarLinesIcon, ClipboardCheckIcon, MapPinIcon, ShieldCheckIcon } from "@/shared/icons";

export const STEPS: Step[] = [
  {
    label: "Step one",
    title: "Book in 60 Sec",
    description: "Pick a time that fits your life. Immediate dispatch confirmation with no upfront payment needed.",
    tag: "24/7 Booking Portal",
    tone: "blue",
    icon: CalendarLinesIcon,
  },
  {
    label: "Step two",
    title: "Local Arrival",
    description: "Our technician calls 30 minutes ahead and arrives with genuine OEM replacement parts in truck.",
    tag: "Live ETA Updates",
    tone: "amber",
    icon: MapPinIcon,
  },
  {
    label: "Step three",
    title: "Honest Diagnosis",
    description: "Crystal-clear breakdown of the issue with fixed quote. Work starts only with your approval.",
    tag: "No Hidden Surcharges",
    tone: "green",
    icon: ClipboardCheckIcon,
  },
  {
    label: "Step four",
    title: "Warrantied Fix",
    description: "Appliance runs whisper-quiet and safe. Protected by our 1-year parts & labor warranty.",
    tag: "1-Year Peace of Mind",
    tone: "green",
    icon: ShieldCheckIcon,
  },
];
