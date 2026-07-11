import { describe, expect, test } from "vitest";

import {
  normalizeSubmission,
  publicWishFromRow,
  sanitizeSheetValue,
  validateSubmission,
} from "../../apps-script/src/core";

describe("Apps Script RSVP core", () => {
  test("normalizes canonical form values", () => {
    expect(
      normalizeSubmission({
        name: "  Keluarga Arif\r\n",
        attendance: "hadir",
        wish: "  Semoga berkah  ",
        publishConsent: "true",
        anonymous: "false",
        website: "",
        clientToken: "client-1",
      }),
    ).toMatchObject({
      name: "Keluarga Arif",
      attendance: "hadir",
      wish: "Semoga berkah",
      publishConsent: true,
      anonymous: false,
    });
  });

  test("rejects unknown attendance and oversized input", () => {
    const result = validateSubmission({
      name: "A",
      attendance: "unknown",
      wish: "x".repeat(501),
      publishConsent: false,
      anonymous: false,
      website: "",
      clientToken: "client-1",
    });
    expect(result.ok).toBe(false);
  });

  test("neutralizes spreadsheet formulas after leading controls", () => {
    expect(sanitizeSheetValue("\u0000  =IMPORTXML(1)")).toBe("'\u0000  =IMPORTXML(1)");
    expect(sanitizeSheetValue("Ucapan biasa")).toBe("Ucapan biasa");
  });

  test("publishes approved consented wishes with anonymous support", () => {
    expect(
      publicWishFromRow({
        id: "wish-1",
        name: "Nama Rahasia",
        wish: "Semoga bahagia",
        publishConsent: true,
        anonymous: true,
        moderation: "approved",
      }),
    ).toEqual({ id: "wish-1", displayName: "Anonim", wish: "Semoga bahagia" });
  });

  test("keeps unconsented or pending wishes private", () => {
    expect(
      publicWishFromRow({
        id: "wish-2",
        name: "Arif",
        wish: "Selamat",
        publishConsent: false,
        anonymous: false,
        moderation: "approved",
      }),
    ).toBeNull();
    expect(
      publicWishFromRow({
        id: "wish-3",
        name: "Arif",
        wish: "Selamat",
        publishConsent: true,
        anonymous: false,
        moderation: "pending",
      }),
    ).toBeNull();
  });
});
