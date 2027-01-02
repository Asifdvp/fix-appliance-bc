import { HONEYPOT_FIELD } from "@/constants";
import type { FormNotice, SubmitResult } from "@/types";
import { after } from "next/server";
import { isEmailConfigured, plainText, sendEmail } from "./email";
import { isTelegramConfigured, sendMessage, sendPhotos, telegramMessage } from "./telegram";

/**
 * What the form endpoints (/api/book, /api/feedback) share (spec 026): reading fields, spam and rate checks, and
 * delivery to Telegram and email. A request is never lost silently: with no channel it fails in production and is
 * logged in development, so the forms can still be tried locally.
 */

export const ok = () => Response.json({ ok: true } satisfies SubmitResult);

export const fail = (error: string, status: number) =>
  Response.json({ ok: false, error } satisfies SubmitResult, { status });

/** A trimmed text field, cut to `max` characters; "" when it is missing. */
export function textField(data: FormData, name: string, max = 200): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** True when a bot filled the hidden field. Such requests get a normal answer and are dropped. */
export const isBot = (data: FormData) => textField(data, HONEYPOT_FIELD) !== "";

const WINDOW_MS = 10 * 60_000;
const REQUESTS_PER_WINDOW = 5;
const recent = new Map<string, { count: number; resetAt: number }>();

/**
 * The visitor's IP as the proxy in front of the app saw it: the last X-Forwarded-For entry, which that proxy adds.
 * Earlier entries come from the client and can be forged, so they would let a script reset its own limit.
 */
function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return forwarded || request.headers.get("x-real-ip") || "?";
}

/**
 * At most 5 requests per visitor IP in 10 minutes. The count lives in this server process, which stops a script
 * flooding the owner's chat; it is not meant to stop a distributed attack.
 */
export function isRateLimited(request: Request, now = Date.now()): boolean {
  const ip = clientIp(request);
  const entry = recent.get(ip);
  if (!entry || entry.resetAt <= now) {
    if (recent.size > 10_000) recent.clear();
    recent.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > REQUESTS_PER_WINDOW;
}

/**
 * Reads the form data, counting the bytes as they arrive: a body over `maxBytes` is refused whether or not it declares
 * its size in Content-Length, and the rest of it is never read into memory.
 * Returns "too-large", the form data, or null when the body is not form data.
 */
export async function readForm(request: Request, maxBytes: number): Promise<FormData | "too-large" | null> {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return "too-large";
  if (!request.body) return null;

  let received = 0;
  let tooLarge = false;
  const counted = request.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        received += chunk.byteLength;
        if (received > maxBytes) {
          tooLarge = true;
          controller.error(new Error("Request body too large"));
          return;
        }
        controller.enqueue(chunk);
      },
    }),
  );
  const headers = { "content-type": request.headers.get("content-type") ?? "" };
  try {
    return await new Response(counted, { headers }).formData();
  } catch {
    return tooLarge ? "too-large" : null;
  }
}

/**
 * Sends the request to every configured channel at once: Telegram and email (specs 026, 034). The visitor gets "sent"
 * as soon as one of them has it, and an error only when none does. The slower channel and the Telegram photos finish
 * after the response, so they do not keep the visitor waiting; their failures are logged.
 */
export async function deliver(notice: FormNotice, photos: readonly File[] = []): Promise<Response> {
  const telegram = isTelegramConfigured() ? sendMessage(telegramMessage(notice)) : null;
  const email = isEmailConfigured() ? sendEmail(notice, photos) : null;
  const attempts = [telegram, email].filter((attempt) => attempt !== null);

  if (attempts.length === 0) {
    if (process.env.NODE_ENV === "production") {
      console.error("[forms] Neither Telegram nor email is configured: a form request could not be sent.");
      return fail("Online requests are unavailable right now.", 503);
    }
    console.info(`[forms] No delivery channel is configured; this request was not sent:\n${plainText(notice)}`);
    return ok();
  }

  after(async () => {
    await Promise.all([
      telegram?.then(
        // The message already says how many photos were attached, so the owner knows to ask for them.
        (messageId) => sendPhotos(photos, messageId).catch(logFailure("The photos could not be sent to Telegram.")),
        logFailure("The request could not be sent to Telegram."),
      ),
      email?.catch(logFailure("The request could not be sent by email.")),
    ]);
  });

  try {
    await Promise.any(attempts);
    return ok();
  } catch {
    return fail("The request could not be sent.", 502);
  }
}

const logFailure = (text: string) => (error: unknown) => console.error(`[forms] ${text}`, error);
