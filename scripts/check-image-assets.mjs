#!/usr/bin/env node

import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** @type {Array<{file: string, width: number, height: number, initial: boolean}>} */
export const IMAGE_ASSETS = [
  ["opening-mobile.webp", 1080, 1920, true],
  ["opening-desktop.webp", 1920, 1080, false],
  ["salam-mobile.webp", 1080, 1920, false],
  ["salam-desktop.webp", 1920, 1080, false],
  ["couple-garden-mobile.webp", 1080, 1920, false],
  ["couple-garden-desktop.webp", 1920, 1080, false],
  ["pendopo-mobile.webp", 1080, 1920, false],
  ["pendopo-desktop.webp", 1920, 1080, false],
  ["journey-mobile.webp", 1080, 1920, false],
  ["journey-desktop.webp", 1920, 1080, false],
  ["evening-mobile.webp", 1080, 1920, false],
  ["evening-desktop.webp", 1920, 1080, false],
  ["closing-mobile.webp", 1080, 1920, false],
  ["closing-desktop.webp", 1920, 1080, false],
].map(([file, width, height, initial]) => ({
  file: String(file),
  width: Number(width),
  height: Number(height),
  initial: Boolean(initial),
}));

export const ALPHA_ASSETS = [
  { file: "clouds@2x.png", width: 1024, height: 512 },
  { file: "foreground@2x.png", width: 1536, height: 864 },
];

export const BUDGETS = {
  openingInitial: 1_200_000,
  generatedFamily: 4_000_000,
};

async function inspectAlpha(filePath) {
  const image = sharp(filePath).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  let visible = 0;
  for (let index = 3; index < data.length; index += info.channels) {
    if (data[index] > 8) visible += 1;
  }
  const alphaAt = (x, y) => data[(y * info.width + x) * info.channels + 3];
  return {
    coverage: visible / (info.width * info.height),
    corners: [
      alphaAt(0, 0),
      alphaAt(info.width - 1, 0),
      alphaAt(0, info.height - 1),
      alphaAt(info.width - 1, info.height - 1),
    ],
  };
}

export async function checkImageAssets(root = ROOT) {
  const errors = [];
  let openingBytes = 0;
  let generatedBytes = 0;
  const generatedRoot = path.join(root, "public/images/generated");

  for (const asset of [...IMAGE_ASSETS, ...ALPHA_ASSETS]) {
    const filePath = path.join(generatedRoot, asset.file);
    if (!existsSync(filePath)) {
      errors.push(`missing ${asset.file}`);
      continue;
    }

    const bytes = statSync(filePath).size;
    generatedBytes += bytes;
    if (asset.initial) openingBytes += bytes;

    const metadata = await sharp(filePath).metadata();
    if (metadata.width !== asset.width || metadata.height !== asset.height) {
      errors.push(
        `${asset.file}: expected ${asset.width}x${asset.height}, got ${metadata.width}x${metadata.height}`,
      );
    }

    if (ALPHA_ASSETS.some(({ file }) => file === asset.file)) {
      if (!metadata.hasAlpha) errors.push(`${asset.file}: missing alpha channel`);
      const alpha = await inspectAlpha(filePath);
      if (alpha.coverage < 0.02 || alpha.coverage > 0.8) {
        errors.push(`${asset.file}: implausible visible coverage ${alpha.coverage}`);
      }
      if (alpha.corners.some((value) => value > 16)) {
        errors.push(`${asset.file}: corners must be transparent`);
      }
    }
  }

  const referencePath = path.join(root, "public/images/reference/couple.png");
  if (!existsSync(referencePath)) errors.push("missing reference/couple.png");
  else {
    const metadata = await sharp(referencePath).metadata();
    if (!metadata.width || !metadata.height) errors.push("invalid reference/couple.png");
  }

  if (openingBytes > BUDGETS.openingInitial) {
    errors.push(`opening assets exceed ${BUDGETS.openingInitial} bytes`);
  }
  if (generatedBytes > BUDGETS.generatedFamily) {
    errors.push(`generated family exceeds ${BUDGETS.generatedFamily} bytes`);
  }

  return { errors, openingBytes, generatedBytes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await checkImageAssets();
  if (report.errors.length > 0) {
    console.error(report.errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(
      `Image assets valid: opening=${report.openingBytes} bytes, generated=${report.generatedBytes} bytes`,
    );
  }
}
