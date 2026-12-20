import { useMemo } from "react";
import { useReducedMotion } from "motion/react";

const COLUMN_COUNT = 6;
const MIN_PER_COLUMN = 5;
const DURATIONS = [46, 38, 52, 34, 44, 40];
const OFFSETS = ["0rem", "-6rem", "-2rem", "-9rem", "-4rem", "-7rem"];

// Each column cycles through the images so it is always taller than the hero,
// otherwise the seamless loop would show a gap.
const buildColumns = (images) => {
  if (!images.length) return [];
  return Array.from({ length: COLUMN_COUNT }, (_, col) =>
    Array.from(
      { length: Math.max(MIN_PER_COLUMN, Math.ceil(images.length / COLUMN_COUNT)) },
      (_, i) => images[(col + i * COLUMN_COUNT) % images.length],
    ),
  );
};

const TiltedImageWall = ({ images }) => {
  const reduceMotion = useReducedMotion();
  const columns = useMemo(() => buildColumns(images), [images]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div
        className="absolute -inset-x-[15%] -inset-y-[30%] flex justify-center gap-3 sm:gap-4"
        style={{
          transform: "rotateZ(-10deg) rotateY(-12deg) rotateX(3deg)",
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
                    }
              }
            >
              {[...column, ...column].map((img, i) => (
                <div
                  key={i}
                  className="aspect-[2/3] w-full shrink-0 overflow-hidden rounded-xl bg-white/5 shadow-2xl shadow-black/50"
                >
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="(min-width: 1024px) 13rem, (min-width: 640px) 10rem, 8rem"
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="size-full object-cover"
                  />
                </div>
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

export default TiltedImageWall;
