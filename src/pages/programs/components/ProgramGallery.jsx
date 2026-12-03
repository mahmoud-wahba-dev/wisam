import { useState } from "react";
import { motion } from "motion/react";
import { Clock, Images } from "lucide-react";
import { cldImage } from "@/lib/cloudinary";
import { reveal } from "@/pages/about/components/motion";
import { useProgramPhotos } from "../programPhotos";
import PhotoLightbox from "./PhotoLightbox";
import SectionHeading from "./SectionHeading";

// 9 photos fill whole rows at every width: the first tile takes 2x2 cells.
const PREVIEW = 9;

const markLoaded = (event) => {
  event.currentTarget.dataset.loaded = "";
};

const Note = ({ children }) => (
  <p className="mt-6 flex items-center gap-3 rounded-box bg-base-100 p-4 text-sm leading-relaxed text-secondary/70">
    <Clock className="size-5 shrink-0 text-accent" aria-hidden="true" />
    {children}
  </p>
);

const tileClass = (index) =>
  index === 0
    ? "col-span-2 aspect-4/3 sm:row-span-2 sm:aspect-auto"
    : "aspect-4/3";

const ProgramGallery = ({ program }) => {
  const result = useProgramPhotos(program);
  const [openIndex, setOpenIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const photos = result?.photos ?? [];

  // A program without a description already says its photos are coming.
  if (!program.description && photos.length === 0) return null;

  const visible = showAll ? photos : photos.slice(0, PREVIEW);

  let body;
  if (result === undefined) {
    body = (
      <ul aria-hidden="true" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: PREVIEW }, (_, index) => (
          <li
            key={index}
            className={`${tileClass(index)} animate-pulse rounded-box bg-base-300 motion-reduce:animate-none`}
          />
        ))}
      </ul>
    );
  } else if (result.error) {
    body = <Note>تعذر تحميل الصور حالياً، حاول مرة أخرى لاحقاً.</Note>;
  } else if (photos.length === 0) {
    body = <Note>سيتم إضافة صور البرنامج قريباً.</Note>;
  } else {
    body = (
      <>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo, index) => (
            <li key={photo.id} className={tileClass(index)}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`عرض الصورة ${index + 1} من ${photos.length}`}
                className="group relative block size-full overflow-hidden rounded-box bg-base-300
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              >
                <img
                  {...cldImage(photo, "thumb")}
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 36rem, (min-width: 640px) 66vw, 100vw"
                      : "(min-width: 1024px) 18rem, (min-width: 640px) 33vw, 50vw"
                  }
                  alt={photo.alt ?? `${program.name} – صورة ${index + 1}`}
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
          title={program.name}
          onClose={() => setOpenIndex(null)}
        />
      </>
    );
  }

  return (
    <motion.div
      id="gallery"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="mt-16 scroll-mt-28"
    >
      <div className="flex items-end justify-between gap-4">
        <SectionHeading title="صور من البرنامج" />
        {photos.length > 0 && (
          <span className="rounded-full bg-base-100 px-3 py-1 text-sm font-bold text-secondary/70">
            {photos.length} صورة
          </span>
        )}
      </div>
      {body}
    </motion.div>
  );
};

export default ProgramGallery;
