import { useState } from "react";
import { Images } from "lucide-react";
import { cldImage } from "@/lib/cloudinary";
import PhotoLightbox from "@/pages/programs/components/PhotoLightbox";

const PREVIEW = 9;

const markLoaded = (event) => {
  event.currentTarget.dataset.loaded = "";
};

const tileClass = (index) =>
  index === 0
    ? "col-span-2 aspect-4/3 sm:row-span-2 sm:aspect-auto"
    : "aspect-4/3";

const NewsGallery = ({ photos, title }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  if (!photos?.length) return null;

  const visible = showAll ? photos : photos.slice(0, PREVIEW);

  return (
    <div className="mt-10">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xl font-extrabold text-secondary sm:text-2xl">
          معرض الصور
        </h2>
        <span className="rounded-full bg-base-200 px-3 py-1 text-sm font-bold text-secondary/70">
          {photos.length} صورة
        </span>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((photo, index) => (
          <li key={`${photo.id}-${photo.version}`} className={tileClass(index)}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`عرض الصورة ${index + 1} من ${photos.length}`}
              className="group relative block size-full overflow-hidden rounded-box bg-base-200
                focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
            >
              <img
                {...cldImage(photo, "thumb")}
                sizes={
                  index === 0
                    ? "(min-width: 1024px) 36rem, (min-width: 640px) 66vw, 100vw"
                    : "(min-width: 1024px) 18rem, (min-width: 640px) 33vw, 50vw"
                }
                alt={`${title} – صورة ${index + 1}`}
                loading="lazy"
                decoding="async"
                onLoad={markLoaded}
                className="absolute inset-0 size-full object-cover opacity-0 transition-[opacity,scale]
                  duration-500 ease-out group-hover:scale-105 data-loaded:opacity-100
                  motion-reduce:transition-none"
              />
            </button>
          </li>
        ))}
      </ul>

      {!showAll && photos.length > PREVIEW && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="btn btn-outline mt-6 rounded-full border-secondary/25 px-6 text-secondary
            hover:border-primary hover:bg-primary hover:text-primary-content"
        >
          <Images className="size-4" aria-hidden="true" />
          عرض كل الصور ({photos.length})
        </button>
      )}

      <PhotoLightbox
        photos={photos}
        index={openIndex}
        title={title}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
};

export default NewsGallery;
