/**
 * Compress + upload images, write a JSON manifest of { id, version, width, height }.
 *
 * Usage (folder of images → one Cloudinary folder, public_id from filename):
 *   node --env-file=.env.local scripts/upload-manifest.mjs <local-folder> <cloudinary-folder> <out.json>
 *
 * Usage with rename map (JSON object: { "local-file.png": "english-slug" }):
 *   node --env-file=.env.local scripts/upload-manifest.mjs <local-folder> <cloudinary-folder> <out.json> <rename-map.json>
 */

import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { readdir, stat, writeFile, readFile } from "fs/promises";
import { extname, join, basename } from "path";

const MAX_MB = 9;
const MAX_PX = 2400;
const QUALITY = 85;

const [, , srcFolder, cloudFolder, outPath, renameMapPath] = process.argv;
if (!srcFolder || !cloudFolder || !outPath) {
  console.error(
    "Usage: upload-manifest.mjs <local-folder> <cloudinary-folder> <out.json> [rename-map.json]",
  );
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

const renameMap = renameMapPath
  ? JSON.parse(await readFile(renameMapPath, "utf8"))
  : null;

async function compressBuffer(filePath) {
  const img = sharp(filePath).rotate();
  const meta = await img.metadata();
  const longest = Math.max(meta.width ?? 0, meta.height ?? 0);

  let pipeline = img;
  if (longest > MAX_PX) {
    pipeline = pipeline.resize(
      meta.width > meta.height ? MAX_PX : null,
      meta.height >= meta.width ? MAX_PX : null,
      { fit: "inside", withoutEnlargement: true },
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
        overwrite: true,
        resource_type: "image",
      },
      (err, result) => (err ? reject(err) : resolve(result)),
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

console.log(`Found ${files.length} image(s) → "${cloudFolder}"\n`);

const photos = [];

for (const file of files) {
  const filePath = join(srcFolder, file);
  const { size } = await stat(filePath);
  const sizeMB = size / 1024 / 1024;

  let publicId;
  if (renameMap) {
    publicId = renameMap[file];
    if (!publicId) {
      console.error(`  ${file} — no rename map entry, skipped`);
      continue;
    }
  } else {
    const stem = basename(file, extname(file));
    const ext = extname(file).slice(1).toLowerCase();
    publicId = `${stem}_${ext}`;
  }

  process.stdout.write(`  ${file} (${sizeMB.toFixed(1)} MB) → ${publicId} … `);

  try {
    let buf = await compressBuffer(filePath);
    if (buf.byteLength / 1024 / 1024 > MAX_MB) {
      buf = await sharp(filePath)
        .rotate()
        .resize(1920, 1920, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 70, mozjpeg: true })
        .toBuffer();
    }
    const r = await uploadBuffer(buf, publicId);
    const photo = {
      id: r.public_id,
      version: r.version,
      width: r.width,
      height: r.height,
    };
    photos.push(photo);
    console.log(`✓ v${r.version} ${r.width}×${r.height}`);
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
  }
}

await writeFile(outPath, JSON.stringify(photos, null, 2) + "\n", "utf8");
console.log(`\nWrote ${photos.length} entries → ${outPath}`);
