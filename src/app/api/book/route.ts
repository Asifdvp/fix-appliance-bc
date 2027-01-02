import { BOOKING_PHOTOS } from "@/constants";
import { BOOKING_APPLIANCES, BOOKING_TIMES } from "@/content/booking";
import { deliver, fail, isBot, isRateLimited, ok, readForm, textField } from "@/shared/lib/formEndpoint";

/** The largest request worth reading: every photo at its size limit (3 × 3 MB), plus room for the text fields. */
const MAX_BODY_BYTES = BOOKING_PHOTOS.max * BOOKING_PHOTOS.maxBytes + 1024 * 1024;

const PHOTO_TYPES: readonly string[] = BOOKING_PHOTOS.types;

/** Booking requests from the booking dialog: the fields and up to 3 photos, sent to Telegram and email (spec 026). */
export async function POST(request: Request) {
  if (isRateLimited(request)) return fail("Too many requests.", 429);

  const data = await readForm(request, MAX_BODY_BYTES);
  if (data === "too-large") return fail("The request is too large.", 413);
  if (!data) return fail("Expected form data.", 400);
  if (isBot(data)) return ok();

  const appliance = textField(data, "appliance", 60);
  const name = textField(data, "name", 100);
  const phone = textField(data, "phone", 40);
  const zip = textField(data, "zip", 5);
  if (!BOOKING_APPLIANCES.includes(appliance) || !name || !isPhoneNumber(phone) || !/^\d{5}$/.test(zip)) {
    return fail("Appliance, name, phone and ZIP code are required.", 400);
  }

  const email = textField(data, "email", 120);
  const time = textField(data, "time", 60);
  const page = textField(data, "page", 200);
  const { photos, rejected } = acceptedPhotos(data.getAll("photos"));

  return deliver(
    {
      title: "New booking request",
      subject: `New booking: ${appliance}, ${zip}, ${name}`,
      replyTo: email,
      rows: [
        ["Appliance", appliance],
        ["Name", name],
        ["Phone", phone],
        ["Email", email],
        ["ZIP", zip],
        ["Address", textField(data, "address", 200)],
        ["Brand", textField(data, "brand", 60)],
        ["Preferred time", BOOKING_TIMES.includes(time) ? time : ""],
        ["Problem", textField(data, "issue", 1000)],
        ["Photos", photoSummary(photos.length, rejected)],
        ["Sent from", page.startsWith("/") ? page : ""],
      ],
    },
    photos,
  );
}

/** Ten or more digits: a US number with its area code, in any format. */
const isPhoneNumber = (value: string) => value.replace(/\D/g, "").length >= 10;

/** JPEG, PNG or WebP photos within the size limit, at most `BOOKING_PHOTOS.max`. Anything else is counted, not forwarded. */
function acceptedPhotos(entries: FormDataEntryValue[]) {
  const files = entries.filter((entry): entry is File => entry instanceof File && entry.size > 0);
  const photos = files
    .filter((file) => PHOTO_TYPES.includes(file.type) && file.size <= BOOKING_PHOTOS.maxBytes)
    .slice(0, BOOKING_PHOTOS.max);
  return { photos, rejected: files.length - photos.length };
}

function photoSummary(attached: number, rejected: number) {
  const parts: string[] = [];
  if (attached) parts.push(`${attached} attached below`);
  if (rejected) parts.push(`${rejected} not accepted (not a JPEG, PNG or WebP photo, too large or over the limit)`);
  return parts.join("; ");
}
