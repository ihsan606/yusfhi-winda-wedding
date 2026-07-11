#!/usr/bin/env node

import { mkdir } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

const generatedRoot = path.join(
  process.env.HOME,
  ".codex/generated_images/019f4fff-f3e5-7523-88dd-5f91cf05e279",
);
const outputRoot = path.resolve("public/images/generated");

const scenes = [
  ["opening", "exec-1b1b77c0-001a-4aa6-8b1b-fa409a1361ce.png"],
  ["salam", "exec-0d3e48be-11e9-4e90-bfba-b24ce5445056.png"],
  ["couple-garden", "exec-ed4ac594-c575-4c65-9c03-d2de7887509c.png"],
  ["pendopo", "exec-609fd197-4fff-452d-9337-ad7f7db21edd.png"],
  ["journey", "exec-88ed8fca-9181-4c9b-ad5a-4b8f91b75944.png"],
  ["evening", "exec-ed34086b-0a7b-4efa-b42f-3df2c173c616.png"],
  ["closing", "exec-defeb85b-b147-4684-a06a-a13ed12911ef.png"],
];

await mkdir(outputRoot, { recursive: true });

for (const [name, sourceName] of scenes) {
  const source = path.join(generatedRoot, sourceName);

  await sharp(source)
    .resize(1080, 1920, { fit: "cover", position: "centre" })
    .webp({ quality: 72, effort: 6, smartSubsample: true })
    .toFile(path.join(outputRoot, `${name}-mobile.webp`));

  await sharp(source)
    .resize(1920, 1080, { fit: "cover", position: "centre" })
    .webp({ quality: 72, effort: 6, smartSubsample: true })
    .toFile(path.join(outputRoot, `${name}-desktop.webp`));
}

await sharp("tmp/imagegen/processed/clouds-alpha.png")
  .resize(1024, 512, { fit: "contain" })
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 88 })
  .toFile(path.join(outputRoot, "clouds@2x.png"));

await sharp("tmp/imagegen/processed/foreground-alpha.png")
  .resize(1400, 780, { fit: "contain" })
  .extend({
    top: 42,
    bottom: 42,
    left: 68,
    right: 68,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 88 })
  .toFile(path.join(outputRoot, "foreground@2x.png"));
