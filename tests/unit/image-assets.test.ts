import { describe, expect, test } from "vitest";

import {
  ALPHA_ASSETS,
  BUDGETS,
  IMAGE_ASSETS,
  checkImageAssets,
} from "../../scripts/check-image-assets.mjs";

describe("generated image assets", () => {
  test("declares seven distinct cinematic scenes in responsive variants", () => {
    expect(IMAGE_ASSETS).toHaveLength(14);
    expect(IMAGE_ASSETS.filter(({ file }) => file.endsWith("-mobile.webp"))).toHaveLength(7);
    expect(IMAGE_ASSETS.filter(({ file }) => file.endsWith("-desktop.webp"))).toHaveLength(7);
    expect(ALPHA_ASSETS.map(({ file }) => file)).toStrictEqual([
      "clouds@2x.png",
      "foreground@2x.png",
    ]);
  });

  test("keeps dimensions, alpha, and transfer budgets valid", async () => {
    const report = await checkImageAssets();

    expect(report.errors).toStrictEqual([]);
    expect(report.openingBytes).toBeLessThanOrEqual(BUDGETS.openingInitial);
    expect(report.generatedBytes).toBeLessThanOrEqual(BUDGETS.generatedFamily);
  });
});
