/*
 * Photo albums in «ألبومات البرامج» that are not a program (trips, events,
 * short programs). Program albums come from src/data/ourPrograms.js.
 *
 * Each slug matches a folder in scripts/media-center-folders.mjs; the photos
 * come from programPhotosData.json (npm run sync-photos). An album with no
 * photos yet is hidden.
 */
export const mediaAlbums = [
  { slug: "mawahib", name: "برنامج مواهب" },
  { slug: "saat-marah", name: "برنامج ساعة مرح الترفيهي" },
  { slug: "tanawie", name: "برنامج تناويع – عائلة الفوزان" },
  { slug: "binaa-club", name: "نادي بناء الصيفي" },
  { slug: "eid-greeting", name: "معايدة وسام" },
  { slug: "hawtah-trip", name: "رحلة الحوطة" },
  { slug: "garage-trip", name: "رحلة ملاهي الكراج" },
  { slug: "monkey-land-trip", name: "رحلة ملاهي منكي لاند" },
  { slug: "mataf-trip", name: "رحلة مَطاف – الشرقية" },
  { slug: "al-sulaim-museum", name: "زيارة متحف آل سليم" },
];
