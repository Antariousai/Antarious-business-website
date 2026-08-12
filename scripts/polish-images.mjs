import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const PNG_TARGET_WIDTH = 4096;
const JPG_TARGET_WIDTH = 4000;

async function polishPng(filePath) {
  const meta = await sharp(filePath).metadata();
  const scale = PNG_TARGET_WIDTH / (meta.width ?? 1024);

  if (scale <= 1.01) {
    await sharp(filePath)
      .sharpen({ sigma: 0.85, m1: 0.7, m2: 0.4, x1: 2, y2: 10, y3: 20 })
      .png({ compressionLevel: 3, quality: 100, effort: 10, palette: false })
      .toFile(`${filePath}.tmp`);
  } else {
    await sharp(filePath)
      .resize(PNG_TARGET_WIDTH, null, {
        kernel: sharp.kernel.lanczos3,
        withoutEnlargement: false,
      })
      .sharpen({ sigma: 0.85, m1: 0.7, m2: 0.4, x1: 2, y2: 10, y3: 20 })
      .png({ compressionLevel: 3, quality: 100, effort: 10, palette: false })
      .toFile(`${filePath}.tmp`);
  }

  fs.renameSync(`${filePath}.tmp`, filePath);
  const next = await sharp(filePath).metadata();
  console.log(`PNG  ${path.basename(filePath)} → ${next.width}x${next.height}`);
}

async function polishJpg(filePath) {
  await sharp(filePath)
    .resize(JPG_TARGET_WIDTH, null, {
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    })
    .sharpen({ sigma: 0.7, m1: 0.6, m2: 0.35, x1: 2, y2: 10, y3: 20 })
    .jpeg({ quality: 95, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(`${filePath}.tmp`);

  fs.renameSync(`${filePath}.tmp`, filePath);
  const next = await sharp(filePath).metadata();
  console.log(`JPG  ${path.basename(filePath)} → ${next.width}x${next.height}`);
}

const screenshotsDir = path.join(root, "public", "screenshots");
for (const file of fs.readdirSync(screenshotsDir).filter((f) => f.endsWith(".png"))) {
  await polishPng(path.join(screenshotsDir, file));
}

const imagesDir = path.join(root, "public", "images");
if (fs.existsSync(imagesDir)) {
  for (const file of fs.readdirSync(imagesDir).filter((f) => f.endsWith(".jpg"))) {
    await polishJpg(path.join(imagesDir, file));
  }
}

console.log("Done — all assets at 4K.");
