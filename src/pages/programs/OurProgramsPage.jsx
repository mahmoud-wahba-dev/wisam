import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, ChevronLeft, Mail } from "lucide-react";
import {
  OUR_PROGRAMS_PATH,
  PROGRAMS_INTRO,
  featuredSlugs,
  findProgram,
  programGroups,
  programPath,
} from "@/data/ourPrograms";
import AboutHero from "@/pages/about/components/AboutHero";
import { reveal, stagger } from "@/pages/about/components/motion";
import KindTag from "./components/KindTag";
import ProgramDialog from "./components/ProgramDialog";

const TITLE = "برامجنا";

const featured = featuredSlugs.map(findProgram).filter(Boolean);

const cardId = (slug) => `program-${slug}`;
const groupId = (slug) => `group-${slug}`;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth-scrolls to an element without touching the URL (a plain #hash link
// would jump instantly and append the hash to the program URL).
const scrollToElement = (element, block = "start") =>
  element?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block,
  });

const SectionHeading = ({ title, subtitle }) => (
  <div>
    <h2 className="text-2xl font-extrabold text-secondary sm:text-3xl">
      {title}
    </h2>
    <span className="mt-3 block h-1 w-14 rounded-full bg-primary" />
    {subtitle && (
      <p className="mt-3 text-sm text-secondary/60">{subtitle}</p>
    )}
  </div>
);

const FeaturedCard = ({ item }) => {
  const { group, program, details, cover } = item;

  return (
    <motion.li variants={reveal}>
      <Link
        to={programPath(group, program)}
        preventScrollReset
        className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-box
          bg-secondary text-white shadow-xl shadow-secondary/10 focus-visible:outline-none
          focus-visible:ring-4 focus-visible:ring-primary/60"
      >
        <img
          src={cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-700
            ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-secondary via-secondary/45 to-transparent"
        />

        <div className="relative p-5">
          <KindTag kind={details.kind} className="mb-3 backdrop-blur-md" />
          <h3 className="text-xl font-extrabold leading-snug">{program.name}</h3>
          {details.tagline && (
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              {details.tagline}
            </p>
          )}
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
            اكتشف البرنامج
            <ArrowLeft
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1
                motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </motion.li>
  );
};

const ProgramCard = ({ group, program }) => (
  <motion.li variants={reveal} id={cardId(program.slug)} className="scroll-mt-32">
    <Link
      to={programPath(group, program)}
      preventScrollReset
      className="group flex h-full items-center gap-4 rounded-box border border-base-300 bg-base-100 p-4
        shadow-sm shadow-secondary/5 transition-[border-color,box-shadow] duration-300
        hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none
        focus-visible:ring-4 focus-visible:ring-primary/40"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
        <group.icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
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

const OurProgramsPage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // /our-programs/<group>/<program>
  const [, , groupSlug, programSlug] = pathname.split("/");
  const item = programSlug ? findProgram(programSlug) : null;

  // A program URL opens its dialog. On the first load of a deep link, bring
  // its card into view behind the dialog so closing it lands in context. Later
  // opens (clicking a card here) never move the page.
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (!isFirstRender.current) return;
    isFirstRender.current = false;
    if (!programSlug) return;
    document
      .getElementById(cardId(programSlug))
      ?.scrollIntoView({ behavior: "auto", block: "center" });
  }, [programSlug]);

  // A group URL scrolls to that group's section.
  useEffect(() => {
    if (programSlug || !groupSlug) return;
    const frame = requestAnimationFrame(() =>
      scrollToElement(document.getElementById(groupId(groupSlug))),
    );
    return () => cancelAnimationFrame(frame);
  }, [groupSlug, programSlug]);

  const closeDialog = () => {
    // The dialog also reports closing when the URL already left the program.
    if (programSlug) navigate(OUR_PROGRAMS_PATH, { preventScrollReset: true });
  };

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero crumbs={[TITLE]} title={TITLE} />

      <section className="bg-base-200">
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

          {/* Featured programs */}
          <div className="mt-12">
            <SectionHeading title="البرامج الأساسية" />
            <motion.ul
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {featured.map((entry) => (
                <FeaturedCard key={entry.program.slug} item={entry} />
              ))}
            </motion.ul>
          </div>

          {/* All programs by category */}
          <div className="mt-16">
            <SectionHeading
              title="كل برامجنا"
              subtitle="اختر التصنيف أو البرنامج للتعرف عليه"
            />

            <nav aria-label="تصنيفات البرامج" className="mt-6 flex flex-wrap gap-2">
              {programGroups.map((group) => (
                <button
                  key={group.slug}
                  type="button"
                  onClick={() =>
                    scrollToElement(document.getElementById(groupId(group.slug)))
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100
                    px-4 py-2 text-sm font-bold text-secondary/80 transition-colors hover:border-primary/50
                    hover:text-primary"
                >
                  <group.icon className="size-4 text-accent" aria-hidden="true" />
                  {group.title}
                </button>
              ))}
            </nav>

            <div className="mt-10 space-y-14">
              {programGroups.map((group) => (
                <section
                  key={group.slug}
                  id={groupId(group.slug)}
                  aria-labelledby={`title-${group.slug}`}
                  className="scroll-mt-32"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-white">
                      <group.icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3
                        id={`title-${group.slug}`}
                        className="text-xl font-bold text-secondary sm:text-2xl"
                      >
                        {group.title}
                      </h3>
                      <p className="text-sm text-secondary/60">
                        {group.programs.length} برامج
                      </p>
                    </div>
                  </div>

                  <motion.ul
                    variants={stagger(0.06)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {group.programs.map((program) => (
                      <ProgramCard
                        key={program.slug}
                        group={group}
                        program={program}
                      />
                    ))}
                  </motion.ul>
                </section>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start gap-4 rounded-box border border-base-300 bg-base-100 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-secondary">
                للتسجيل أو الاستفسار عن البرامج
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-secondary/70">
                تواصل معنا وسنوافيك بمواعيد البرامج وشروط الالتحاق بها.
              </p>
            </div>
            <Link
              to="/contact/contact-us"
              className="btn btn-primary whitespace-nowrap rounded-full px-6"
            >
              <Mail className="size-4" aria-hidden="true" />
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      <ProgramDialog item={item} onClose={closeDialog} />
    </MotionConfig>
  );
};

export default OurProgramsPage;
