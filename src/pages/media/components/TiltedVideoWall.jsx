import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const COLUMN_COUNT = 6;
const MIN_PER_COLUMN = 5;
const DURATIONS = [46, 38, 52, 34, 44, 40];
const OFFSETS = ["0rem", "-6rem", "-2rem", "-9rem", "-4rem", "-7rem"];
// Three players is enough for motion on the wall without stalling scroll.
const MAX_PLAYERS = 3;
const START_RATIO = 0.2;
const STOP_RATIO = 0.05;
const START_STAGGER_MS = 180;

const PlayerPoolContext = createContext(null);

const canUseVideoNetwork = () => {
  if (typeof navigator === "undefined") return false;
  const connection = navigator.connection;
  if (connection?.saveData) return false;
  return !/(^|-)2g$/.test(connection?.effectiveType ?? "");
};

const embedSrc = (id) => {
  const origin = typeof window === "undefined" ? "" : `&origin=${encodeURIComponent(window.location.origin)}`;
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1${origin}`;
};

const commandPlayer = (iframe, func) => {
  iframe.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
};

// Each column cycles through the videos so it is always taller than the hero,
// otherwise the seamless loop would show a gap.
const buildColumns = (videos) => {
  if (!videos.length) return [];
  return Array.from({ length: COLUMN_COUNT }, (_, col) =>
    Array.from(
      { length: Math.max(MIN_PER_COLUMN, Math.ceil(videos.length / COLUMN_COUNT)) },
      (_, i) => videos[(col + i * COLUMN_COUNT) % videos.length],
    ),
  );
};

const createPlayerPool = (max) => {
  let used = 0;
  let started = 0;
  const waiters = new Set();

  const notify = () => {
    waiters.forEach((fn) => fn());
  };

  return {
    acquire() {
      if (used >= max) return -1;
      used += 1;
      const order = started;
      started += 1;
      return order;
    },
    release() {
      used = Math.max(0, used - 1);
      notify();
    },
    subscribe(fn) {
      waiters.add(fn);
      return () => waiters.delete(fn);
    },
  };
};

const VideoTile = ({ video, allowPlay }) => {
  const tileRef = useRef(null);
  const iframeRef = useRef(null);
  const pool = useContext(PlayerPoolContext);
  const playingRef = useRef(false);
  const visibleRef = useRef(false);
  const startTimerRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const nudge = () => {
      const iframe = iframeRef.current;
      if (!iframe) return;
      commandPlayer(iframe, "mute");
      commandPlayer(iframe, "playVideo");
    };
    const timers = [300, 1000, 2200].map((ms) => window.setTimeout(nudge, ms));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [playing]);

  useEffect(() => {
    const tile = tileRef.current;
    if (!tile || !allowPlay || !pool || video.short || !("IntersectionObserver" in window)) {
      return;
    }

    const stop = () => {
      window.clearTimeout(startTimerRef.current);
      if (!playingRef.current) return;
      playingRef.current = false;
      setPlaying(false);
      setReady(false);
      pool.release();
    };

    const tryPlay = () => {
      if (!visibleRef.current || playingRef.current) return;
      const order = pool.acquire();
      if (order < 0) return;
      playingRef.current = true;
      startTimerRef.current = window.setTimeout(() => setPlaying(true), order * START_STAGGER_MS);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio;
        if (ratio >= START_RATIO) visibleRef.current = true;
        else if (ratio <= STOP_RATIO) visibleRef.current = false;

        if (visibleRef.current) tryPlay();
        else stop();
      },
      { threshold: [0, STOP_RATIO, START_RATIO, 0.5, 1] },
    );

    observer.observe(tile);
    const unsubscribe = pool.subscribe(tryPlay);

    return () => {
      observer.disconnect();
      unsubscribe();
      stop();
    };
  }, [allowPlay, pool, video.short]);

  return (
    <div
      ref={tileRef}
      className="relative aspect-[2/3] w-full shrink-0 overflow-hidden rounded-xl bg-white/5 shadow-2xl shadow-black/50"
    >
      <img
        src={video.thumb}
        alt=""
        loading="eager"
        decoding="async"
        draggable={false}
        className="size-full object-cover"
      />
      {playing && (
        <iframe
          ref={iframeRef}
          src={embedSrc(video.id)}
          title=""
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setReady(true)}
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 h-[130%] w-[346%] max-w-none -translate-x-1/2 -translate-y-1/2 border-0 transition-opacity duration-200",
            ready ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
};

const TiltedVideoWall = ({ videos }) => {
  const reduceMotion = useReducedMotion();
  const pool = useMemo(() => createPlayerPool(MAX_PLAYERS), []);
  const columns = useMemo(() => buildColumns(videos), [videos]);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === "undefined" || document.visibilityState === "visible",
  );
  const allowPlay = !reduceMotion && pageVisible && canUseVideoNetwork();

  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const hosts = ["https://www.youtube-nocookie.com", "https://i.ytimg.com"];
    const links = hosts.map((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((link) => link.remove());
  }, []);

  return (
    <PlayerPoolContext.Provider value={pool}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Flat tilt: 3D perspective plus YouTube iframes drops frames while the columns scroll. */}
        <div
          className="absolute -inset-x-[15%] -inset-y-[30%] flex justify-center gap-3 sm:gap-4"
          style={{
            transform: "rotateZ(-10deg)",
            transformOrigin: "70% 50%",
          }}
        >
          {columns.map((column, ci) => (
            <div
              key={ci}
              className="flex w-32 shrink-0 flex-col gap-4 sm:w-40 lg:w-52"
              style={{ marginTop: OFFSETS[ci] }}
            >
              <div
                className="flex flex-col gap-4"
                style={
                  reduceMotion
                    ? undefined
                    : {
                        animation: `scroll-col ${DURATIONS[ci]}s linear infinite`,
                        animationDirection: ci % 2 === 0 ? "normal" : "reverse",
                        willChange: "transform",
                      }
                }
              >
                {[...column, ...column].map((video, i) => (
                  <VideoTile
                    key={`${video.id}-${i}`}
                    video={video}
                    allowPlay={allowPlay}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-l from-secondary/95 via-secondary/70 to-secondary/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-transparent to-secondary/80" />
      </div>
    </PlayerPoolContext.Provider>
  );
};

export default TiltedVideoWall;
