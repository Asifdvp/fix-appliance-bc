import { SERVICES } from "./services";

/** The booking form's choices. The server accepts only these values (spec 026). */
export const BOOKING_APPLIANCES: readonly string[] = [...SERVICES.map((s) => s.bookingLabel), "Other"];

export const BOOKING_TIMES: readonly string[] = [
  "As soon as possible",
  "Morning (before 12 PM)",
  "Afternoon (12 – 4 PM)",
  "Evening (after 4 PM)",
];
