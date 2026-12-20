/**
 * Shrink and upload every media center photo folder in one run, using the
 * map in media-center-folders.mjs. The originals stay untouched.
 *
 * Usage:
 *   npm run upload-media-center                       all folders
 *   npm run upload-media-center -- --only tanawie     one folder (by slug or
 *                                                     last part of its cloud
 *                                                     folder), to test first
 *   npm run upload-media-center -- --root "D:/photos" originals elsewhere
 *
 * Safe to re-run: photos already on Cloudinary are skipped.
 * Afterwards run  npm run sync-photos  so the site picks them up.
 */

import { existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join, resolve } from "path";
import { configureCloudinary, uploadFolder } from "./lib/upload-folder.mjs";
import { MEDIA_FOLDERS } from "./media-center-folders.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = resolve(__dirname, "../../wissam-originals/إنتقاء - صور");

const args = process.argv.slice(2);
const argValue = (flag) => {
  const i = args.indexOf(flag);
  return i === -1 ? undefined : args[i + 1];
};

const root = argValue("--root") ?? DEFAULT_ROOT;
const only = argValue("--only");

const folderKey = (f) => f.cloud.split("/").pop();

const folders = only
  ? MEDIA_FOLDERS.filter((f) => folderKey(f) === only || f.slug === only)
  : MEDIA_FOLDERS;

if (folders.length === 0) {
  console.error(`No folder matches "${only}". Options: ${MEDIA_FOLDERS.map(folderKey).join(", ")}`);
  process.exit(1);
}

const missing = folders.filter((f) => !existsSync(join(root, f.local)));
if (missing.length) {
  console.error(`Not found in "${root}":\n  ${missing.map((f) => f.local).join("\n  ")}`);
  process.exit(1);
}

configureCloudinary();

const totals = { uploaded: 0, skipped: 0, failed: 0 };
for (const f of folders) {
  const result = await uploadFolder({
    srcFolder: join(root, f.local),
    cloudFolder: f.cloud,
    idPrefix: folderKey(f),
  });
  for (const k of Object.keys(totals)) totals[k] += result[k];
}

console.log(
  `\nDone. ${totals.uploaded} uploaded, ${totals.skipped} skipped (already exist), ${totals.failed} failed.`,
);
if (totals.failed) {
  console.log("Re-run the same command to retry the failed ones.");
  process.exitCode = 1;
}
console.log("Next: npm run sync-photos");
