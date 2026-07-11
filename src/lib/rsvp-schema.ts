export type Attendance = "hadir" | "tidak_hadir" | "ragu";

export type RsvpPayload = Readonly<{
  name: string;
  attendance: Attendance;
  wish: string;
  publishConsent: boolean;
  anonymous: boolean;
}>;

type RsvpInput = Readonly<{
  name: string;
  attendance: string;
  wish: string;
  publishConsent: boolean;
  anonymous: boolean;
}>;

type ValidationResult =
  | { ok: true; data: RsvpPayload }
  | { ok: false; errors: Partial<Record<"name" | "attendance" | "wish", string>> };

const countCodePoints = (value: string) => Array.from(value).length;
const normalize = (value: string) => value.normalize("NFC").replace(/\r\n/g, "\n").trim();

export function validateRsvp(input: RsvpInput): ValidationResult {
  const name = normalize(input.name);
  const wish = normalize(input.wish);
  const errors: Partial<Record<"name" | "attendance" | "wish", string>> = {};

  if (countCodePoints(name) < 2) errors.name = "Nama minimal 2 karakter.";
  else if (countCodePoints(name) > 80) errors.name = "Nama maksimal 80 karakter.";

  if (!["hadir", "tidak_hadir", "ragu"].includes(input.attendance)) {
    errors.attendance = "Pilih status kehadiran.";
  }

  if (countCodePoints(wish) < 1) errors.wish = "Tuliskan ucapan atau doa.";
  else if (countCodePoints(wish) > 500) errors.wish = "Ucapan maksimal 500 karakter.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      attendance: input.attendance as Attendance,
      wish,
      publishConsent: input.publishConsent,
      anonymous: input.publishConsent && input.anonymous,
    },
  };
}
