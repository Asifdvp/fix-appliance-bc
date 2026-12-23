import type { SubmitResult } from "@/types";

/** Posts form data to one of the site's form endpoints. A network failure comes back as a result, never a throw. */
export async function postForm(url: string, data: FormData): Promise<SubmitResult> {
  try {
    const response = await fetch(url, { method: "POST", body: data });
    const result = (await response.json()) as SubmitResult;
    return response.ok ? result : { ok: false, error: result.ok ? `HTTP ${response.status}` : result.error };
  } catch {
    return { ok: false, error: "Network error" };
  }
}
