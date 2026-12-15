import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, MonitorPlay, Smartphone, X } from "lucide-react";
import CoverflowSlider from "@/componets/slider/CoverflowSlider";
import SocialIcon from "@/componets/ui/SocialIcon";
import { cn } from "@/lib/utils";
import {
  TODAY_SLIDER_ARIA_LABEL,
  TODAY_SLIDER_GHOST_LINES,
  TODAY_SLIDER_INITIAL_INDEX,
  TODAY_SLIDER_TITLE,
  VIDEO_KIND_LABEL,
  YOUTUBE_CHANNEL_LABEL,
  YOUTUBE_CHANNEL_URL,
  YOUTUBE_WATCH_LABEL,
  todaySliderItems,
} from "@/data/todaySlider";

const roundButton =
  "grid shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-30";

// RTL: "previous" sits on the right (start) and points right, like the carousel.
const PrevIcon = ArrowRight;
const NextIcon = ArrowLeft;

// Sizes are capped by the viewport height (minus the top bar and footer) so
// the whole player always fits on screen; md+ also leaves room for the side
// arrows.
//
// Wide videos: info footer under the video.
// Shorts: stacked below lg; from lg the info sits beside the video (like
// YouTube on desktop), which makes the modal wider and the video taller.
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

// Native <dialog> gives us focus trapping, Esc handling and inert background.
// Changing video remounts the iframe (keyed by id); closing unmounts it, which
// stops playback.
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
    // dir="ltr" so the page's RTL doesn't flip it into "49 / 11".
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
      // The backdrop and the empty space around the panel both close it.
      onClick={(event) =>
        (event.target === dialogRef.current || event.target === rowRef.current) && onClose()
      }
      onKeyDown={(event) => {
        // Mirrored for RTL: the left arrow key moves forward.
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
          {/* Top bar, kept off the video so it never covers YouTube's controls. */}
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
                // YouTube refuses embeds that arrive without a referrer (error 153).
                referrerPolicy="strict-origin-when-cross-origin"
                className={cn("block w-full", item.short ? "aspect-[9/16]" : "aspect-video")}
              />
            </motion.div>

            {/* Laid out by the panel's own width, not the window's, so a
                narrow Short stacks instead of squeezing the title. */}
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

const TodaySlider = () => {
  const reduceMotion = useReducedMotion();
  // Dark teal only; the toggle is hidden (light styling stays in CoverflowSlider).
  const dark = true;
  const [progress, setProgress] = useState(0.5);
  const [playingIndex, setPlayingIndex] = useState(null);
  const sliderRef = useRef(null);

  // Keep the carousel in step with the modal, so closing it lands on the
  // video that was just watched.
  const showVideo = (index) => {
    setPlayingIndex(index);
    sliderRef.current?.slideTo(index);
  };

  return (
    <section
      aria-label={TODAY_SLIDER_ARIA_LABEL}
      className={cn(
        "relative overflow-hidden py-14 transition-colors duration-500 sm:py-20",
        dark ? "brand-gradient text-white" : "bg-base-200 text-base-content",
      )}
    >
      {/* Ghost phrases drifting behind the cards. */}
      <motion.div
        aria-hidden="true"
        animate={{ x: reduceMotion ? 0 : (progress - 0.5) * 160 }}
        transition={{ type: "spring", stiffness: 60, damping: 20 }}
        className={cn(
          "pointer-events-none absolute inset-x-0 top-1/4 -z-0 select-none text-center text-7xl leading-tight font-extrabold whitespace-nowrap sm:text-8xl lg:text-9xl",
          dark ? "text-white/[0.07]" : "text-secondary/[0.07]",
        )}
      >
        {TODAY_SLIDER_GHOST_LINES.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </motion.div>

      <div className="container relative">
        <div className="relative flex flex-col items-center gap-5">
          <div
            aria-hidden="true"
            className={cn("h-1 w-40 overflow-hidden rounded-full", dark ? "bg-white/20" : "bg-secondary/15")}
          >
            <div
              className="h-full rounded-full bg-linear-to-l from-primary to-accent transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(progress, 0.06) * 100}%` }}
            />
          </div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl font-extrabold sm:text-5xl"
          >
            {TODAY_SLIDER_TITLE}
          </motion.h2>
        </div>
      </div>

      {/* Full-bleed so the tilted side cards run to the screen edges. */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="relative mt-8"
      >
        <CoverflowSlider
          items={todaySliderItems}
          initialIndex={TODAY_SLIDER_INITIAL_INDEX}
          dark={dark}
          onPlay={(item) => setPlayingIndex(todaySliderItems.indexOf(item))}
          onProgress={setProgress}
          swiperRef={sliderRef}
        />
      </motion.div>

      <div className="container relative mt-6 flex justify-center">
        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "btn rounded-full whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            dark
              ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
              : "btn-secondary",
          )}
        >
          <SocialIcon id="youtube" className="size-5" />
          {YOUTUBE_CHANNEL_LABEL}
        </a>
      </div>

      {playingIndex !== null && (
        <MediaDialog
          items={todaySliderItems}
          index={playingIndex}
          onChange={showVideo}
          onClose={() => setPlayingIndex(null)}
        />
      )}
    </section>
  );
};

export default TodaySlider;
