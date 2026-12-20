/**
 * Shrink the photos in one local folder and upload them to Cloudinary.
 * For the media center folders, use upload-media-center.mjs instead: it
 * uploads all of them in one run.
 *
 * Usage:
 *   npm run upload-photos -- <folder-path> <cloudinary-folder> [id-prefix]
 *
 * Example:
 *   npm run upload-photos -- "D:/Photos/قادر" "wissam/صور قادر" qader-2027
 *
 * id-prefix (optional, Latin letters) goes in front of each photo's id. Give
 * one whenever the folder may share file names (DSC0001.jpg…) with photos
 * already on Cloudinary, or those photos are skipped as "already exists".
 *
 * Required in .env.local:
 *   CLOUDINARY_CLOUD_NAME=...
 *   CLOUDINARY_API_KEY=...
 *   CLOUDINARY_API_SECRET=...
 */

import { configureCloudinary, uploadFolder } from "./lib/upload-folder.mjs";

const [, , srcFolder, cloudFolder, idPrefix] = process.argv;
if (!srcFolder || !cloudFolder) {
  console.error("Usage: node compress-upload.mjs <local-folder> <cloudinary-folder> [id-prefix]");
  process.exit(1);
}

configureCloudinary();

const { uploaded, skipped, failed } = await uploadFolder({ srcFolder, cloudFolder, idPrefix });

console.log(`\nDone. ${uploaded} uploaded, ${skipped} skipped (already exist), ${failed} failed.`);
console.log("Run  npm run sync-photos  to refresh programPhotosData.json.");
if (failed) process.exitCode = 1;
