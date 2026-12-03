import { Link, useLocation } from "react-router";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, CircleCheck, Clock } from "lucide-react";
import Breadcrumbs from "@/componets/ui/Breadcrumbs";
import {
  OUR_PROGRAMS_PATH,
  featuredPrograms,
  findProgram,
} from "@/data/ourPrograms";
import { reveal, stagger } from "@/pages/about/components/motion";
import KindTag from "./components/KindTag";
import ProgramCover from "./components/ProgramCover";
import ProgramGallery from "./components/ProgramGallery";
import ProgramPhotoCard from "./components/ProgramPhotoCard";
import ProgramsCta from "./components/ProgramsCta";
import SectionHeading from "./components/SectionHeading";

const Hero = ({ program }) => (
  <section className="brand-gradient relative isolate flex min-h-[28rem] items-end overflow-hidden pt-36 pb-12 text-white sm:min-h-[36rem] sm:pb-16">
    <ProgramCover
      program={program}
      sizes="100vw"
      priority
      className="absolute inset-0 -z-20 size-full object-cover"
    />
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 bg-linear-to-t from-secondary via-secondary/60 to-secondary/25"
    />

    <motion.div
      className="container"
      variants={stagger()}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={reveal}>
        <Breadcrumbs items={["برامجنا", program.name]} />
      </motion.div>
      {program.kind && (
        <motion.div variants={reveal} className="mt-6">
          <KindTag kind={program.kind} solid />
        </motion.div>
      )}
      <motion.h1
        variants={reveal}
        className="mt-4 max-w-3xl text-4xl font-bold leading-snug sm:text-5xl lg:text-6xl"
      >
        {program.name}
      </motion.h1>
      {program.tagline && (
        <motion.p
          variants={reveal}
          className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85"
        >
          {program.tagline}
        </motion.p>
      )}
      <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/contact/contact-us"
          className="btn btn-primary whitespace-nowrap rounded-full px-6"
        >
          تواصل معنا للتسجيل
        </Link>
        <Link
          to={OUR_PROGRAMS_PATH}
          className="btn btn-outline whitespace-nowrap rounded-full border-white/60 px-6 text-white
            hover:border-primary hover:bg-primary hover:text-primary-content"
        >
          كل البرامج
        </Link>
      </motion.div>
    </motion.div>
  </section>
);

const About = ({ program }) => (
  <motion.div
    variants={reveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="max-w-3xl"
  >
    <SectionHeading title="عن البرنامج" />
    {program.description ? (
      <>
        {program.description.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-5 text-base leading-loose text-secondary/80 sm:text-lg"
          >
            {paragraph}
          </p>
        ))}
        {program.highlights && (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {program.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-box bg-base-100 p-4 text-base leading-relaxed text-secondary"
              >
                <CircleCheck
                  className="mt-0.5 size-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        )}
      </>
    ) : (
      <p className="mt-6 flex items-center gap-3 rounded-box bg-base-100 p-4 text-sm leading-relaxed text-secondary/70">
        <Clock className="size-5 shrink-0 text-accent" aria-hidden="true" />
        سيتم إضافة وصف البرنامج وصوره قريباً.
      </p>
    )}
  </motion.div>
);

const ProgramPage = () => {
  // Every /our-programs/<slug> route renders this page.
  const { pathname } = useLocation();
  const program = findProgram(decodeURIComponent(pathname.split("/")[2]));
  const others = featuredPrograms.filter((item) => item !== program).slice(0, 3);

  return (
    <MotionConfig reducedMotion="user">
      <Hero program={program} />

      <section className="bg-base-200 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <About program={program} />
          {/* Keyed so the "show all" state resets when moving to another program. */}
          <ProgramGallery key={program.slug} program={program} />

          <div className="mt-16">
            <ProgramsCta />
          </div>

          <div className="mt-16">
            <div className="flex items-end justify-between gap-4">
              <SectionHeading title="برامج أخرى" />
              <Link
                to={OUR_PROGRAMS_PATH}
                className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-accent
                  transition-colors hover:text-primary"
              >
                كل البرامج
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <motion.ul
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-6 grid gap-5 sm:grid-cols-3"
            >
              {others.map((item) => (
                <motion.li key={item.slug} variants={reveal}>
                  <ProgramPhotoCard
                    program={item}
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ProgramPage;
