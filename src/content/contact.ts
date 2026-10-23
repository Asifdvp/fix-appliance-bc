import { CONTACT, HOURS } from "@/constants";

/** "Talk to Our Team" cards. `href` cards are links; the rest are plain facts. */
export const CONTACT_CHANNELS = [
  {
    id: "phone",
    label: "Call us",
    value: CONTACT.phone,
    note: "Fastest way to book a same-day repair",
    href: CONTACT.phoneHref,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "Message us",
    note: "Send a photo of the problem or model sticker",
    href: CONTACT.whatsappHref,
  },
  {
    id: "email",
    label: "Email",
    value: CONTACT.email,
    note: "We reply within 2 business hours",
    href: CONTACT.emailHref,
  },
  { id: "hours", label: "Hours", value: "Mon – Sun", note: HOURS.long.replace("Mon – Sun: ", "") },
  { id: "area", label: "Based in", value: CONTACT.town, note: "Serving Baltimore County" },
] as const;

export type ContactChannelId = (typeof CONTACT_CHANNELS)[number]["id"];

export const FEEDBACK_TOPICS = [
  { value: "complaint", label: "Complaint", hint: "Something went wrong" },
  { value: "suggestion", label: "Suggestion", hint: "How we can improve" },
  { value: "compliment", label: "Compliment", hint: "Something went well" },
] as const;

/** Index = star count. */
export const RATING_LABELS = ["Tap a star", "Poor", "Fair", "Good", "Very good", "Excellent"] as const;
