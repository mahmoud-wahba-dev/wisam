/**
 * Shared by compress-upload.mjs and upload-media-center.mjs: shrinks every
 * photo in a local folder and uploads it to a Cloudinary folder.
 *
 * The free plan rejects images over 10 MB, and camera originals are often
 * 15-50 MB, so each photo is resized to 2400px on its longest edge first.
 * That is still sharp in the full-screen viewer. The originals on disk are
 * never changed.
 */

import { v2 as cloudinary } from "cloudinary";
import sharp from "sharp";
import { readdir, stat } from "fs/promises";
import { extname, join, basename } from "path";

const MAX_MB = 9; // stay safely below the 10 MB limit
const MAX_PX = 2400; // longest edge, plenty for web display
const QUALITY = 85; // JPEG quality; the fallback below drops to 70

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const REQUIRED = ["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];

/** Reads the credentials from .env.local; exits with a message if any is missing. */
export function configureCloudinary() {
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
}

const toJpeg = (filePath, maxPx, quality) =>
  sharp(filePath)
    .rotate() // auto-rotate from EXIF
    .resize(maxPx, maxPx, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toBuffer();

const uploadBuffer = (buf, publicId, cloudFolder) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        asset_folder: cloudFolder,
        overwrite: false,
        resource_type: "image",
      },
      (err, result) => (err ? reject(err) : resolve(result)),
    );
    stream.end(buf);
  });

/**
 * Uploads every image in `srcFolder` to the Cloudinary `cloudFolder`.
 *
 * `idPrefix` goes in front of each public_id ("hawtah-trip/DSC01210_jpg").
 * Camera file names repeat between trips, and without the prefix a photo
 * from a second folder would be skipped as "already exists".
 *
 * Returns { uploaded, skipped, failed }.
 */
const isScreenshot = (file) => file.startsWith("لقطة شاشة");

export async function uploadFolder({ srcFolder, cloudFolder, idPrefix }) {
  const images = (await readdir(srcFolder))
    .filter((f) => IMAGE_EXTS.has(extname(f).toLowerCase()))
    .sort();
  const files = [];
  const screenshots = [];
  for (const file of images) {
    if (isScreenshot(file)) screenshots.push(file);
    else files.push(file);
  }

  console.log(`\n"${srcFolder}" → "${cloudFolder}" (${files.length} photo(s))`);
  for (const file of screenshots) {
    console.log(`  ${file} → screenshot, skipped`);
  }

  let uploaded = 0;
  let skipped = images.length - files.length;
  let failed = 0;

  for (const file of files) {
    const filePath = join(srcFolder, file);
    const { size } = await stat(filePath);
    // Include the extension so 1.jpeg and 1.png become distinct public_ids.
    const stem = basename(file, extname(file));
    const ext = extname(file).slice(1).toLowerCase();
    const name = `${stem}_${ext}`;
    const publicId = idPrefix ? `${idPrefix}/${name}` : name;

    process.stdout.write(`  ${file} (${(size / 1024 / 1024).toFixed(1)} MB) → `);

    try {
      let buf = await toJpeg(filePath, MAX_PX, QUALITY);
      if (buf.byteLength / 1024 / 1024 > MAX_MB) {
        buf = await toJpeg(filePath, 1920, 70);
      }
      const r = await uploadBuffer(buf, publicId, cloudFolder);
      console.log(`${(buf.byteLength / 1024 / 1024).toFixed(1)} MB, uploaded ✓ (${r.public_id})`);
      uploaded++;
    } catch (err) {
      if (err.http_code === 400 && String(err.message).includes("already exists")) {
        console.log("already exists, skipped");
        skipped++;
      } else {
        console.error(`ERROR: ${err.message}`);
        failed++;
      }
    }
  }

  return { uploaded, skipped, failed };
}
