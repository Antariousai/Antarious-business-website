import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(
  "C:/Users/DELL/.cursor/projects/e-Antarious-Homepage/assets",
);
const publicDir = path.join(root, "public");
const imagesDir = path.join(publicDir, "images");
const iconsDir = path.join(publicDir, "icons");

fs.mkdirSync(iconsDir, { recursive: true });

async function makeAvatar() {
  // Prefer the user-provided official Freya portrait — never regenerate likeness.
  const candidates = [
    path.join(assets, "freya-avatar-official.png"),
    path.join(imagesDir, "freya-avatar.png"),
    path.join(imagesDir, "freya-poses", "pose-2.png"),
  ];
  const src = candidates.find((p) => fs.existsSync(p));
  if (!src) throw new Error("No Freya source for avatar");

  const out = path.join(imagesDir, "freya-avatar.png");
  const meta = await sharp(src).metadata();
  const w = meta.width ?? 512;
  const h = meta.height ?? 512;

  let pipeline = sharp(src);
  if (h > w * 1.15) {
    // Portrait official shot: square crop around head/shoulders
    const side = Math.min(w, Math.round(h * 0.62));
    const left = Math.max(0, Math.round((w - side) / 2));
    const top = Math.max(0, Math.round(h * 0.04));
    pipeline = pipeline.extract({
      left,
      top,
      width: Math.min(side, w - left),
      height: Math.min(side, h - top),
    });
  }

  await pipeline
    .resize(512, 512, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .png()
    .toFile(out);

  console.log(
    "avatar",
    path.basename(src),
    "→",
    out,
    await sharp(out).metadata().then((m) => `${m.width}x${m.height}`),
  );
}

async function makeFavicons() {
  // Prefer composed A+I monogram; fall back to Freya / logo
  const favSrcCandidates = [
    path.join(assets, "favicon-source.png"),
    path.join(assets, "favicon-ai-preview-light.png"),
    path.join(imagesDir, "freya-avatar.png"),
  ];
  const favSrc = favSrcCandidates.find((p) => fs.existsSync(p));
  if (!favSrc) throw new Error("No favicon source");

  const canvasSize = 512;
  const radius = 96;
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${canvasSize}" height="${canvasSize}">` +
      `<rect width="${canvasSize}" height="${canvasSize}" rx="${radius}" ry="${radius}" fill="#fff"/>` +
      `</svg>`,
  );

  const baseBuf = await sharp(favSrc)
    .resize(canvasSize, canvasSize, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const sizes = [16, 32, 48, 180, 192, 512];
  for (const iconSize of sizes) {
    const name =
      iconSize === 180
        ? "apple-touch-icon.png"
        : iconSize === 192
          ? "icon-192.png"
          : iconSize === 512
            ? "icon-512.png"
            : `favicon-${iconSize}x${iconSize}.png`;
    const out = path.join(iconsDir, name);
    await sharp(baseBuf).resize(iconSize, iconSize).png().toFile(out);
    console.log("icon", name);
  }

  // Also write app-friendly copies in /public root conventions
  await sharp(baseBuf).resize(32, 32).png().toFile(path.join(publicDir, "favicon.ico"));
  await sharp(baseBuf).resize(32, 32).png().toFile(path.join(publicDir, "favicon-32x32.png"));
  await sharp(baseBuf).resize(16, 16).png().toFile(path.join(publicDir, "favicon-16x16.png"));
  await sharp(baseBuf).resize(180, 180).png().toFile(path.join(publicDir, "apple-touch-icon.png"));
  await fs.promises.copyFile(path.join(iconsDir, "icon-192.png"), path.join(publicDir, "icon-192.png"));
  await fs.promises.copyFile(path.join(iconsDir, "icon-512.png"), path.join(publicDir, "icon-512.png"));

  // Next.js app router icons
  const appDir = path.join(root, "src/app");
  await sharp(baseBuf).resize(32, 32).png().toFile(path.join(appDir, "icon.png"));
  await sharp(baseBuf).resize(180, 180).png().toFile(path.join(appDir, "apple-icon.png"));

  console.log("favicons written");
}

async function makeOg() {
  const candidates = [
    path.join(assets, "og-antarious.png"),
    path.join(assets, "og-default.png"),
  ];
  const src = candidates.find((p) => fs.existsSync(p));
  if (!src) {
    console.warn("No generated OG source; composing from office + logo");
    const office = path.join(imagesDir, "freya-office.png");
    const out = path.join(imagesDir, "og-default.png");
    await sharp(office)
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .png()
      .toFile(out);
    console.log("og fallback", out);
    return;
  }

  const out = path.join(imagesDir, "og-default.png");
  await sharp(src)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .png()
    .toFile(out);
  console.log("og", out, await sharp(out).metadata().then((m) => `${m.width}x${m.height}`));
}

await makeAvatar();
await makeFavicons();
await makeOg();
console.log("done");
