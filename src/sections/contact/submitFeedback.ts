export type FeedbackRequest = {
  topic: string;
  rating: number;
  name: string;
  contact: string;
  date?: string;
  invoice?: string;
  message: string;
  callback: boolean;
};

export type FeedbackResult = { ok: true } | { ok: false; error: string };

/**
 * Single delivery point for customer feedback.
 * TODO(BACKLOG): send to the same backend as bookings (Telegram / email) once credentials exist.
 */
export async function submitFeedback(request: FeedbackRequest): Promise<FeedbackResult> {
  void request;
  return { ok: true };
}
