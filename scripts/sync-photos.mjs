/**
 * Fetches program photos from Cloudinary folders and writes
 * src/data/programPhotosData.json.
 *
 * Run after uploading photos:
 *   node --env-file=.env.local scripts/sync-photos.mjs
 *
 * Required in .env.local (never commit these):
 *   CLOUDINARY_CLOUD_NAME=jnkrl25f
 *   CLOUDINARY_API_KEY=<your key from Cloudinary > Settings > API Keys>
 *   CLOUDINARY_API_SECRET=<your secret>
 *
 * Cover: the first photo (alphabetically by filename) in each folder
 * is used as the cover card image. To control which photo is the cover,
 * rename it so it sorts first (e.g. prefix it with "00_").
 */

import { v2 as cloudinary } from "cloudinary";
import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { HERO_SLUG, MEDIA_FOLDERS } from "./media-center-folders.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../src/data/programPhotosData.json");

const REQUIRED = ["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"];
const missing = REQUIRED.filter((k) => !process.env[k]);
if (missing.length) {
  console.error("Missing in .env.local:", missing.join(", "));
  console.error("Add them and re-run:  node --env-file=.env.local scripts/sync-photos.mjs");
  process.exit(1);
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Map Cloudinary asset_folder → album slug. Several folders can share a slug:
// their photos are combined, in this order. The first photo of the first
// folder is the album's cover.
const FOLDERS = {
  "wissam/صور قادر": "qader",
  "wissam/صور نادي وسام الصيفي": "summer-club",
  "wissam/صور برنامج رواح": "rawah",
  "wissam/صور دروب مملكتي": "durub",
  "wissam/news/dawry-abtal-wissam": "champions-league",
  "wissam/news/nady-wissam-elramadany": "ramadan-club",
  "wissam/صور نادي مبادر الرمضاني": "mubadir",
  // Media center folders (scripts/media-center-folders.mjs), except the hero set.
  ...Object.fromEntries(
    MEDIA_FOLDERS.filter((f) => f.slug !== HERO_SLUG).map((f) => [f.cloud, f.slug]),
  ),
};

// Photos for the hero wall on /media-center/photos, written under "hero".
const HERO_FOLDERS = MEDIA_FOLDERS.filter((f) => f.slug === HERO_SLUG).map((f) => f.cloud);

const toPhoto = (r) => ({
  id: r.public_id,
  version: r.version,
  width: r.width,
  height: r.height,
  ...(r.context?.custom?.alt ? { alt: r.context.custom.alt } : {}),
});

async function fetchByFolder(folder) {
  const results = [];
  let nextCursor;
  do {
    let q = cloudinary.search
      .expression(`asset_folder="${folder}"`)
      .sort_by("public_id", "asc")
      .max_results(500)
      .with_field("context");
    if (nextCursor) q = q.next_cursor(nextCursor);
    const res = await q.execute();
    results.push(...res.resources);
    nextCursor = res.next_cursor;
  } while (nextCursor);
  return results;
}

console.log("Fetching from Cloudinary…");

const covers = {};
const byTag = Object.fromEntries(Object.values(FOLDERS).map((slug) => [slug, []]));
const hero = [];

// One failed folder must not wipe its photos from the site, so stop before
// writing anything.
let failed = false;

for (const [folder, slug] of Object.entries(FOLDERS)) {
  let resources;
  try {
    resources = await fetchByFolder(folder);
  } catch (err) {
    console.warn(`  folder "${folder}" — error: ${err.message}`);
    failed = true;
    continue;
  }

  byTag[slug].push(...resources.map(toPhoto));
  if (!covers[slug] && byTag[slug].length > 0) {
    covers[slug] = byTag[slug][0]; // first photo alphabetically = cover
  }
  console.log(`  ${folder} → ${slug}: ${resources.length} photo(s)`);
}

for (const folder of HERO_FOLDERS) {
  try {
    const resources = await fetchByFolder(folder);
    hero.push(...resources.map(toPhoto));
    console.log(`  ${folder} → hero: ${resources.length} photo(s)`);
  } catch (err) {
    console.warn(`  folder "${folder}" — error: ${err.message}`);
    failed = true;
  }
}

if (failed) {
  console.error("\nSome folders failed, so programPhotosData.json was not changed. Re-run to retry.");
  process.exit(1);
}

console.log(`  covers: ${Object.keys(covers).join(", ") || "(none)"}`);

writeFileSync(OUT, JSON.stringify({ covers, byTag, hero }, null, 2));
console.log(`\nWrote ${OUT}`);
console.log("Done — run npm run dev to see the photos.");
