import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Zoom } from "swiper/modules";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "swiper/css/zoom";
import { cldImage } from "@/lib/cloudinary";

const navButton = `absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full
  bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25
  focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-30 sm:grid`;

const Viewer = ({ photos, index, title, onClose }) => {
  const swiperRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(index);

  return (
    <>
      <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
        <p className="min-w-14 text-sm tabular-nums text-white/70">
          {current + 1} / {photos.length}
        </p>
        <p className="flex-1 truncate text-center text-sm font-bold">{title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="btn btn-circle btn-sm border-0 bg-white/10 text-white hover:bg-white/25"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 pb-4">
        <Swiper
          dir="rtl"
          modules={[Keyboard, Zoom, A11y]}
          initialSlide={index}
          keyboard={{ enabled: true }}
          zoom={{ maxRatio: 3 }}
          spaceBetween={16}
          speed={reduceMotion ? 0 : 350}
          lazyPreloadPrevNext={1}
          a11y={{
            prevSlideMessage: "الصورة السابقة",
            nextSlideMessage: "الصورة التالية",
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setCurrent(swiper.activeIndex)}
          // A tap beside the photo (not on it) closes the viewer.
          onClick={(_, event) => {
            if (event.target.tagName !== "IMG") onClose();
          }}
          className="h-full"
        >
          {photos.map((photo, photoIndex) => (
            <SwiperSlide key={photo.id}>
              <div className="swiper-zoom-container">
                <img
                  {...cldImage(photo, "full")}
                  sizes="100vw"
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt ?? `${title} – صورة ${photoIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-auto"
                />
              </div>
              {/* Swiper removes this spinner once the photo has loaded. */}
              <div className="swiper-lazy-preloader swiper-lazy-preloader-white" />
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="الصورة السابقة"
          onClick={() => swiperRef.current?.slidePrev()}
          disabled={current === 0}
          className={`${navButton} start-4`}
        >
          <ChevronRight className="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="الصورة التالية"
          onClick={() => swiperRef.current?.slideNext()}
          disabled={current === photos.length - 1}
          className={`${navButton} end-4`}
        >
          <ChevronLeft className="size-6" aria-hidden="true" />
        </button>
      </div>
    </>
  );
};

/*
 * Full-screen photo viewer in a native <dialog> (Esc and the focus trap come
 * from the browser): swipe or arrow keys to move, double-tap or pinch to zoom.
 * `index` is the photo to open, or null when closed.
 */
const PhotoLightbox = ({ photos, index, title, onClose }) => {
  const dialogRef = useRef(null);
  // Swiper measures its container when it mounts, so the viewer only mounts
  // once the dialog is open and has a size.
  const [shown, setShown] = useState(false);
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      setShown(true);
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`صور ${title}`}
      onClose={() => {
        setShown(false);
        onClose();
      }}
      className="inset-0 m-0 size-full max-h-none max-w-none flex-col border-0 bg-black p-0
        text-white open:flex"
    >
      {open && shown && (
        <Viewer
          photos={photos}
          index={index}
          title={title}
          onClose={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  );
};

export default PhotoLightbox;
