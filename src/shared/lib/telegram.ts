/**
 * Sends form submissions to the owner's Telegram chat (spec 026). Server only: the bot token comes from the
 * environment (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID) and never reaches the browser.
 */

const API = "https://api.telegram.org";
const TIMEOUT_MS = 15_000;

function credentials() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  return token && chatId ? { token, chatId } : null;
}

export const isTelegramConfigured = () => credentials() !== null;

/** Telegram's HTML mode needs only these three characters escaped. */
const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A bold title, then one "Label: value" line per filled row. Values are escaped; labels are our own text. */
export function telegramMessage(title: string, rows: ReadonlyArray<readonly [label: string, value: string]>) {
  const lines = rows.filter(([, value]) => value).map(([label, value]) => `<b>${label}:</b> ${escapeHtml(value)}`);
  return [`<b>${title}</b>`, ...lines].join("\n");
}

async function callBot<T>(method: string, body: FormData | Record<string, unknown>): Promise<T> {
  const bot = credentials();
  if (!bot) throw new Error("Telegram is not configured");

  const isForm = body instanceof FormData;
  if (isForm) body.set("chat_id", bot.chatId);
  const response = await fetch(`${API}/bot${bot.token}/${method}`, {
    method: "POST",
    headers: isForm ? undefined : { "Content-Type": "application/json" },
    body: isForm ? body : JSON.stringify({ chat_id: bot.chatId, ...body }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // A firewall or proxy in between answers with its own HTML page instead of Telegram's JSON.
  const answer = (await response.json().catch(() => null)) as { ok: boolean; result: T; description?: string } | null;
  if (!answer) {
    throw new Error(
      `Telegram ${method} failed: HTTP ${response.status} was not an answer from Telegram (blocked by a firewall or proxy?)`,
    );
  }
  // The description is Telegram's own error text; the URL with the token is never part of the error.
  if (!answer.ok) throw new Error(`Telegram ${method} failed: ${answer.description ?? response.status}`);
  return answer.result;
}

/** Posts an HTML message and returns its id, so photos can follow as a reply to it. */
export async function sendMessage(html: string): Promise<number> {
  const message = await callBot<{ message_id: number }>("sendMessage", {
    text: html,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
  });
  return message.message_id;
}

/** Posts photos as a reply: one with sendPhoto, two to ten as one album with sendMediaGroup. */
export async function sendPhotos(photos: readonly File[], replyTo: number): Promise<void> {
  if (photos.length === 0) return;
  const form = new FormData();
  form.set("reply_parameters", JSON.stringify({ message_id: replyTo }));
  if (photos.length === 1) {
    form.set("photo", photos[0]);
    await callBot("sendPhoto", form);
    return;
  }
  photos.forEach((photo, i) => form.set(`photo${i}`, photo));
  form.set("media", JSON.stringify(photos.map((_, i) => ({ type: "photo", media: `attach://photo${i}` }))));
  await callBot("sendMediaGroup", form);
}
