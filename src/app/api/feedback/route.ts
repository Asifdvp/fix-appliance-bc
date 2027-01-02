import { FEEDBACK_TOPICS, RATING_LABELS } from "@/content/contact";
import { deliver, fail, isBot, isRateLimited, ok, readForm, textField } from "@/shared/lib/formEndpoint";

/** Text fields only, so anything near this size is not a real feedback form. */
const MAX_BODY_BYTES = 64 * 1024;

/** Customer feedback from the Contact page, sent to Telegram and email (spec 026). */
export async function POST(request: Request) {
  if (isRateLimited(request)) return fail("Too many requests.", 429);

  const data = await readForm(request, MAX_BODY_BYTES);
  if (data === "too-large") return fail("The request is too large.", 413);
  if (!data) return fail("Expected form data.", 400);
  if (isBot(data)) return ok();

  const topic = FEEDBACK_TOPICS.find(({ value }) => value === textField(data, "topic"));
  const name = textField(data, "name", 100);
  const contact = textField(data, "contact", 120);
  const message = textField(data, "message", 2000);
  if (!topic || !name || !contact || !message) return fail("Topic, name, contact and message are required.", 400);

  const rating = Number(textField(data, "rating", 1));
  return deliver({
    title: `Customer feedback: ${topic.label}`,
    subject: `Customer feedback: ${topic.label}, ${name}`,
    replyTo: contact,
    rows: [
      ["Rating", rating >= 1 && rating <= 5 ? `${"★".repeat(rating)} ${RATING_LABELS[rating]}` : ""],
      ["Name", name],
      ["Phone or email", contact],
      ["Date of service", textField(data, "date", 20)],
      ["Invoice", textField(data, "invoice", 40)],
      ["Call back", data.get("callback") === "on" ? "Yes, please" : "No"],
      ["Message", message],
    ],
  });
}
