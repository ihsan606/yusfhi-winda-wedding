import { describe, expect, test } from "vitest";

import { calculateCountdown } from "@/src/lib/countdown";

const TARGET_EPOCH_MS = Date.parse("2026-08-02T07:00:00+07:00");

describe("calculateCountdown", () => {
  test("reports one second remaining immediately before the target", () => {
    expect(calculateCountdown(TARGET_EPOCH_MS, TARGET_EPOCH_MS - 1_000)).toEqual(
      {
        remainingMs: 1_000,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 1,
        isComplete: false,
      },
    );
  });

  test("is complete exactly at the target", () => {
    expect(calculateCountdown(TARGET_EPOCH_MS, TARGET_EPOCH_MS)).toEqual({
      remainingMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    });
  });

  test("clamps the countdown to zero after the target", () => {
    expect(calculateCountdown(TARGET_EPOCH_MS, TARGET_EPOCH_MS + 1_000)).toEqual(
      {
        remainingMs: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isComplete: true,
      },
    );
  });

  test("decomposes multiple days using floored integer units", () => {
    const durationMs =
      3 * 24 * 60 * 60 * 1_000 +
      5 * 60 * 60 * 1_000 +
      7 * 60 * 1_000 +
      11 * 1_000 +
      900;

    expect(calculateCountdown(TARGET_EPOCH_MS, TARGET_EPOCH_MS - durationMs)).toEqual(
      {
        remainingMs: durationMs,
        days: 3,
        hours: 5,
        minutes: 7,
        seconds: 11,
        isComplete: false,
      },
    );
  });

  test.each([
    [Number.NaN, TARGET_EPOCH_MS],
    [Number.POSITIVE_INFINITY, TARGET_EPOCH_MS],
    [TARGET_EPOCH_MS, Number.NEGATIVE_INFINITY],
  ])("rejects non-finite epoch values", (targetEpochMs, nowEpochMs) => {
    expect(() => calculateCountdown(targetEpochMs, nowEpochMs)).toThrow(
      RangeError,
    );
  });

  test("rejects a non-finite subtraction result", () => {
    expect(() =>
      calculateCountdown(Number.MAX_VALUE, -Number.MAX_VALUE),
    ).toThrow(RangeError);
  });
});
