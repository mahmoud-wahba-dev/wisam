/**
 * Compress large JPEGs (>10 MB) then upload to Cloudinary.
 *
 * Usage:
 *   node --env-file=.env.local scripts/compress-upload.mjs <folder-path> <cloudinary-folder>
 *
 * Example:
 *   node --env-file=.env.local scripts/compress-upload.mjs "D:/Photos/قادر" "wissam/صور قادر"
 *
 * Required in .env.local:
 *   CLOUDINARY_CLOUD_NAME=...
 *   CLOUDINARY_API_KEY=...
 *   CLOUDINARY_API_SECRET=...
 *
 * Install once: npm install --save-dev sharp
 */

import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { readdir, stat } from "fs/promises";
import { extname, join, basename } from "path";

const MAX_MB = 9;          // stay safely below the 10 MB limit
const MAX_PX = 2400;       // longest edge — plenty for web display
const QUALITY = 85;        // JPEG quality; drop to 80 if still too big

const [, , srcFolder, cloudFolder] = process.argv;
if (!srcFolder || !cloudFolder) {
  console.error("Usage: node compress-upload.mjs <local-folder> <cloudinary-folder>");
  process.exit(1);
}

const REQUIRED = ["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];
const missing = REQUIRED.filter((k) => !process.env[k]);
if (missing.length) {
  console.error("Missing in .env.local:", missing.join(", "));
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function compressBuffer(filePath) {
  const img = sharp(filePath).rotate(); // auto-rotate from EXIF
  const meta = await img.metadata();
  const longest = Math.max(meta.width ?? 0, meta.height ?? 0);

  let pipeline = img;
  if (longest > MAX_PX) {
    pipeline = pipeline.resize(
      meta.width > meta.height ? MAX_PX : null,
      meta.height >= meta.width ? MAX_PX : null,
      { fit: "inside", withoutEnlargement: true }
    );
  }
  return pipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();
}

async function uploadBuffer(buf, publicId) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        asset_folder: cloudFolder,
        overwrite: false,
        resource_type: "image",
      },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    stream.end(buf);
  });
}

const files = (await readdir(srcFolder))
  .filter((f) => IMAGE_EXTS.has(extname(f).toLowerCase()))
  .sort();

if (files.length === 0) {
  console.error("No image files found in", srcFolder);
  process.exit(1);
}

console.log(`Found ${files.length} image(s) in "${srcFolder}"`);
console.log(`Target Cloudinary folder: "${cloudFolder}"\n`);

let uploaded = 0;
let skipped = 0;

for (const file of files) {
  const filePath = join(srcFolder, file);
  const { size } = await stat(filePath);
  const sizeMB = size / 1024 / 1024;
  // Include extension so 1.jpeg and 1.png become distinct public_ids
  const stem = basename(file, extname(file));
  const ext = extname(file).slice(1).toLowerCase();
  const name = `${stem}_${ext}`;

  process.stdout.write(`  ${file} (${sizeMB.toFixed(1)} MB) → `);

  try {
    const buf = await compressBuffer(filePath);
    const compMB = buf.byteLength / 1024 / 1024;

    if (compMB > MAX_MB) {
      // Try again at lower quality
      const buf2 = await sharp(filePath)
        .rotate()
        .resize(1920, 1920, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 70, mozjpeg: true })
        .toBuffer();
      const comp2MB = buf2.byteLength / 1024 / 1024;
      process.stdout.write(`re-compressed ${comp2MB.toFixed(1)} MB → `);
      const r = await uploadBuffer(buf2, name);
      console.log(`uploaded ✓ (${r.public_id})`);
    } else {
      const r = await uploadBuffer(buf, name);
      console.log(`${compMB.toFixed(1)} MB → uploaded ✓ (${r.public_id})`);
    }
    uploaded++;
  } catch (err) {
    if (err.http_code === 400 && String(err.message).includes("already exists")) {
      console.log("already exists, skipped");
      skipped++;
    } else {
      console.error(`ERROR: ${err.message}`);
    }
  }
}

console.log(`\nDone. ${uploaded} uploaded, ${skipped} skipped (already exist).`);
console.log("Run  npm run sync-photos  to refresh programPhotosData.json.");
