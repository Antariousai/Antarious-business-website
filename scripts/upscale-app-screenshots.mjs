import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const screenshotsDir = path.join(root, "public", "screenshots");

/** App screenshots only — upscaled in place, never swapped with other assets. */
const APP_SCREENSHOTS = [
  "create-post.png",
  "messages-inbox.png",
  "crm-pipeline.png",
  "money-dashboard.png",
  "dashboard-today.png",
  "funding-live-data.png",
];

const TARGET_WIDTH = 4096;

async function upscale(fileName) {
  const filePath = path.join(screenshotsDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.warn(`Skip missing: ${fileName}`);
    return;
  }

  const meta = await sharp(filePath).metadata();
  const width = meta.width ?? 1024;

  let pipeline = sharp(filePath);

  if (width < TARGET_WIDTH - 2) {
    pipeline = pipeline.resize(TARGET_WIDTH, null, {
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    });
  } else {
    pipeline = pipeline.resize(TARGET_WIDTH, null, {
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: true,
    });
  }

  await pipeline
    .sharpen({ sigma: 1.1, m1: 0.85, m2: 0.5, x1: 2, y2: 12, y3: 24 })
    .png({ compressionLevel: 3, quality: 100, effort: 10, palette: false })
    .toFile(`${filePath}.tmp`);

  fs.renameSync(`${filePath}.tmp`, filePath);

  const next = await sharp(filePath).metadata();
  console.log(`${fileName}: ${meta.width}x${meta.height} → ${next.width}x${next.height}`);
}

for (const file of APP_SCREENSHOTS) {
  await upscale(file);
}

console.log("Done — app screenshots upscaled to 4K (same images, higher resolution).");
