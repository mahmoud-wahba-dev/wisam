import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import CoverflowSlider from "@/componets/slider/CoverflowSlider";
import SocialIcon from "@/componets/ui/SocialIcon";
import { cn } from "@/lib/utils";
import MediaDialog from "@/pages/media/components/MediaDialog";
import {
  TODAY_SLIDER_ARIA_LABEL,
  TODAY_SLIDER_GHOST_LINES,
  TODAY_SLIDER_INITIAL_INDEX,
  TODAY_SLIDER_TITLE,
  YOUTUBE_CHANNEL_LABEL,
  YOUTUBE_CHANNEL_URL,
  todaySliderItems,
} from "@/data/todaySlider";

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
