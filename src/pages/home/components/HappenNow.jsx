import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Cat,
  Palette,
  Sparkles,
  Wind,
} from "lucide-react";
import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";

const QUARTERS = [
  { id: 1, label: "الربع الأول" },
  { id: 2, label: "الربع الثاني" },
  { id: 3, label: "الربع الثالث" },
  { id: 4, label: "الربع الرابع" },
];

const ICONS = {
  "child-saturday": Sparkles,
  "wind-energy": Wind,
  "library-workshop": BookOpen,
  "cat-in-a-box": Cat,
  "craft-session": Palette,
};

// Organic squircle used by Ithra's مرافقنا tiles: white stroke idle, filled when active.
const FRAME_PATH =
  "M5 63C5 48.8013 5.00425 38.3535 6.08052 30.3483C7.14905 22.4007 9.24115 17.1609 13.201 13.201C17.1609 9.24115 22.4007 7.14905 30.3483 6.08052C38.3535 5.00425 48.8013 5 63 5H77C91.1987 5 101.646 5.00425 109.652 6.08052C117.599 7.14905 122.839 9.24115 126.799 13.201C130.759 17.1609 132.851 22.4007 133.919 30.3483C134.996 38.3535 135 48.8013 135 63V77C135 91.1987 134.996 101.646 133.919 109.652C132.851 117.599 130.759 122.839 126.799 126.799C122.839 130.759 117.599 132.851 109.652 133.919C101.646 134.996 91.1987 135 77 135H63C48.8013 135 38.3535 134.996 30.3483 133.919C22.4007 132.851 17.1609 130.759 13.201 126.799C9.24115 122.839 7.14905 117.599 6.08052 109.652C5.00425 101.646 5 91.1987 5 77V63Z";

const TileFrame = ({ active }) => (
  <svg
    viewBox="0 0 140 140"
    aria-hidden="true"
    className="pointer-events-none absolute -top-2 -start-[3px] size-[calc(100%+10px)] overflow-visible"
  >
    <path
      d={FRAME_PATH}
      stroke="currentColor"
      className="text-white group-hover:fill-primary group-hover:[stroke-width:6] group-focus-visible:fill-primary group-focus-visible:[stroke-width:6] motion-reduce:transition-none"
      style={{
        fill: active ? "var(--color-primary)" : "transparent",
        strokeWidth: active ? 6 : 4,
        transition: "fill 100ms ease-out, stroke-width 600ms ease-out",
      }}
    />
  </svg>
);

const HappenNow = () => {
  const reduceMotion = useReducedMotion();
  const [activeQuarter, setActiveQuarter] = useState(QUARTERS[0].id);
  const items = programs.filter((program) => program.quarter === activeQuarter);
  const [activeId, setActiveId] = useState(null);
  const active = items.find((item) => item.id === activeId) ?? items[0] ?? null;
  const fallbackImage = items[0]?.image ?? programs[0]?.image;

  const selectQuarter = (id) => {
    setActiveQuarter(id);
    setActiveId(null);
  };

  const activate = (id) => setActiveId(id);

  return (
    <section
      id="program"
      className="relative isolate flex min-h-[36rem] scroll-mt-24 items-center overflow-hidden py-16 text-white lg:min-h-[42rem] lg:py-20"
    >
      <div className="absolute inset-0 -z-20">
        {fallbackImage && (
          <img
            src={fallbackImage}
            alt=""
            aria-hidden="true"
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-[600ms] ease-out motion-reduce:transition-none",
              active ? "opacity-0" : "opacity-100",
            )}
          />
        )}
        {items.map((item) => (
          <img
            key={item.id}
            src={item.image}
            alt=""
            aria-hidden="true"
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-[600ms] ease-out motion-reduce:transition-none",
              item.id === active?.id ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      {/* Physical left wash, matching مرافقنا: dark on the photo side, clear toward the grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-1/2 bg-linear-to-r from-secondary via-secondary/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-secondary/25"
      />

      <div className="container relative z-10">
        <div className="w-full max-w-[34.375rem]">
          <motion.h2
            className="mb-6 text-4xl font-bold sm:text-5xl"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            منجزاتنا
          </motion.h2>

          <div
            role="tablist"
            aria-label="فترات المنجزات"
            className="mb-6 flex max-w-full gap-2 overflow-x-auto"
          >
            {QUARTERS.map(({ id, label }) => {
              const isActive = id === activeQuarter;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`quarter-tab-${id}`}
                  aria-selected={isActive}
                  aria-controls="quarter-panel"
                  onClick={() => selectQuarter(id)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none",
                    isActive
                      ? "bg-primary text-primary-content"
                      : "bg-white/10 text-white hover:bg-white/20",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div
            id="quarter-panel"
            role="tabpanel"
            aria-labelledby={`quarter-tab-${activeQuarter}`}
            className="w-fit max-w-full rounded-[2.5rem] md:rounded-[3.125rem] md:border md:border-transparent md:bg-white/10 md:p-8 md:backdrop-blur-[5px]"
          >
            {items.length === 0 ? (
              <p className="w-[min(100%,22rem)] py-16 text-center text-lg text-white/85">
                لا توجد برامج في هذه الفترة حالياً.
              </p>
            ) : (
              <ul
                className="grid gap-3 sm:gap-5 md:gap-7"
                style={{
                  gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, minmax(0, 8.4rem))`,
                }}
              >
                {items.map((item, index) => {
                  const Icon = ICONS[item.id] ?? Sparkles;
                  const selected = item.id === active?.id;
                  return (
                    <motion.li
                      key={`${activeQuarter}-${item.id}`}
                      initial={reduceMotion ? false : { scale: 0 }}
                      whileInView={reduceMotion ? undefined : { scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.8,
                        delay: index * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "top right" }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => activate(item.id)}
                        onFocus={() => activate(item.id)}
                        onClick={() => activate(item.id)}
                        aria-pressed={selected}
                        className={cn(
                          "group relative flex aspect-square w-full flex-col justify-between p-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:p-4",
                          selected ? "text-primary-content" : "text-white",
                        )}
                      >
                        <TileFrame active={selected} />
                        <Icon
                          className="relative z-10 size-7 sm:size-8"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <span className="relative z-10 text-xs font-bold leading-snug sm:text-sm md:text-base">
                          {item.title}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HappenNow;
