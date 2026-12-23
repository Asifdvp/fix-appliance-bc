import { FORM_ENDPOINTS } from "@/constants";
import { postForm } from "@/shared/lib/postForm";

type BookingExtras = { appliance: string; photos: readonly File[] };

/** Adds what is not a form field (the chosen appliance, the page, the resized photos) and posts the request. */
export function submitBooking(data: FormData, { appliance, photos }: BookingExtras) {
  data.set("appliance", appliance);
  data.set("page", window.location.pathname);
  for (const photo of photos) data.append("photos", photo, photo.name);
  return postForm(FORM_ENDPOINTS.booking, data);
}
