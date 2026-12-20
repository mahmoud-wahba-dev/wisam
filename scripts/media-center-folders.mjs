/**
 * Where each media center photo folder goes. Read by upload-media-center.mjs
 * (local folder → Cloudinary folder) and by sync-photos.mjs (Cloudinary
 * folder → album on the site).
 *
 *   local   folder inside wissam-originals/إنتقاء - صور (only the photos
 *           directly in it are uploaded; a subfolder needs its own line)
 *   cloud   Cloudinary folder the photos are uploaded to
 *   slug    the album: a program slug from src/data/ourPrograms.js (photos
 *           join that program's album), a standalone album slug from
 *           src/data/mediaAlbums.js, or HERO_SLUG for the hero wall
 *
 * To add a folder later: add a line here (and, for a new standalone album,
 * its name in src/data/mediaAlbums.js), then run
 *   npm run upload-media-center
 *   npm run sync-photos
 *
 * Not uploaded for now: «الضيوف» and «جديد». Add them here to use them.
 */

export const HERO_SLUG = "hero";

export const MEDIA_FOLDERS = [
  // Hero wall on /media-center/photos.
  { local: "أفضل الصور", cloud: "wissam/media/hero", slug: HERO_SLUG },

  // Added to existing program albums.
  { local: "نادي قادر الصيفي", cloud: "wissam/media/qader-summer", slug: "qader" },
  { local: "نادي وسام الصيفي 1", cloud: "wissam/media/summer-club-1", slug: "summer-club" },
  { local: "نادي وسام الصيفي 1/المختارة", cloud: "wissam/media/summer-club-1-selected", slug: "summer-club" },
  { local: "دوري أبطال وسام", cloud: "wissam/media/champions-league", slug: "champions-league" },

  // Standalone albums (names in src/data/mediaAlbums.js).
  { local: "برنامج مواهب", cloud: "wissam/media/mawahib", slug: "mawahib" },
  { local: "برنامج ساعة مرح الترفيهي", cloud: "wissam/media/saat-marah", slug: "saat-marah" },
  { local: "برنامج تناويع - عائلة الفوزان", cloud: "wissam/media/tanawie", slug: "tanawie" },
  { local: "نادي بناء الصيفي", cloud: "wissam/media/binaa-club", slug: "binaa-club" },
  // The selected photos come first, so the album cover is one of them.
  { local: "معايدة وسام/الصورة المختارة", cloud: "wissam/media/eid-greeting-selected", slug: "eid-greeting" },
  { local: "معايدة وسام/أرشيف", cloud: "wissam/media/eid-greeting", slug: "eid-greeting" },
  { local: "رحلة الحوطة", cloud: "wissam/media/hawtah-trip", slug: "hawtah-trip" },
  { local: "رحلة ملاهي الكراج", cloud: "wissam/media/garage-trip", slug: "garage-trip" },
  { local: "رحلة ملاهي منكي لاند", cloud: "wissam/media/monkey-land-trip", slug: "monkey-land-trip" },
  { local: "رحلة مَطاف - الشرقية", cloud: "wissam/media/mataf-trip", slug: "mataf-trip" },
  { local: "زيارة متحف آل سليم", cloud: "wissam/media/al-sulaim-museum", slug: "al-sulaim-museum" },
];
