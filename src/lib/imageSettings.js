/*
 * All Cloudinary photo settings for the site. A change here applies to every
 * photo of that kind on the next visit. Nothing needs re-uploading, because
 * Cloudinary makes each version from your original the first time it is viewed.
 *
 * Free plan: every new version (one width of one photo) counts as one
 * transformation, once. 1,000 transformations use 1 of the 25 monthly credits,
 * so keep the width lists short.
 */

/*
 * Added to every photo:
 *   f_auto  the best format for each browser and photo. With q_auto that is
 *           WebP for most photos, and an optimised JPEG where WebP would blur
 *           fine colour detail (WebP keeps colour at half resolution). Forcing
 *           WebP with a fixed quality (f_auto,q_80) made those photos larger,
 *           not smaller. Upload photos as they are, with no converting.
 *   q_auto  the smallest file that still looks the same. Use q_auto:eco for
 *           smaller files or q_auto:best for sharper ones.
 */
export const DEFAULT_PARAMS = "f_auto,q_auto";

/*
 * One preset for each place photos appear:
 *   widths  the versions Cloudinary makes, in px. The browser downloads the
 *           smallest one that stays sharp at the size the photo is shown on
 *           that screen (twice as wide on retina screens). That is why there is
 *           no single width such as w_1200, and no dpr_auto.
 *   ratio   crops every photo to this shape, keeping its subject in frame
 *           (c_fill,g_auto). Without it the whole photo is kept and only scaled
 *           down, never up (c_limit).
 */
export const IMAGE_PRESETS = {
  // Program page hero, program cards and the home page showcase. CSS frames
  // these, so they are not cropped here.
  cover: { widths: [640, 960, 1280, 1920] },
  // Gallery grid on a program page.
  thumb: { widths: [400, 640, 960], ratio: "4:3" },
  // Full-screen photo viewer.
  full: { widths: [1280, 1920] },
  // Story timeline photo. The frame is tall, so Cloudinary crops to 4:5 and
  // keeps the people in view.
  story: { widths: [480, 760, 960], ratio: "4:5" },
  // Tall posters in the moving photo wall of the media center hero. The
  // posters are at most 208px wide, so two small widths are enough.
  poster: { widths: [240, 420], ratio: "2:3" },
};
