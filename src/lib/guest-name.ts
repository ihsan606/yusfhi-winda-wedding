const DEFAULT_GUEST_NAME = "Tamu Undangan";
const MAX_GUEST_NAME_CODE_POINTS = 80;

export function extractGuestParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function normalizeGuestName(value: string | undefined): string {
  if (value === undefined || !value.isWellFormed()) {
    return DEFAULT_GUEST_NAME;
  }

  const normalized = value.normalize("NFC").replace(/\p{Cc}/gu, "").trim();

  if (normalized.length === 0) {
    return DEFAULT_GUEST_NAME;
  }

  return Array.from(normalized).slice(0, MAX_GUEST_NAME_CODE_POINTS).join("");
}
