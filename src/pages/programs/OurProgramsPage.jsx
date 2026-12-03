import { Link } from "react-router";
import { motion, MotionConfig } from "motion/react";
import { ChevronLeft } from "lucide-react";
import {
  PROGRAMS_INTRO,
  featuredPrograms,
  programPath,
  programs,
} from "@/data/ourPrograms";
import AboutHero from "@/pages/about/components/AboutHero";
import { reveal, stagger } from "@/pages/about/components/motion";
import ProgramPhotoCard from "./components/ProgramPhotoCard";
import ProgramsCta from "./components/ProgramsCta";
import SectionHeading from "./components/SectionHeading";
import { prefetchProgramPhotos } from "./programPhotos";

const TITLE = "برامجنا";

const ProgramRow = ({ program }) => (
  <motion.li variants={reveal}>
    <Link
      to={programPath(program)}
      // Start loading the program's photo list before the click lands.
      onPointerEnter={() => prefetchProgramPhotos(program)}
      onFocus={() => prefetchProgramPhotos(program)}
      className="group flex h-full items-center gap-4 rounded-box border border-base-300 bg-base-100 p-4
        shadow-sm shadow-secondary/5 transition-[border-color,box-shadow] duration-300
        hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none
        focus-visible:ring-4 focus-visible:ring-primary/40"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
        <program.icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="flex-1 text-base font-bold leading-relaxed text-secondary">
        {program.name}
      </span>
      <ChevronLeft
        className="size-4 shrink-0 text-secondary/40 transition-transform duration-300
          group-hover:-translate-x-1 group-hover:text-primary motion-reduce:transition-none"
        aria-hidden="true"
      />
    </Link>
  </motion.li>
);

const OurProgramsPage = () => (
  <MotionConfig reducedMotion="user">
    <AboutHero crumbs={[TITLE]} title={TITLE} />

    <section className="bg-base-200 pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl text-base leading-loose text-secondary/75 sm:text-lg"
        >
          {PROGRAMS_INTRO}
        </motion.p>

        <div className="mt-12">
          <SectionHeading title="البرامج الأساسية" />
          <motion.ul
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {featuredPrograms.map((program) => (
              <motion.li key={program.slug} variants={reveal}>
                <ProgramPhotoCard
                  program={program}
                  sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
                />
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-16">
          <SectionHeading
            title="كل برامجنا"
            subtitle="اختر البرنامج للتعرف عليه ومشاهدة صوره"
          />
          <motion.ul
            variants={stagger(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {programs.map((program) => (
              <ProgramRow key={program.slug} program={program} />
            ))}
          </motion.ul>
        </div>

        <div className="mt-14">
          <ProgramsCta />
        </div>
      </div>
    </section>
  </MotionConfig>
);

export default OurProgramsPage;
