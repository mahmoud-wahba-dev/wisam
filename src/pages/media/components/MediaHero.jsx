import { NavLink, Link } from "react-router";
import { Camera, Film } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Breadcrumbs from "@/componets/ui/Breadcrumbs";
import TiltedImageWall from "./TiltedImageWall";
import TiltedVideoWall from "./TiltedVideoWall";

const tabs = [
  { label: "الشواهد (صور)", to: "/media-center/photos", icon: Camera },
  { label: "المشاهد (فيديو)", to: "/media-center/videos", icon: Film },
];

const MediaHero = ({
  images,
  videos,
  breadcrumbLabel,
  title,
  subtitle,
  ctaLabel,
  ctaTo,
  ctaHref,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-secondary pt-36 pb-16 text-white sm:pt-44 sm:pb-20">
      {videos?.length ? <TiltedVideoWall videos={videos} /> : <TiltedImageWall images={images} />}

      <div className="container relative">
        <Breadcrumbs items={["المركز الإعلامي", breadcrumbLabel]} />

        <div
          role="tablist"
          className="mt-6 flex flex-wrap gap-2"
        >
          {tabs.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              role="tab"
              className={({ isActive }) =>
                `inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 pt-1 text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                }`
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-10 max-w-2xl sm:mt-14"
        >
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              {subtitle}
            </p>
          )}
          {(ctaTo || ctaHref) && (
            <div className="mt-8">
              {ctaTo ? (
                <Link
                  to={ctaTo}
                  className="btn btn-primary rounded-full border-none px-8 text-base"
                >
                  {ctaLabel}
                </Link>
              ) : (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-full border-none px-8 text-base"
                >
                  {ctaLabel}
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default MediaHero;
