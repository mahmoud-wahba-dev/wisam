import { motion, MotionConfig } from "motion/react";
import {
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Repeat,
} from "lucide-react";
import { assemblyMinutes } from "@/data/about";
import AboutHero from "./components/AboutHero";
import { reveal, stagger } from "./components/motion";

const TITLE = "محاضر الجمعية العمومية";

const Meta = ({ icon: Icon, children }) => (
  <li className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-1.5 text-sm font-bold text-secondary/80">
    <Icon className="size-4 text-accent" aria-hidden="true" />
    {children}
  </li>
);

const MinutesCard = ({ item }) => (
  <motion.article
    variants={reveal}
    className="relative overflow-hidden rounded-box border border-base-300 bg-base-100
      shadow-xl shadow-secondary/5"
  >
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-1.5 bg-primary"
    />

    <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-start gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
          <FileText className="size-7" strokeWidth={1.8} aria-hidden="true" />
        </span>

        <div>
          <h2 className="text-xl font-bold leading-snug text-secondary sm:text-2xl">
            {item.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary/70">
            {item.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            <Meta icon={Repeat}>{item.session}</Meta>
            <Meta icon={CalendarDays}>{item.year}</Meta>
            <Meta icon={Layers}>{item.pages} صفحات</Meta>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 sm:shrink-0">
        <a
          href={item.file}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline rounded-full px-5"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          فتح في نافذة جديدة
        </a>
        <a
          href={item.file}
          download
          className="btn btn-primary rounded-full px-5"
        >
          <Download className="size-4" aria-hidden="true" />
          تحميل المحضر
        </a>
      </div>
    </div>
  </motion.article>
);

const MinutesViewer = ({ item }) => (
  <motion.div variants={reveal}>
    <div className="rounded-box border border-base-300 bg-base-100 p-2 shadow-xl shadow-secondary/5">
      <iframe
        src={`${item.file}#view=FitH`}
        title={item.title}
        className="h-[70vh] min-h-[520px] w-full rounded-xl"
      />
    </div>

    <p className="mt-4 text-center text-sm leading-relaxed text-secondary/65">
      إذا لم يظهر المحضر داخل الصفحة، يمكنك{" "}
      <a
        href={item.file}
        target="_blank"
        rel="noreferrer"
        className="font-bold text-accent underline underline-offset-4 hover:text-primary"
      >
        فتحه في نافذة جديدة
      </a>
      .
    </p>
  </motion.div>
);

const AssemblyMinutes = () => (
  <MotionConfig reducedMotion="user">
    <AboutHero crumbs={["عن وسام", "الجمعية العمومية", TITLE]} title={TITLE} />

    <section className="bg-base-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          variants={stagger(0.16)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-6"
        >
          {assemblyMinutes.map((item) => (
            <div key={item.id} className="space-y-6">
              <MinutesCard item={item} />
              <MinutesViewer item={item} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);

export default AssemblyMinutes;
