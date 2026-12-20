import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Users, Layers, UserCog, Clock, Coins, Star, Target } from "lucide-react";
import { NumberTicker } from "@/componets/ui/number-ticker";
import { achievements } from "@/data/achievements";
import { cn } from "@/lib/utils";

const STAT_CONFIG = [
  { key: "beneficiaries", label: "المستفيدون", unit: "مستفيد", Icon: Users },
  { key: "programs", label: "البرامج المنفذة", unit: "برامج", Icon: Layers },
  { key: "staff", label: "الكادر التنفيذي", unit: "كادراً", Icon: UserCog },
  { key: "hours", label: "ساعات التنفيذ", unit: "ساعة", Icon: Clock },
  { key: "cost", label: "التكلفة المالية", unit: "ريال", Icon: Coins },
];

const HappenNow = () => {
  const reduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const data = achievements[activeIdx];

  const selectQuarter = (idx) => setActiveIdx(idx);

  const onTabKeyDown = (e) => {
    const last = achievements.length - 1;
    const next = {
      ArrowLeft: Math.min(activeIdx + 1, last),
      ArrowRight: Math.max(activeIdx - 1, 0),
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectQuarter(next);
    document.getElementById(`quarter-tab-${next}`)?.focus();
  };

  return (
    <section
      id="program"
      className="brand-gradient relative scroll-mt-24 overflow-hidden py-16 text-white lg:py-24"
    >
      <div className="container">
        <motion.div
          className="mb-10 text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="mb-2 text-4xl font-bold sm:text-5xl">منجزاتنا</h2>
          <p className="text-lg text-white/60">إنجازات لعام 2026م</p>
        </motion.div>

        {/* Quarter timeline */}
        <div className="relative mx-auto mb-10 max-w-sm">
          <div
            aria-hidden="true"
            className="absolute inset-x-[16.67%] top-[31px] h-4 -translate-y-1/2 rounded-full border-2 border-white/35 bg-secondary/80"
          />
          <div
            aria-hidden="true"
            className="absolute start-[16.67%] top-[31px] h-4 -translate-y-1/2 rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{
              width: `${(activeIdx / (achievements.length - 1)) * 66.67}%`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-[16.67%] top-[31px] -translate-y-1/2 border-t-[3px] border-dotted border-secondary/55"
          />

          <div
            role="tablist"
            aria-label="المسار الزمني للمنجزات"
            onKeyDown={onTabKeyDown}
            className="relative grid grid-cols-3"
          >
            {achievements.map((q, index) => {
              const isActive = index === activeIdx;
              const isPast = index < activeIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  id={`quarter-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="quarter-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectQuarter(index)}
                  className="group flex flex-col items-center gap-2 rounded-box px-1 pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="grid h-[62px] place-items-center">
                    <span
                      className={cn(
                        "grid place-items-center rounded-full text-xs font-extrabold tabular-nums transition-all duration-300 ease-out motion-reduce:transition-none",
                        isActive
                          ? "size-[54px] border-4 border-white bg-primary text-secondary shadow-lg shadow-primary/40"
                          : isPast
                            ? cn(
                                "size-[30px] border-[3px] border-white/90",
                                index % 2 === 0
                                  ? "bg-primary text-secondary"
                                  : "bg-accent text-white",
                              )
                            : "size-[30px] border-[3px] border-white/40 bg-secondary text-white/85 group-hover:scale-110 group-hover:border-white",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          key={q.id}
                          aria-hidden="true"
                          initial={
                            reduceMotion ? false : { scale: 0, rotate: -72 }
                          }
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 18,
                          }}
                          className="grid place-items-center"
                        >
                          <Star
                            className="size-6 fill-secondary text-secondary"
                            strokeWidth={1.5}
                          />
                        </motion.span>
                      ) : (
                        <span className="block leading-none [text-box:trim-both_cap_alphabetic]">
                          {q.id}
                        </span>
                      )}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "text-xs font-bold whitespace-nowrap transition-colors duration-300 motion-reduce:transition-none sm:text-sm",
                      isActive
                        ? "text-primary"
                        : "text-white/70 group-hover:text-white",
                    )}
                  >
                    {q.quarter}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content panel */}
        <div
          id="quarter-panel"
          role="tabpanel"
          aria-labelledby={`quarter-tab-${activeIdx}`}
          className="mx-auto max-w-4xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Motto + months + description */}
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold text-primary sm:text-3xl">
                  {data.motto}
                </h3>
                <div className="mt-3 flex justify-center gap-2">
                  {data.months.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-white/30 bg-white/5 px-4 py-1 text-sm font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
                  {data.description}
                </p>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
                {STAT_CONFIG.map((stat, i) => {
                  const isLast = i === STAT_CONFIG.length - 1;
                  return (
                    <div
                      key={stat.key}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded-2xl bg-white/10 p-4 backdrop-blur-sm sm:gap-2 sm:p-5",
                        isLast && "col-span-2 lg:col-span-1",
                      )}
                    >
                      <div className="rounded-full bg-primary/20 p-2.5">
                        <stat.Icon
                          className="size-5 text-primary sm:size-6"
                          strokeWidth={1.6}
                        />
                      </div>
                      <NumberTicker
                        value={data.stats[stat.key]}
                        className="text-2xl font-extrabold text-primary sm:text-3xl"
                      />
                      <span className="text-xs text-white/70 sm:text-sm">
                        {stat.unit}
                      </span>
                      <span className="text-center text-[0.6875rem] font-medium text-white/50 sm:text-xs">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Notable programs */}
              <div className="mt-8 rounded-2xl bg-white/5 p-5 sm:mt-10 sm:p-6">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Target className="size-5 text-primary" strokeWidth={2} />
                  <h4 className="text-base font-bold sm:text-lg">
                    أبرز برامج {data.quarter}
                  </h4>
                </div>
                <ul className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {data.highlights.map((name) => (
                    <li key={name} className="flex items-center gap-2.5">
                      <span className="size-2 shrink-0 rounded-full bg-primary" />
                      <span className="text-sm text-white/85">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HappenNow;
