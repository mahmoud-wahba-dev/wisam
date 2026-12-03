import data from "@/data/programPhotosData.json";

/**
 * Returns { photos } for a program. Populated by running:
 *   node --env-file=.env.local scripts/sync-photos.mjs
 *
 * Photos are bundled at build time — no runtime Cloudinary API call.
 */
export const useProgramPhotos = (program) => ({
  photos: data.byTag[program.slug] ?? [],
});

/**
 * The cover photo for a program card/page, or null when none is tagged
 * wissam-cover. Falls back to the first gallery photo if available.
 */
export const useProgramCover = (program) =>
  data.covers[program.slug] ?? data.byTag[program.slug]?.[0] ?? null;

/** No-op: photos are bundled, nothing to prefetch. */
export const prefetchProgramPhotos = () => {};
