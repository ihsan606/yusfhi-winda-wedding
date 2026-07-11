export const ATTENDANCE = ["hadir", "tidak_hadir", "ragu"] as const;
export type Attendance = (typeof ATTENDANCE)[number];

export type Submission = Readonly<{
  name: string;
  attendance: Attendance;
  wish: string;
  publishConsent: boolean;
  anonymous: boolean;
  website: string;
  clientToken: string;
}>;

type RawSubmission = Readonly<Record<string, string>>;

type WishRow = Readonly<{
  id: string;
  name: string;
  wish: string;
  publishConsent: boolean;
  anonymous: boolean;
  moderation: string;
}>;

const normalizeText = (value: string) => value.normalize("NFC").replace(/\r\n/g, "\n").trim();
const codePoints = (value: string) => Array.from(value).length;

export function normalizeSubmission(raw: RawSubmission): Submission {
  return {
    name: normalizeText(raw.name ?? ""),
    attendance: raw.attendance as Attendance,
    wish: normalizeText(raw.wish ?? ""),
    publishConsent: raw.publishConsent === "true",
    anonymous: raw.anonymous === "true",
    website: raw.website ?? "",
    clientToken: normalizeText(raw.clientToken ?? ""),
  };
}

export function validateSubmission(
  submission: Omit<Submission, "attendance"> & { readonly attendance: string },
) {
  const valid =
    codePoints(submission.name) >= 2 &&
    codePoints(submission.name) <= 80 &&
    ATTENDANCE.some((value) => value === submission.attendance) &&
    codePoints(submission.wish) >= 1 &&
    codePoints(submission.wish) <= 500 &&
    submission.website === "" &&
    codePoints(submission.clientToken) >= 8 &&
    codePoints(submission.clientToken) <= 128;

  return valid ? ({ ok: true } as const) : ({ ok: false, code: "VALIDATION" } as const);
}

export function sanitizeSheetValue(value: string) {
  const firstMeaningful = value.replace(/^[\p{Cc}\p{Cf}\s]+/u, "").charAt(0);
  return ["=", "+", "-", "@"].includes(firstMeaningful) ? `'${value}` : value;
}

export function publicWishFromRow(row: WishRow) {
  if (row.moderation !== "approved" || !row.publishConsent) return null;
  return {
    id: row.id,
    displayName: row.anonymous ? "Anonim" : row.name,
    wish: row.wish,
  };
}
