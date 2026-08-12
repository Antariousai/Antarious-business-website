import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir =
  "C:/Users/DELL/.cursor/projects/e-Antarious-Homepage/assets";
const outDir = path.join(root, "public/images/freya-poses");

const files = [
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154511-508a0a77-c438-41c3-87b2-5e1045a3a1e4.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154529-07b4356d-7b9b-4fcf-839e-ec1ffd58d467.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154551-587b2b5d-f61c-472e-8ce6-b79f509c2642.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154355-d64465d5-01d7-42f1-b69b-5ae307306342.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154333-34624732-a789-4094-a4af-14aa8abbac39.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154415-03da8002-9567-45d9-acea-d4337593b683.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154435-2ef7fed7-96fe-468a-b1b8-accf1654d2bb.png",
  "c__Users_DELL_AppData_Roaming_Cursor_User_workspaceStorage_73243ef4e1cfd0d5621fa16263b602f4_images_IMG_20260731_154453-cb5e7221-e230-4e85-b86d-5d97c8727e50.png",
];

function removeWhite(data) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 242 && g > 242 && b > 242) data[i + 3] = 0;
    else if (r > 222 && g > 222 && b > 222) {
      const t = (r + g + b) / 3;
      data[i + 3] = Math.max(0, Math.min(255, Math.round((255 - t) * 2.4)));
    }
  }
}

fs.mkdirSync(outDir, { recursive: true });

/** pose-3 permanently removed — do not regenerate */
const SKIP = new Set([3]);

for (let i = 0; i < files.length; i++) {
  const poseNum = i + 1;
  if (SKIP.has(poseNum)) {
    console.log(`pose-${poseNum}: skipped (deleted)`);
    continue;
  }
  const src = path.join(assetsDir, files[i]);
  const out = path.join(outDir, `pose-${poseNum}.png`);

  const { data, info } = await sharp(src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  removeWhite(data);

  let pipeline = sharp(data, { raw: info }).png();

  try {
    const trimmedBuf = await sharp(data, { raw: info }).trim({ threshold: 14 }).png().toBuffer();
    pipeline = sharp(trimmedBuf);
  } catch {
    // keep untrimmed if trim fails
  }

  const meta = await pipeline.metadata();
  const maxH = 360;
  if ((meta.height ?? 0) > maxH) {
    pipeline = pipeline.resize({ height: maxH, fit: "inside", withoutEnlargement: true });
  }

  await pipeline.png().toFile(out);
  const final = await sharp(out).metadata();
  console.log(`pose-${poseNum}: ${final.width}x${final.height}`);
}
