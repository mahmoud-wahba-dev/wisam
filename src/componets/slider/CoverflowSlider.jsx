import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectCoverflow, Keyboard } from "swiper/modules";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import "swiper/css/effect-coverflow";
import { cn } from "@/lib/utils";
import { LiftCard } from "@/componets/ui/3d-card";
import { MIRROR_LIFT } from "@/componets/ui/3d-card-lift";

// Past this many slides a row of dots overflows, so a "3 / 42" counter is shown instead.
const MAX_DOTS = 12;

const NavButton =({ label, onClick, disabled, dark, children }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    disabled={disabled}
    className={cn(
      "grid size-11 shrink-0 place-items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-30",
      dark
        ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
        : "border-secondary/20 bg-secondary/5 text-secondary hover:bg-secondary/10",
    )}
  >
    {children}
  </button>
);

/**
 * Coverflow carousel: the centred card is large, neighbours tilt back.
 * Clicking a side card centres it; clicking the centred card calls `onPlay`.
 *
 * @param {object[]} props.items        { id, title, caption, image, category?, badge? }
 * @param {number}   props.initialIndex slide centred on first render
 * @param {boolean}  props.dark         dark (teal) or light colouring
 * @param {(item) => void} props.onPlay open the media for an item
 * @param {(progress: number) => void} props.onProgress Swiper progress, 0..1
 * @param {{ current: object }} [props.swiperRef] receives the Swiper instance,
 *   so a parent can drive it (e.g. `slideTo`)
 */
const CoverflowSlider = ({
  items,
  initialIndex = 0,
  dark = true,
  onPlay,
  onProgress,
  onActiveChange,
  swiperRef: externalRef,
}) => {
  const swiperRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(initialIndex);
  const last = items.length - 1;

  return (
    <div>
      <Swiper
        dir="rtl"
        effect="coverflow"
        centeredSlides
        slidesPerView="auto"
        grabCursor
        keyboard={{ enabled: true }}
        initialSlide={initialIndex}
        speed={reduceMotion ? 0 : 600}
        coverflowEffect={{
          rotate: 12,
          stretch: 0,
          depth: 160,
          modifier: 1,
          slideShadows: false,
        }}
        modules={[EffectCoverflow, Keyboard, A11y]}
        a11y={{ slideRole: "group" }}
        onSwiper={(instance) => {
          swiperRef.current = instance;
          if (externalRef) externalRef.current = instance;
          onProgress?.(instance.progress);
        }}
        onProgress={(_, value) => onProgress?.(value)}
        onSlideChange={(instance) => {
          setActive(instance.activeIndex);
          onActiveChange?.(instance.activeIndex);
        }}
        // Room below the cards so the lifted card isn't clipped on hover.
        className="!pt-10 !pb-10"
      >
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <SwiperSlide
              key={item.id}
              className="group/slide !h-auto !w-[min(72vw,260px)] sm:!w-[300px] lg:!w-[340px]"
            >
              {/* Same lift as the hero cards, turned the other way for variety. */}
              <LiftCard
                as="button"
                type="button"
                lift={MIRROR_LIFT}
                onClick={() =>
                  isActive ? onPlay(item) : swiperRef.current?.slideTo(index)
                }
                aria-label={isActive ? `تشغيل: ${item.title}` : `الانتقال إلى: ${item.title}`}
                className={cn(
                  "text-start transition-[opacity,scale] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  isActive ? "scale-100 opacity-100" : "scale-[0.92] opacity-70",
                )}
                surfaceClassName={cn(
                  "block border p-2.5 shadow-xl transition-[transform,box-shadow,background-color]",
                  dark
                    ? "border-white/20 bg-white/10 shadow-black/30 backdrop-blur-md"
                    : "border-secondary/15 bg-base-100 shadow-secondary/15",
                )}
              >
                <span className="relative block aspect-[16/15] overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-secondary/60 via-transparent to-transparent"
                  />
                  {item.category && (
                    <span className="absolute top-3 end-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-content">
                      {item.category}
                    </span>
                  )}
                  {item.badge && (
                    <span className="absolute top-3 start-3 rounded-full border border-white/30 bg-black/45 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                      {item.badge}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 m-auto grid size-14 place-items-center rounded-full border border-white/50 bg-white/25 text-white backdrop-blur-md transition-transform duration-300 sm:size-16",
                      isActive && !reduceMotion && "group-hover/slide:scale-110",
                    )}
                  >
                    <Play className="size-6 fill-current" />
                  </span>
                </span>
                <span
                  className={cn(
                    "mt-3 block px-1 pb-1 text-center text-sm font-bold transition-colors duration-500",
                    isActive
                      ? dark
                        ? "text-white"
                        : "text-base-content"
                      : dark
                        ? "text-white/60"
                        : "text-base-content/60",
                  )}
                >
                  <span className="line-clamp-1">{item.caption}</span>
                </span>
              </LiftCard>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="flex items-center justify-center gap-4">
        <NavButton
          dark={dark}
          label="السابق"
          disabled={active <= 0}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </NavButton>

        {items.length > MAX_DOTS ? (
          <p
            aria-live="polite"
            className={cn(
              "min-w-20 text-center text-sm font-bold tabular-nums",
              dark ? "text-white/80" : "text-base-content/70",
            )}
          >
            <span className="sr-only">الشريحة </span>
            <span className={dark ? "text-white" : "text-base-content"}>{active + 1}</span>
            {" / "}
            {items.length}
          </p>
        ) : (
          <div className="flex items-center gap-2" role="group" aria-label="التنقل بين الشرائح">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`الشريحة ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => swiperRef.current?.slideTo(index)}
                className={cn(
                  "h-2 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  index === active
                    ? "w-7 bg-primary"
                    : cn("w-2", dark ? "bg-white/35 hover:bg-white/60" : "bg-secondary/25 hover:bg-secondary/50"),
                )}
              />
            ))}
          </div>
        )}

        <NavButton
          dark={dark}
          label="التالي"
          disabled={active >= last}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </NavButton>
      </div>
    </div>
  );
};

export default CoverflowSlider;
