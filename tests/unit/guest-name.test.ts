import { describe, expect, test } from "vitest";

import { extractGuestParam } from "@/src/lib/guest-name";

describe("extractGuestParam", () => {
  test("uses the fallback when the query parameter is missing", () => {
    expect(extractGuestParam(undefined)).toBe("Tamu Undangan");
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

  test("uses the fallback when the query value is whitespace only", () => {
    expect(extractGuestParam(" \t\n ")).toBe("Tamu Undangan");
  });

  test("normalizes to NFC and trims outer whitespace", () => {
    expect(extractGuestParam("  Cafe\u0301  ")).toBe("Caf\u00e9");
  });

  test("removes Unicode control characters", () => {
    expect(extractGuestParam("Bapak\u0000 dan\nIbu\u007f")).toBe(
      "Bapak danIbu",
    );
  });

  test.each([
    ["bidi override controls", "Tamu\u202eUndangan", "TamuUndangan"],
    ["bidi isolate controls", "Tamu\u2066Undangan\u2069", "TamuUndangan"],
  ])("removes %s", (_label, value, expected) => {
    expect(extractGuestParam(value)).toBe(expected);
  });

  test("caps the result at 80 Unicode code points without splitting astral characters", () => {
    const value = `${"A".repeat(79)}${"\ud83d\ude00".repeat(2)}`;

    expect(extractGuestParam(value)).toBe(`${"A".repeat(79)}\ud83d\ude00`);
    expect(Array.from(extractGuestParam(value))).toHaveLength(80);
  });

  test.each(["\ud800", "Nama\udfffTamu"])(
    "uses the fallback for malformed surrogate input",
    (value) => {
      expect(extractGuestParam(value)).toBe("Tamu Undangan");
    },
  );
});
