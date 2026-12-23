import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "motion/react";

const COLUMN_COUNT = 6;
const MIN_PER_COLUMN = 5;
const DURATIONS = [46, 38, 52, 34, 44, 40];
const OFFSETS = ["0rem", "-6rem", "-2rem", "-9rem", "-4rem", "-7rem"];

/** Network / battery gate — same as the old iframe version. */
const canPlayVideo = () => {
  if (typeof navigator === "undefined") return false;
  const c = navigator.connection;
  if (c?.saveData) return false;
  return !/(^|-)2g$/.test(c?.effectiveType ?? "");
};

/**
 * Distribute `clips` across 6 columns so that:
 *  - each column shows a different first clip (no two neighbours start alike)
 *  - at the CSS-loop seam (the two copies are concatenated) adjacent tiles
 *    don't repeat the same clip.
 * With 12 clips and MIN_PER_COLUMN = 5, each column gets 5 unique clips.
 */
const buildColumns = (clips) => {
  if (!clips.length) return [];
  return Array.from({ length: COLUMN_COUNT }, (_, col) =>
    Array.from(
      { length: Math.max(MIN_PER_COLUMN, Math.ceil(clips.length / COLUMN_COUNT)) },
      (_, i) => clips[(col * 2 + i) % clips.length],
    ),
  );
};

// ---------------------------------------------------------------------------
// VideoTile — a single <video> element.
// All play/pause logic lives in a single IntersectionObserver per wall rather
// than one per tile (see TiltedVideoWall below).
// ---------------------------------------------------------------------------
const VideoTile = ({ clip }) => (
  <div className="relative aspect-[2/3] w-full shrink-0 overflow-hidden rounded-xl bg-white/5 shadow-2xl shadow-black/50">
    <video
      data-wall-video
      src={clip.src}
      poster={clip.poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      className="pointer-events-none size-full object-cover"
    />
  </div>
);

// ---------------------------------------------------------------------------
// TiltedVideoWall
// ---------------------------------------------------------------------------
const TiltedVideoWall = ({ clips }) => {
  const reduceMotion = useReducedMotion();
  const wallRef = useRef(null);
  const columns = useMemo(() => buildColumns(clips), [clips]);
  const allowPlay = !reduceMotion && canPlayVideo();

  // ── Play/pause management ───────────────────────────────────────────
  // One IO watches each <video> tile against the viewport:
  //   visible  → play (preload="none" means the first play also fetches)
  //   hidden   → pause + release memory by rewinding to 0
  // A second IO watches the wall itself: when the user scrolls past the
  // hero, every clip pauses regardless of per-tile visibility so the
  // scrolling columns don't burn CPU off-screen.
  // Page-visibility also pauses/resumes.
  useEffect(() => {
    if (!allowPlay) return;
    const wall = wallRef.current;
    if (!wall) return;

    const videos = /** @type {HTMLVideoElement[]} */ (
      [...wall.querySelectorAll("video[data-wall-video]")]
    );
    if (videos.length === 0) return;

    let wallInView = true;
    const visibleSet = new Set();

    const tryPlay = (/** @type {HTMLVideoElement} */ v) => {
      if (!wallInView || !visibleSet.has(v)) return;
      // play() returns a promise; ignore AbortError when pause() races it.
      v.play().catch(() => {});
    };

    const pause = (/** @type {HTMLVideoElement} */ v) => {
      v.pause();
    };

    // Per-tile observer (against viewport)
    const tileObs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = /** @type {HTMLVideoElement} */ (e.target);
          if (e.isIntersecting) {
            visibleSet.add(v);
            tryPlay(v);
          } else {
            visibleSet.delete(v);
            pause(v);
          }
        }
      },
      { rootMargin: "200px 0px" },
    );

    videos.forEach((v) => tileObs.observe(v));

    // Wall-level observer (pauses everything when scrolled away)
    const wallObs = new IntersectionObserver(
      ([entry]) => {
        wallInView = entry.isIntersecting;
        if (wallInView) {
          visibleSet.forEach(tryPlay);
        } else {
          videos.forEach(pause);
        }
      },
      { threshold: 0 },
    );
    wallObs.observe(wall);

    // Page visibility
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        visibleSet.forEach(tryPlay);
      } else {
        videos.forEach(pause);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      tileObs.disconnect();
      wallObs.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      videos.forEach(pause);
    };
  }, [allowPlay]);

  return (
    <div
      ref={wallRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Flat tilt only — 3D perspective + many video decodes drops frames. */}
      <div
        className="absolute -inset-x-[15%] -inset-y-[30%] flex justify-center gap-3 sm:gap-4"
        style={{ transform: "rotateZ(-10deg)", transformOrigin: "70% 50%" }}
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
              {[...column, ...column].map((clip, i) => (
                <VideoTile key={`${clip.id}-${i}`} clip={clip} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-l from-secondary/95 via-secondary/70 to-secondary/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-transparent to-secondary/80" />
    </div>
  );
};

export default TiltedVideoWall;
