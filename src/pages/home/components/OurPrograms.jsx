import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import {
  OUR_PROGRAMS_PATH,
  PROGRAMS_INTRO,
  featuredSlugs,
  findProgram,
  programPath,
} from "@/data/ourPrograms";
import KindTag from "@/pages/programs/components/KindTag";

const featured = featuredSlugs.map(findProgram).filter(Boolean);

// Entrance animation: the shared `menu-item-in` keyframes (index.css), with no
// JS animation library on the home page's critical path.
const enter = "menu-item-in motion-reduce:animate-none";

// One panel of the showcase. Only the active panel is expanded: it shows the
// program's details and a link to its dialog. The others collapse to a title
// and open on hover, focus or tap.
const Panel = ({ item, index, active, onActivate }) => {
  const { group, program, details, cover } = item;
  const images = (details.images ?? []).slice(0, 3);

  return (
    <article
      onMouseEnter={onActivate}
      onFocusCapture={onActivate}
      className={`relative isolate overflow-hidden rounded-3xl bg-secondary
        transition-[flex-grow,height] duration-700 ease-out motion-reduce:transition-none
        lg:h-auto lg:basis-0 ${
          active ? "h-104 lg:grow-4" : "h-24 lg:grow"
        }`}
    >
      <img
        src={cover}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 -z-20 size-full object-cover transition-transform duration-700
          ease-out motion-reduce:transition-none ${active ? "scale-100" : "scale-110"}`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-colors duration-700 ${
          active
            ? "bg-linear-to-t from-secondary via-secondary/55 to-secondary/10"
            : "bg-secondary/70"
        }`}
      />

      {active ? (
        <div
          style={{ animationDelay: "150ms" }}
          className={`${enter} absolute inset-x-0 bottom-0 p-6 text-white sm:p-8`}
        >
          <KindTag kind={details.kind} className="mb-3 backdrop-blur-md" />
          <h3 className="text-2xl font-extrabold leading-snug sm:text-3xl">
            {program.name}
          </h3>
          {details.tagline && (
            <p className="mt-2 max-w-md text-base leading-relaxed text-white/85">
              {details.tagline}
            </p>
          )}
          {details.description && (
            <p className="mt-2 line-clamp-3 max-w-md text-sm leading-relaxed text-white/75">
              {details.description}
            </p>
          )}

          {images.length > 0 && (
            <ul className="mt-4 flex gap-2">
              {images.map((src) => (
                <li
                  key={src}
                  className="size-14 overflow-hidden rounded-xl border border-white/40"
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </li>
              ))}
            </ul>
          )}

          <Link
            to={programPath(group, program)}
            className="btn btn-primary mt-5 rounded-full px-6"
          >
            اكتشف البرنامج
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        // The whole collapsed panel is the button that opens it (tap / keyboard).
        <button
          type="button"
          onClick={onActivate}
          aria-label={`عرض ${program.name}`}
          className="absolute inset-0 flex items-center gap-4 px-6 text-white focus-visible:outline-none
            focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary/60 lg:flex-col
            lg:justify-center lg:px-2"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 text-sm font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-start text-lg font-bold leading-snug lg:text-center lg:[writing-mode:vertical-rl]">
            {program.name}
          </span>
        </button>
      )}
    </article>
  );
};

const Marafeqna = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative isolate overflow-hidden bg-secondary py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-br from-secondary via-secondary to-accent/30"
      />

      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className={`${enter} text-4xl font-bold sm:text-5xl`}>برامجنا</h2>
            <span className="mt-4 block h-1 w-16 rounded-full bg-primary" />
            <p
              style={{ animationDelay: "100ms" }}
              className={`${enter} mt-5 text-base leading-loose text-white/80 sm:text-lg`}
            >
              {PROGRAMS_INTRO}
            </p>
          </div>

          <Link
            to={OUR_PROGRAMS_PATH}
            className="btn btn-outline w-fit shrink-0 rounded-full border-white/60 px-6 text-white
              hover:border-primary hover:bg-primary hover:text-primary-content"
          >
            كل البرامج
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 flex flex-col gap-3 lg:h-136 lg:flex-row lg:gap-4">
          {featured.map((item, index) => (
            <Panel
              key={item.program.slug}
              item={item}
              index={index}
              active={index === activeIndex}
              onActivate={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marafeqna;
