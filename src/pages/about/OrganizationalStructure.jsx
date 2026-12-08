import { motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  Briefcase,
  Calculator,
  Download,
  HandCoins,
  Megaphone,
  Network,
  Target,
  Users,
  UserRound,
} from "lucide-react";
import {
  organizationalChart as chart,
  organizationalStructure as doc,
} from "@/data/about";
import AboutHero from "./components/AboutHero";
import Sparkle from "./components/Sparkle";
import { reveal, stagger } from "./components/motion";

const TITLE = "الهيكل التنظيمي";

const Connector = () => (
  <span
    aria-hidden="true"
    className="mx-auto block h-8 w-0.5 bg-gradient-to-b from-primary/70 to-primary/20 sm:h-10"
  />
);

const GovernanceCard = ({ title, icon: Icon }) => (
  <motion.article
    variants={reveal}
    className="brand-gradient relative mx-auto flex w-full max-w-md flex-col items-center
      overflow-hidden rounded-box px-6 py-8 text-center text-white shadow-2xl shadow-secondary/25"
  >
    <Sparkle className="start-6 top-6 size-5" delay={0.3} />
    <Sparkle className="end-8 top-14 size-3.5" delay={1.2} />

    <span className="grid size-16 place-items-center rounded-2xl border border-white/20 bg-white/10
      backdrop-blur-sm">
      <Icon className="size-8 text-amber-light" strokeWidth={1.6} aria-hidden="true" />
    </span>
    <h2 className="mt-5 text-xl font-bold leading-snug sm:text-2xl">{title}</h2>
  </motion.article>
);

const ExecutiveRow = ({ executive, assistant }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={stagger(0.14)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-[1fr_auto] sm:items-stretch"
    >
      <motion.article
        variants={reveal}
        className="brand-gradient relative flex flex-col items-center overflow-hidden rounded-box
          px-6 py-9 text-center text-white shadow-2xl shadow-secondary/25"
      >
        <Sparkle className="start-6 top-6 size-6" delay={0.4} />
        <Sparkle className="end-8 bottom-8 size-4" delay={1.5} />

        <div className="relative">
          <motion.span
            aria-hidden="true"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 12, ease: "linear", repeat: Infinity }}
            className="absolute -inset-3 rounded-full bg-conic from-primary via-accent to-primary
              opacity-70 blur-lg"
          />
          <span className="relative grid size-24 place-items-center rounded-full bg-base-100 p-1
            text-secondary shadow-xl sm:size-28">
            <Briefcase className="size-10 text-accent" strokeWidth={1.6} aria-hidden="true" />
          </span>
        </div>

        <h2 className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">{executive.title}</h2>
        <p className="mt-3 inline-flex items-center rounded-full border border-primary/50
          bg-primary/15 px-5 py-1.5 text-sm text-amber-light">
          القيادة التنفيذية
        </p>
      </motion.article>

      <motion.article
        variants={reveal}
        className="group relative flex flex-col items-center justify-center overflow-hidden
          rounded-box border border-base-300 bg-base-100 px-5 py-8 text-center shadow-xl
          shadow-secondary/10 sm:min-w-[200px]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 scale-x-0 bg-primary transition-transform
            duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <span className="grid size-14 place-items-center rounded-2xl bg-accent/10 text-accent">
          <UserRound className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-bold leading-snug text-secondary">
          {assistant.title}
        </h3>
        <p className="mt-1 text-sm text-accent">مساندة مباشرة</p>
      </motion.article>
    </motion.div>
  );
};

const DEPARTMENT_ICONS = {
  "finance-admin": Calculator,
  programs: Target,
  pr: Megaphone,
  fundraising: HandCoins,
};

const DEPARTMENT_TONES = {
  navy: "bg-secondary/10 text-secondary",
  teal: "bg-accent/10 text-accent",
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/15 text-accent",
};

const DepartmentCard = ({ id, title, tone }) => {
  const Icon = DEPARTMENT_ICONS[id] ?? Network;

  return (
    <motion.li variants={reveal}>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="group relative flex h-full flex-col items-center overflow-hidden rounded-box
          border border-base-300 bg-base-100 px-4 py-8 text-center transition-shadow duration-300
          hover:shadow-2xl hover:shadow-secondary/15"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 scale-x-0 bg-primary transition-transform
            duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <span
          className={`grid size-16 place-items-center rounded-full ${DEPARTMENT_TONES[tone] ?? DEPARTMENT_TONES.teal}`}
        >
          <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-base font-bold leading-relaxed text-secondary sm:text-lg">
          {title}
        </h3>
      </motion.article>
    </motion.li>
  );
};

const OrganizationalStructure = () => (
  <MotionConfig reducedMotion="user">
    <AboutHero crumbs={["عن وسام", TITLE]} title={TITLE} />

    <section className="bg-base-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.p
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center text-base leading-relaxed text-secondary/75"
        >
          {doc.description}
        </motion.p>

        <div className="mt-10 flex flex-col items-center">
          <motion.div
            variants={stagger(0.16)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex w-full flex-col items-center"
          >
            {chart.top.map((node, index) => (
              <div key={node.id} className="flex w-full flex-col items-center">
                {index > 0 && <Connector />}
                <GovernanceCard
                  title={node.title}
                  icon={node.id === "assembly" ? Users : Network}
                />
              </div>
            ))}
          </motion.div>

          <Connector />
          <ExecutiveRow executive={chart.executive} assistant={chart.assistant} />
          <Connector />

          <motion.ul
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid w-full gap-5 max-sm:max-w-sm sm:grid-cols-2 lg:grid-cols-4"
          >
            {chart.departments.map((department) => (
              <DepartmentCard key={department.id} {...department} />
            ))}
          </motion.ul>
        </div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center gap-3 rounded-box border border-base-300
            bg-base-100 p-6 text-center shadow-xl shadow-secondary/5 sm:flex-row sm:justify-between
            sm:text-start"
        >
          <div>
            <p className="text-sm font-bold text-accent">نسخة PDF</p>
            <p className="mt-1 text-sm leading-relaxed text-secondary/70">
              يمكنك تحميل ملف الهيكل التنظيمي الرسمي للرجوع إليه أو طباعته.
            </p>
          </div>
          <a
            href={doc.file}
            download
            className="btn btn-primary whitespace-nowrap rounded-full px-5"
          >
            <Download className="size-4" aria-hidden="true" />
            تحميل الملف
          </a>
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);

export default OrganizationalStructure;
