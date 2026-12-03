import { cldImage } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";
import { useProgramCover } from "../programPhotos";

const markLoaded = (event) => {
  event.currentTarget.dataset.loaded = "";
};

// A program's cover photo from Cloudinary, else its local placeholder. Nothing
// renders while the photo list loads, so the placeholder never flashes before
// the real photo. `priority` is for the photo at the top of a page.
const ProgramCover = ({ program, sizes, priority = false, className }) => {
  const cover = useProgramCover(program);
  if (cover === undefined || (!cover && !program.fallbackImage)) return null;

  const props = {
    alt: "",
    decoding: "async",
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : undefined,
    onLoad: markLoaded,
    className: cn(
      "opacity-0 transition-opacity duration-500 data-loaded:opacity-100 motion-reduce:transition-none",
      className,
    ),
  };

  return cover ? (
    <img {...cldImage(cover, "cover")} sizes={sizes} {...props} />
  ) : (
    <img src={program.fallbackImage} {...props} />
  );
};

export default ProgramCover;
