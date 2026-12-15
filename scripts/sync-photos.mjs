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

// Map Cloudinary asset_folder → program slug
const FOLDERS = {
  "wissam/صور قادر": "qader",
  "wissam/صور نادي وسام الصيفي": "summer-club",
  "wissam/صور برنامج رواح": "rawah",
  "wissam/صور دروب مملكتي": "durub",
  "wissam/news/dawry-abtal-wissam": "champions-league",
  "wissam/news/nady-wissam-elramadany": "ramadan-club",
  "wissam/صور نادي مبادر الرمضاني": "mubadir",
};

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
const byTag = {
  qader: [],
  "summer-club": [],
  rawah: [],
  durub: [],
  "champions-league": [],
  "ramadan-club": [],
  "mubadir": [],
};

for (const [folder, slug] of Object.entries(FOLDERS)) {
  let resources;
  try {
    resources = await fetchByFolder(folder);
  } catch (err) {
    console.warn(`  folder "${folder}" — error: ${err.message}`);
    continue;
  }

  byTag[slug] = resources.map(toPhoto);
  if (byTag[slug].length > 0) {
    covers[slug] = byTag[slug][0]; // first photo alphabetically = cover
  }
  console.log(`  ${folder}: ${byTag[slug].length} photo(s)`);
}

console.log(`  covers: ${Object.keys(covers).join(", ") || "(none)"}`);

writeFileSync(OUT, JSON.stringify({ covers, byTag }, null, 2));
console.log(`\nWrote ${OUT}`);
console.log("Done — run npm run dev to see the photos.");
