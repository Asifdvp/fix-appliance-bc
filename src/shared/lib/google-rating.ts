import { cache } from "react";
import { GOOGLE_PLACE_CID, RATING } from "@/constants";
import type { GoogleRating } from "@/types";

/**
 * How long a fetched rating is reused. Once a day keeps SerpApi use near 30 searches a month (the free plan
 * has 250). Keep it equal to `revalidate` in `src/app/layout.tsx`, which must be a literal.
 */
export const RATING_REVALIDATE_SECONDS = 86_400;

const SERPAPI_URL = "https://serpapi.com/search.json";
const TIMEOUT_MS = 5_000;
const LOG_PREFIX = "[google-rating]";
/**
 * After a failed or unusable answer, this server process skips SerpApi for a while. Failed responses are not
 * cached, so without it a bad key or an outage would mean one request (and one log line) per page.
 */
const RETRY_AFTER_MS = 10 * 60_000;
let retryAt = 0;

/**
 * The Google rating and review count shown on the site, from SerpApi's Google Maps API (server only).
 *
 * Without `SERPAPI_API_KEY`, or when the request fails or returns something unexpected, it returns the
 * checked values in `RATING`, so a page never breaks because of it. `cache` shares one call per render, and the
 * Next.js data cache shares a successful answer across pages for a day.
 */
export const getGoogleRating = cache(async (): Promise<GoogleRating> => {
  const apiKey = process.env.SERPAPI_API_KEY;
  if (!apiKey || Date.now() < retryAt) return RATING;

  try {
    const rating = parseRating(await withTimeout(fetchPlace(apiKey), TIMEOUT_MS));
    if (rating) return rating;
    console.warn(`${LOG_PREFIX} SerpApi returned no usable rating; showing the fallback.`);
  } catch (error) {
    console.warn(`${LOG_PREFIX} SerpApi request failed (${(error as Error).message}); showing the fallback.`);
  }
  retryAt = Date.now() + RETRY_AFTER_MS;
  return RATING;
});

/** One place lookup by its Google CID, cached by Next.js for `RATING_REVALIDATE_SECONDS`. */
async function fetchPlace(apiKey: string): Promise<unknown> {
  const params = new URLSearchParams({
    engine: "google_maps",
    data_cid: GOOGLE_PLACE_CID,
    hl: "en",
    gl: "us",
    api_key: apiKey,
  });
  const response = await fetch(`${SERPAPI_URL}?${params}`, {
    next: { revalidate: RATING_REVALIDATE_SECONDS, tags: ["google-rating"] },
  });
  // The status only: the request URL carries the key and must not reach the logs.
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

/** `place_results.rating` (1–5) and `place_results.reviews` (a whole number), or null if either is off. */
function parseRating(data: unknown): GoogleRating | null {
  const place = (data as { place_results?: { rating?: unknown; reviews?: unknown } } | null)?.place_results;
  const rating = place?.rating;
  const reviews = place?.reviews;
  if (typeof rating !== "number" || rating < 1 || rating > 5) return null;
  if (typeof reviews !== "number" || !Number.isInteger(reviews) || reviews < 1) return null;
  return { value: rating.toFixed(1), count: reviews.toLocaleString("en-US"), source: RATING.source };
}

/** Rejects when `promise` takes longer than `ms`, so a slow API cannot hold up a build or a page. */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
