import type { RsvpPayload } from "./rsvp-schema";

export type RsvpResponse = Readonly<{
  ok: boolean;
  code?: "VALIDATION" | "RATE_LIMIT" | "UNAVAILABLE";
}>;

export type PublicWish = Readonly<{
  id: string;
  displayName: string;
  wish: string;
}>;

export type WishesResponse = Readonly<{
  items: readonly PublicWish[];
  nextCursor: string | null;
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

export async function loadWishes(endpoint: string): Promise<WishesResponse> {
  if (!endpoint) return { items: [], nextCursor: null };
  const url = new URL(endpoint);
  url.searchParams.set("action", "wishes");
  const response = await fetch(url, { method: "GET" });
  const result = (await response.json()) as Partial<WishesResponse>;
  if (!Array.isArray(result.items)) throw new Error("Invalid wishes response");
  return {
    items: result.items.filter(
      (item): item is PublicWish =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        typeof item.displayName === "string" &&
        typeof item.wish === "string",
    ),
    nextCursor: typeof result.nextCursor === "string" ? result.nextCursor : null,
  };
}
