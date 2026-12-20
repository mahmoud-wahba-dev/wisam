import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, MonitorPlay, Smartphone, X } from "lucide-react";
import SocialIcon from "@/componets/ui/SocialIcon";
import { cn } from "@/lib/utils";
import { VIDEO_KIND_LABEL, YOUTUBE_WATCH_LABEL } from "@/data/todaySlider";

const roundButton =
  "grid shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-30";

const PrevIcon = ArrowRight;
const NextIcon = ArrowLeft;

const LAYOUT = {
  wide: {
    panel:
      "w-[min(calc(100vw_-_2rem),1120px,calc((100dvh_-_15rem)*16/9))] md:w-[min(calc(100vw_-_12rem),1120px,calc((100dvh_-_14rem)*16/9))]",
    card: "",
    video: "",
    info: "",
  },
  short: {
    panel:
      "w-[min(calc(100vw_-_2rem),400px,calc((100dvh_-_15rem)*9/16))] md:w-[min(calc(100vw_-_12rem),400px,calc((100dvh_-_14rem)*9/16))] lg:w-auto",
    card: "lg:flex",
    video: "lg:w-[min(460px,calc((100dvh_-_9rem)*9/16))] lg:shrink-0",
    info: "lg:flex lg:w-80 lg:flex-col lg:justify-between lg:p-6",
  },
};

const KindBadge = ({ short }) => {
  const Icon = short ? Smartphone : MonitorPlay;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-bold text-white">
      <Icon className="size-3.5" aria-hidden="true" />
      {short ? VIDEO_KIND_LABEL.short : VIDEO_KIND_LABEL.video}
    </span>
  );
};

const MediaDialog = ({ items, index, onChange, onClose }) => {
  const dialogRef = useRef(null);
  const rowRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const item = items[index];
  const layout = LAYOUT[item.short ? "short" : "wide"];
  const hasPrev = index > 0;
  const hasNext = index < items.length - 1;
  const prev = () => hasPrev && onChange(index - 1);
  const next = () => hasNext && onChange(index + 1);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog?.close();
    };
  }, []);

  const counter = (
    <p dir="ltr" aria-live="polite" className="text-sm font-bold tabular-nums text-white/70">
      <span className="text-white">{index + 1}</span> / {items.length}
    </p>
  );

  return (
    <dialog
      ref={dialogRef}
      aria-label={item.title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) =>
        (event.target === dialogRef.current || event.target === rowRef.current) && onClose()
      }
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") next();
        if (event.key === "ArrowRight") prev();
      }}
      className="m-auto max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <div ref={rowRef} className="flex items-center gap-5">
        <button
          type="button"
          onClick={prev}
          disabled={!hasPrev}
          aria-label="الفيديو السابق"
          className={cn(roundButton, "hidden size-12 md:grid")}
        >
          <PrevIcon className="size-5" aria-hidden="true" />
        </button>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={cn("transition-[width] duration-300", layout.panel)}
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                disabled={!hasPrev}
                aria-label="الفيديو السابق"
                className={cn(roundButton, "size-9 md:hidden")}
              >
                <PrevIcon className="size-4" aria-hidden="true" />
              </button>
              {counter}
              <button
                type="button"
                onClick={next}
                disabled={!hasNext}
                aria-label="الفيديو التالي"
                className={cn(roundButton, "size-9 md:hidden")}
              >
                <NextIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className={cn(roundButton, "size-10")}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className={cn(
              "overflow-hidden rounded-3xl bg-secondary shadow-2xl ring-1 ring-white/10",
              layout.card,
            )}
          >
            <motion.div
              key={item.youtubeId}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className={cn("bg-black", layout.video)}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={item.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className={cn("block w-full", item.short ? "aspect-[9/16]" : "aspect-video")}
              />
            </motion.div>

            <div className={cn("@container px-4 py-3.5 text-white", layout.info)}>
              <div className="flex h-full flex-col justify-between gap-3 @lg:flex-row @lg:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <KindBadge short={item.short} />
                    {item.category && (
                      <span className="text-xs font-bold text-primary">{item.category}</span>
                    )}
                  </div>
                  <h3
                    className={cn(
                      "mt-2 text-base leading-snug font-extrabold @lg:text-lg",
                      item.short ? "line-clamp-2 lg:line-clamp-6 lg:text-xl" : "line-clamp-2",
                    )}
                  >
                    {item.title}
                  </h3>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm w-full shrink-0 whitespace-nowrap rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 @lg:w-auto"
                >
                  <SocialIcon id="youtube" className="size-4" />
                  {YOUTUBE_WATCH_LABEL}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={next}
          disabled={!hasNext}
          aria-label="الفيديو التالي"
          className={cn(roundButton, "hidden size-12 md:grid")}
        >
          <NextIcon className="size-5" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
};

export default MediaDialog;
