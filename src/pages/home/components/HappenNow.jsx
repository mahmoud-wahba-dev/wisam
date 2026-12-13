import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  MapPin,
  Palette,
  Sparkles,
  Wind,
  BookOpen,
  Cat,
} from "lucide-react";
import { programs } from "@/data/programs";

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

const EASE = [0.22, 1, 0.36, 1];

const HappenNow = () => {
  const reduceMotion = useReducedMotion();
  const [activeQuarter, setActiveQuarter] = useState(QUARTERS[0].id);
  const items = programs.filter((program) => program.quarter === activeQuarter);
  const [activeId, setActiveId] = useState(null);
  const active =
    items.find((item) => item.id === activeId) ?? items[0] ?? null;

  const selectQuarter = (id) => {
    setActiveQuarter(id);
    setActiveId(null);
  };

  return (
    <section
      id="program"
      className="relative isolate overflow-hidden bg-secondary py-16 text-white lg:py-24"
    >
      {active?.image && (
        <img
          src={active.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover opacity-40 transition-opacity duration-700 motion-reduce:transition-none"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-secondary/75"
      />

      <div className="container">
        <div className="mb-10">
          <h2 className="text-5xl font-bold">منجزاتنا</h2>
        </div>

        <div className="mb-10">
          <div
            role="tablist"
            aria-label="فترات المنجزات"
            className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur-md"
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
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-7 sm:text-base ${
                    isActive
                      ? "bg-primary text-primary-content shadow-lg shadow-black/20"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="quarter-panel"
          role="tabpanel"
          aria-labelledby={`quarter-tab-${activeQuarter}`}
        >
          {items.length === 0 ? (
            <p className="py-16 text-center text-lg text-white/80">
              لا توجد برامج في هذه الفترة حالياً.
            </p>
          ) : (
            <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)] lg:gap-10">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-4 shadow-xl shadow-black/20 backdrop-blur-xl sm:p-5">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                  {items.map((item) => {
                    const Icon = ICONS[item.id] ?? Sparkles;
                    const selected = item.id === active?.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setActiveId(item.id)}
                          aria-pressed={selected}
                          className={`flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-2xl border px-3 text-center transition-[background-color,border-color,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none ${
                            selected
                              ? "scale-[1.02] border-transparent bg-primary text-primary-content shadow-lg shadow-black/25"
                              : "border-white/35 bg-transparent text-white hover:bg-white/10"
                          }`}
                        >
                          <Icon className="size-7 sm:size-8" aria-hidden="true" />
                          <span className="text-sm font-bold leading-snug sm:text-base">
                            {item.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <AnimatePresence mode="wait">
                {active && (
                  <motion.article
                    key={active.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex flex-col justify-center rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl shadow-black/20 backdrop-blur-xl sm:p-8"
                  >
                    <h3 className="text-2xl font-extrabold leading-snug sm:text-3xl">
                      {active.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                      {active.description}
                    </p>
                    <ul className="mt-6 space-y-2 text-sm text-white/80">
                      {active.date && (
                        <li className="flex items-center gap-2">
                          <Calendar className="size-4 shrink-0" aria-hidden="true" />
                          {active.date}
                        </li>
                      )}
                      {active.location && (
                        <li className="flex items-center gap-2">
                          <MapPin className="size-4 shrink-0" aria-hidden="true" />
                          {active.location}
                        </li>
                      )}
                    </ul>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HappenNow;
