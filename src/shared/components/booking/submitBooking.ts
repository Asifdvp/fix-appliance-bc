export type BookingRequest = {
  appliance: string;
  name: string;
  phone: string;
  email?: string;
  zip: string;
  brand?: string;
  time: string;
  issue?: string;
};

export type BookingResult = { ok: true } | { ok: false; error: string };

/**
 * Single delivery point for booking requests.
 * TODO(BACKLOG): send to the Telegram-backed `/api/book` route once the bot credentials exist.
 * Until then the request is accepted locally so the confirmation flow can be reviewed.
 */
export async function submitBooking(request: BookingRequest): Promise<BookingResult> {
  void request;
  return { ok: true };
}
