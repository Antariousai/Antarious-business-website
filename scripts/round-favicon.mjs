import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = "C:/Users/DELL/.cursor/projects/e-Antarious-Homepage/assets";
const publicDir = path.join(root, "public");
const iconsDir = path.join(publicDir, "icons");
const appDir = path.join(root, "src/app");

const src = path.join(assets, "favicon-ai-preview-light.png");
const size = 512;
const radius = 96; // soft rounded square (~19%)

fs.mkdirSync(iconsDir, { recursive: true });

const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
    `<rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#fff"/>` +
    `</svg>`,
);

const baseBuf = await sharp(src)
  .resize(size, size, { fit: "cover" })
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp(baseBuf).toFile(path.join(assets, "favicon-source.png"));

const writes = [
  [16, "favicon-16x16.png", publicDir],
  [32, "favicon-32x32.png", publicDir],
  [32, "favicon.ico", publicDir],
  [180, "apple-touch-icon.png", publicDir],
  [192, "icon-192.png", publicDir],
  [512, "icon-512.png", publicDir],
  [16, "favicon-16x16.png", iconsDir],
  [32, "favicon-32x32.png", iconsDir],
  [48, "favicon-48x48.png", iconsDir],
  [180, "apple-touch-icon.png", iconsDir],
  [192, "icon-192.png", iconsDir],
  [512, "icon-512.png", iconsDir],
  [32, "icon.png", appDir],
  [180, "apple-icon.png", appDir],
];

for (const [s, name, dir] of writes) {
  await sharp(baseBuf).resize(s, s).png().toFile(path.join(dir, name));
}

console.log("rounded light favicon applied");
