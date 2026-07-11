import type { RsvpPayload } from "./rsvp-schema";

export type RsvpResponse = Readonly<{
  ok: boolean;
  code?: "VALIDATION" | "RATE_LIMIT" | "UNAVAILABLE";
}>;

export async function submitRsvp(endpoint: string, payload: RsvpPayload): Promise<RsvpResponse> {
  if (!endpoint) return { ok: false, code: "UNAVAILABLE" };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);
  const body = new URLSearchParams({
    ...payload,
    publishConsent: String(payload.publishConsent),
    anonymous: String(payload.anonymous),
    website: "",
    clientToken: globalThis.crypto?.randomUUID?.() ?? "browser-client",
  });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body,
      signal: controller.signal,
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    });
    const result = (await response.json()) as RsvpResponse;
    return typeof result.ok === "boolean" ? result : { ok: false, code: "UNAVAILABLE" };
  } catch {
    return { ok: false, code: "UNAVAILABLE" };
  } finally {
    clearTimeout(timeout);
  }
}
