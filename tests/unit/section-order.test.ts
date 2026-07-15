import { expect, test } from "vitest";

import { getNextSection } from "@/src/lib/section-order";

test("returns the following menu entry for a mid-list section", () => {
  expect(getNextSection("salam")).toEqual({ id: "quote", label: "Quote" });
});

test("returns null for the last section", () => {
  expect(getNextSection("terima-kasih")).toBeNull();
});

test("returns null for an unknown section id", () => {
  expect(getNextSection("does-not-exist")).toBeNull();
});
