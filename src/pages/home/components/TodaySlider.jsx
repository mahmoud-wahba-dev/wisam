import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import CoverflowSlider from "@/componets/slider/CoverflowSlider";
import { cn } from "@/lib/utils";
import {
  TODAY_SLIDER_ARIA_LABEL,
  TODAY_SLIDER_GHOST_LINES,
  TODAY_SLIDER_INITIAL_INDEX,
  TODAY_SLIDER_TITLE,
  todaySliderItems,
} from "@/data/todaySlider";

// Native <dialog> gives us focus trapping, Esc handling and inert background.
const MediaDialog = ({ item, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={item.title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto w-[min(92vw,960px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="overflow-hidden rounded-3xl bg-secondary shadow-2xl"
      >
        <div className="relative bg-black">
          {item.video ? (
            <video
              src={item.video}
              poster={item.image}
              controls
              autoPlay
              playsInline
              className="max-h-[70vh] w-full object-contain"
            />
          ) : (
            <img
              src={item.image}
              alt={item.title}
              className="max-h-[70vh] w-full object-contain"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="absolute top-3 end-3 grid size-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-5 text-white">
          <p className="text-sm font-bold text-primary">{item.category}</p>
          <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">{item.title}</h3>
        </div>
      </motion.div>
    </dialog>
  );
};

const TodaySlider = () => {
  const reduceMotion = useReducedMotion();
  // Dark teal only; the toggle is hidden (light styling stays in CoverflowSlider).
  const dark = true;
  const [progress, setProgress] = useState(0.5);
  const [playing, setPlaying] = useState(null);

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
          onPlay={setPlaying}
          onProgress={setProgress}
        />
      </motion.div>

      {playing && <MediaDialog item={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
};

export default TodaySlider;
