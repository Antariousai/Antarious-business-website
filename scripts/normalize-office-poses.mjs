/**
 * Normalize Freya office poses onto identical canvases so every room
 * renders the same visual size (same body height, feet on the floor).
 *
 * Usage: node scripts/normalize-office-poses.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "public/images/freya-poses");
const outDir = path.join(srcDir, "office");

const POSE_NUMBERS = [1, 2, 8];
const TARGET_BODY_H = 300;
const CANVAS_W = 280;
const CANVAS_H = 340;

fs.mkdirSync(outDir, { recursive: true });

for (const i of POSE_NUMBERS) {
  const src = path.join(srcDir, `pose-${i}.png`);
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  for (let p = 0; p < data.length; p += 4) {
    if (data[p] < 12 && data[p + 1] < 12 && data[p + 2] < 12) data[p + 3] = 0;
  }

  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] < 20) continue;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const trimmed = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: minX, top: minY, width: bw, height: bh })
    .resize({ height: TARGET_BODY_H, fit: "inside" })
    .png()
    .toBuffer();

  const tm = await sharp(trimmed).metadata();
  const tw = tm.width ?? 0;
  const th = tm.height ?? 0;
  const left = Math.round((CANVAS_W - tw) / 2);
  const top = CANVAS_H - th;

  const out = path.join(outDir, `pose-${i}.png`);
  await sharp({
    create: {
      width: CANVAS_W,
      height: CANVAS_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: trimmed, left: Math.max(0, left), top: Math.max(0, top) }])
    .png()
    .toFile(out);

  console.log(`pose-${i}: ${bw}x${bh} → ${tw}x${th} on ${CANVAS_W}x${CANVAS_H}`);
}

console.log("done", outDir);
