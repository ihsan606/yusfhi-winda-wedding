import { describe, expect, test } from "vitest";

import {
  extractGuestParam,
  normalizeGuestName,
} from "@/src/lib/guest-name";

describe("extractGuestParam", () => {
  test("returns undefined when the query parameter is missing", () => {
    expect(extractGuestParam(undefined)).toBeUndefined();
  });

  test("returns a single decoded query value unchanged", () => {
    expect(extractGuestParam("Bapak & Ibu")).toBe("Bapak & Ibu");
  });

  test("uses the first value when the query parameter is duplicated", () => {
    expect(extractGuestParam(["Tamu Pertama", "Tamu Kedua"])).toBe(
      "Tamu Pertama",
    );
  });

  test("leaves percent characters literal", () => {
    expect(extractGuestParam("Keluarga 100% Bahagia")).toBe(
      "Keluarga 100% Bahagia",
    );
    expect(extractGuestParam("%E0%A4%A")).toBe("%E0%A4%A");
  });
});

describe("normalizeGuestName", () => {
  test.each([undefined, "", " \t\n "])(
    "uses the fallback for a missing or empty value: %s",
    (value) => {
      expect(normalizeGuestName(value)).toBe("Tamu Undangan");
    },
  );

  test("normalizes to NFC and trims outer whitespace", () => {
    expect(normalizeGuestName("  Cafe\u0301  ")).toBe("Caf\u00e9");
  });

  test("removes Unicode control characters", () => {
    expect(normalizeGuestName("Bapak\u0000 dan\nIbu\u007f")).toBe(
      "Bapak danIbu",
    );
  });

  test("caps the result at 80 Unicode code points without splitting astral characters", () => {
    const value = `${"A".repeat(79)}${"\ud83d\ude00".repeat(2)}`;

    expect(normalizeGuestName(value)).toBe(`${"A".repeat(79)}\ud83d\ude00`);
    expect(Array.from(normalizeGuestName(value))).toHaveLength(80);
  });

  test.each(["\ud800", "Nama\udfffTamu"])(
    "uses the fallback for malformed surrogate input",
    (value) => {
      expect(normalizeGuestName(value)).toBe("Tamu Undangan");
    },
  );
});
