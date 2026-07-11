const DEFAULT_GUEST_NAME = "Tamu Undangan";
const MAX_GUEST_NAME_CODE_POINTS = 80;

export function extractGuestParam(
  value: string | string[] | undefined,
): string {
  const selectedValue = Array.isArray(value) ? value[0] : value;

  if (selectedValue === undefined || !selectedValue.isWellFormed()) {
    return DEFAULT_GUEST_NAME;
  }

  const normalized = selectedValue
    .normalize("NFC")
    .replace(/[\p{Cc}\p{Bidi_Control}]/gu, "")
    .trim();

  if (normalized.length === 0) {
    return DEFAULT_GUEST_NAME;
  }

  return Array.from(normalized).slice(0, MAX_GUEST_NAME_CODE_POINTS).join("");
}
