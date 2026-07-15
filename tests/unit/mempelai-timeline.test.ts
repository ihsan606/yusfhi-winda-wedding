import { expect, test } from "vitest";

import { getMempelaiPhase } from "@/src/lib/mempelai-timeline";

const CUES: readonly [number, number, number] = [3, 6, 9];

test.each([
  [0, "title"],
  [2.999, "title"],
  [3, "groom"],
  [5.999, "groom"],
  [6, "bride"],
  [8.999, "bride"],
  [9, "couple"],
  [12.041667, "couple"],
])("t=%s resolves to phase %s", (currentTime, expected) => {
  expect(getMempelaiPhase(currentTime as number, CUES)).toBe(expected);
});
