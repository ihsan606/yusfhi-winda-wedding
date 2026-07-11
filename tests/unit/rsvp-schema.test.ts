import { describe, expect, test } from "vitest";

import { validateRsvp } from "@/src/lib/rsvp-schema";

describe("validateRsvp", () => {
  test("normalizes a valid submission", () => {
    expect(
      validateRsvp({
        name: "  Keluarga Bapak Arif  ",
        attendance: "hadir",
        wish: "  Semoga menjadi keluarga sakinah.  ",
        publishConsent: true,
        anonymous: false,
      }),
    ).toEqual({
      ok: true,
      data: {
        name: "Keluarga Bapak Arif",
        attendance: "hadir",
        wish: "Semoga menjadi keluarga sakinah.",
        publishConsent: true,
        anonymous: false,
      },
    });
  });

  test("rejects invalid names, wishes, and attendance", () => {
    const result = validateRsvp({
      name: "A",
      attendance: "unknown",
      wish: "",
      publishConsent: false,
      anonymous: false,
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors).toMatchObject({
        name: expect.any(String),
        attendance: expect.any(String),
        wish: expect.any(String),
      });
    }
  });
});
