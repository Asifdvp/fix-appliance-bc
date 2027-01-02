import { EMAIL_FROM } from "@/constants";
import type { FormNotice } from "@/types";

/**
 * Sends form submissions by email through Resend (spec 034). Server only: RESEND_API_KEY and NOTIFY_EMAIL come from
 * the environment and never reach the browser.
 */

const API = "https://api.resend.com/emails";
const TIMEOUT_MS = 15_000;

function settings() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.NOTIFY_EMAIL ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  return apiKey && to.length > 0 ? { apiKey, to } : null;
}

export const isEmailConfigured = () => settings() !== null;

/** The title, then one "Label: value" line per filled row. */
export const plainText = ({ title, rows }: FormNotice) =>
  [title, "", ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)].join("\n");

const isEmailAddress = (value: string) => /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(value);

/** One email with the photos attached. Reply goes to the customer when they left an email address. */
export async function sendEmail(notice: FormNotice, photos: readonly File[]): Promise<void> {
  const config = settings();
  if (!config) throw new Error("Email is not configured");

  const attachments = await Promise.all(
    photos.map(async (photo, i) => ({
      filename: `photo-${i + 1}.${photo.type.split("/")[1]}`,
      content: Buffer.from(await photo.arrayBuffer()).toString("base64"),
    })),
  );
  const response = await fetch(API, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: config.to,
      reply_to: isEmailAddress(notice.replyTo) ? notice.replyTo : undefined,
      subject: notice.subject.replace(/\s+/g, " "),
      text: plainText(notice),
      attachments,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    const answer = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(`Resend failed: HTTP ${response.status} ${answer?.message ?? ""}`.trim());
  }
}
