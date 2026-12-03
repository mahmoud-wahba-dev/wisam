import { DEFAULT_PARAMS, IMAGE_PRESETS } from "./imageSettings";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image`;

// Public IDs can contain spaces or Arabic (they come from file names), which
// would break a srcset; folders keep their slashes.
const encodeId = (id) => id.split("/").map(encodeURIComponent).join("/");

const photoUrl = ({ id, version }, width, ratio) => {
  const resize = ratio ? `c_fill,g_auto,ar_${ratio}` : "c_limit";
  return `${BASE}/upload/${DEFAULT_PARAMS},${resize},w_${width}/v${version}/${encodeId(id)}`;
};

/**
 * `src` and `srcSet` for an <img> of `photo`, with a preset from
 * imageSettings.js ("cover", "thumb" or "full"). The page adds `sizes`, the
 * width the photo takes in its layout. `src` (the smallest version) is only
 * for browsers without srcset.
 */
export const cldImage = (photo, preset) => {
  const { widths, ratio } = IMAGE_PRESETS[preset];
  return {
    src: photoUrl(photo, widths[0], ratio),
    srcSet: widths
      .map((width) => `${photoUrl(photo, width, ratio)} ${width}w`)
      .join(", "),
  };
};
