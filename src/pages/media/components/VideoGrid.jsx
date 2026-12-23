import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Smartphone, MonitorPlay } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { todaySliderItems, VIDEO_KIND_LABEL } from "@/data/todaySlider";
import MediaDialog from "./MediaDialog";

const PAGE_SIZE = 12;

const ALL = "__all__";
const FILTERS = [
  { key: ALL, label: "الكل" },
  { key: "video", label: VIDEO_KIND_LABEL.video },
  { key: "short", label: VIDEO_KIND_LABEL.short },
];

const chipClass = (active) =>
  `shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition-all
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
    active
      ? "bg-primary text-white shadow-lg shadow-primary/30"
      : "bg-secondary/10 text-secondary/70 hover:bg-secondary/20 hover:text-secondary"
  }`;

const VideoCard = ({ item, onClick }) => {
  const Icon = item.short ? Smartphone : MonitorPlay;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className="group block w-full overflow-hidden rounded-2xl bg-white text-start shadow-md transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full bg-primary/90 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play className="size-5 fill-current" aria-hidden="true" />
          </span>
        </span>
        <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          <Icon className="size-3.5" aria-hidden="true" />
          {item.badge}
        </span>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 text-base font-bold text-secondary">{item.title}</h3>
        {item.category && (
          <p className="mt-1 text-xs font-bold text-primary">{item.category}</p>
        )}
      </div>
    </button>
  );
};

const VideoGrid = () => {
  const [filter, setFilter] = useState(ALL);
  const [page, setPage] = useState(1);
  const [playingIndex, setPlayingIndex] = useState(null);
  const sentinelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const changeFilter = (key) => {
    setFilter(key);
    setPage(1);
  };

  const filtered =
    filter === ALL
      ? todaySliderItems
      : todaySliderItems.filter((v) => (filter === "short") === v.short);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const loadMore = useCallback(() => {
    if (hasMore) setPage((p) => p + 1);
  }, [hasMore]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  const openVideo = (item) => {
    setPlayingIndex(filtered.indexOf(item));
  };

  return (
    <section className="bg-base-200 py-16 sm:py-20">
      <div className="container">
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-3xl font-extrabold text-secondary sm:text-4xl"
        >
          فيديوهات البرامج
        </motion.h2>

        <div
          role="group"
          aria-label="تصفية الفيديوهات"
          className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => changeFilter(key)}
              className={chipClass(filter === key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.08 }}
            >
              <VideoCard item={item} onClick={() => openVideo(item)} />
            </motion.div>
          ))}
        </div>

        {hasMore && <div ref={sentinelRef} className="h-1" aria-hidden="true" />}
      </div>

      {playingIndex !== null && (
        <MediaDialog
          items={filtered}
          index={playingIndex}
          onChange={setPlayingIndex}
          onClose={() => setPlayingIndex(null)}
        />
      )}
    </section>
  );
};

export default VideoGrid;
