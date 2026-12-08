import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { financialReports } from "@/data/reports";
import AboutHero from "@/pages/about/components/AboutHero";
import { EASE, reveal, stagger } from "@/pages/about/components/motion";

const TITLE = financialReports.title;

const ReportCard = ({ item, active, onSelect }) => (
  <motion.li variants={reveal}>
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-box border
        p-5 text-start transition-colors duration-300 ${
          active
            ? "border-primary bg-primary/5 shadow-lg shadow-secondary/5"
            : "border-base-300 bg-base-100 hover:border-primary/50"
        }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 start-0 w-1.5 bg-primary transition-transform duration-300
          ease-out motion-reduce:transition-none ${
            active ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
          }`}
      />

      <span
        className={`grid size-11 place-items-center rounded-xl transition-colors ${
          active
            ? "bg-primary text-primary-content"
            : "bg-primary/10 text-primary group-hover:bg-primary/15"
        }`}
      >
        <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
      </span>

      <span className="mt-4 block text-lg font-bold text-secondary">
        {item.quarter}
      </span>
      <p className="mt-1 text-sm text-secondary/60">
        {item.year} · {item.pages} صفحات
      </p>

      <span
        className={`mt-4 text-xs font-bold ${
          active ? "text-primary" : "text-secondary/45 group-hover:text-accent"
        }`}
      >
        {active ? "معروض الآن" : "عرض التقرير"}
      </span>
    </button>
  </motion.li>
);

const Viewer = ({ item }) => (
  <div className="overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl shadow-secondary/5">
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs text-secondary/60">التقرير المالي</p>
          <h2 className="truncate text-base font-bold text-secondary sm:text-lg">
            {item.quarter} {item.year}
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={item.file}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm whitespace-nowrap rounded-full px-4"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          فتح في نافذة جديدة
        </a>
        <a
          href={item.file}
          download
          className="btn btn-primary btn-sm whitespace-nowrap rounded-full px-4"
        >
          <Download className="size-4" aria-hidden="true" />
          تحميل التقرير
        </a>
      </div>
    </div>

    <div className="bg-base-300/40 p-2 pt-0 sm:p-3 sm:pt-0">
      <iframe
        src={`${item.file}#view=FitH`}
        title={`التقرير المالي ${item.quarter} ${item.year}`}
        className="h-[70vh] min-h-[520px] w-full rounded-xl bg-base-100"
      />
    </div>
  </div>
);

const QuarterlyFinancialReports = () => {
  const [activeId, setActiveId] = useState(
    financialReports.defaultId ?? financialReports.items.at(-1).id,
  );
  const active = financialReports.items.find((item) => item.id === activeId);

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero
        crumbs={["التقارير", TITLE]}
        title={TITLE}
      />

      <section className="bg-base-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-base leading-relaxed text-secondary/75"
          >
            {financialReports.intro}
          </motion.p>

          <motion.ul
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {financialReports.items.map((item) => (
              <ReportCard
                key={item.id}
                item={item}
                active={item.id === activeId}
                onSelect={() => setActiveId(item.id)}
              />
            ))}
          </motion.ul>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-8"
          >
            <Viewer item={active} />
          </motion.div>

          <p className="mt-4 text-center text-sm leading-relaxed text-secondary/65">
            إذا لم يظهر التقرير داخل الصفحة، يمكنك{" "}
            <a
              href={active.file}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-accent underline underline-offset-4 hover:text-primary"
            >
              فتحه في نافذة جديدة
            </a>
            .
          </p>
        </div>
      </section>
    </MotionConfig>
  );
};

export default QuarterlyFinancialReports;
