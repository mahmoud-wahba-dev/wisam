import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { Download, ExternalLink, FileText, Layers } from "lucide-react";
import { boardMinutes } from "@/data/about";
import AboutHero from "./components/AboutHero";
import { EASE, reveal, stagger } from "./components/motion";

const TITLE = "محاضر مجلس الإدارة";

const pagesLabel = (pages) =>
  pages === 1 ? "صفحة واحدة" : pages === 2 ? "صفحتان" : `${pages} صفحات`;

const DocButton = ({ item, active, onSelect }) => (
  <motion.li variants={reveal}>
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group relative flex h-full w-full items-center gap-4 overflow-hidden rounded-box border
        p-4 text-start transition-colors duration-300 sm:p-5 ${
          active
            ? "border-primary bg-primary/5 shadow-lg shadow-secondary/5"
            : "border-base-300 bg-base-100 hover:border-primary/50"
        }`}
    >
      <span
        aria-hidden="true"
        className={`grid size-11 shrink-0 place-items-center rounded-xl pt-[0.4em] text-lg font-bold transition-colors ${
          active
            ? "bg-primary text-primary-content"
            : "bg-base-200 text-secondary/60 group-hover:text-secondary"
        }`}
      >
        {String(item.order).padStart(2, "0")}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-secondary">
          {item.title}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-xs text-secondary/60">
          <Layers className="size-3.5" aria-hidden="true" />
          {item.part} · {pagesLabel(item.pages)}
        </span>
      </span>
    </button>
  </motion.li>
);

const Viewer = ({ item, total }) => (
  <div className="overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl shadow-secondary/5">
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs text-secondary/60">
            ملف {item.order} من {total}
          </p>
          <h2 className="truncate text-base font-bold text-secondary sm:text-lg">
            {item.title} — {item.part}
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={item.file}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm rounded-full px-4"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          فتح في نافذة جديدة
        </a>
        <a
          href={item.file}
          download
          className="btn btn-primary btn-sm rounded-full px-4"
        >
          <Download className="size-4" aria-hidden="true" />
          تحميل
        </a>
      </div>
    </div>

    <div className="bg-base-300/40 p-2 pt-0 sm:p-3 sm:pt-0">
      <iframe
        src={`${item.file}#view=FitH`}
        title={`${item.title} ${item.part}`}
        className="h-[70vh] min-h-[520px] w-full rounded-xl bg-base-100"
      />
    </div>
  </div>
);

const BoardMinutes = () => {
  const [activeId, setActiveId] = useState(boardMinutes[0].id);
  const active = boardMinutes.find((item) => item.id === activeId);

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero crumbs={["عن وسام", "مجلس الإدارة", TITLE]} title={TITLE} />

      <section className="bg-base-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-base leading-relaxed text-secondary/75"
          >
            ملفات اجتماع مجلس الإدارة متاحة للاطلاع والتحميل. اختر الملف لعرضه
            داخل الصفحة.
          </motion.p>

          <motion.ul
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 grid gap-4 sm:grid-cols-2"
          >
            {boardMinutes.map((item) => (
              <DocButton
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
            <Viewer item={active} total={boardMinutes.length} />
          </motion.div>

          <p className="mt-4 text-center text-sm leading-relaxed text-secondary/65">
            إذا لم يظهر الملف داخل الصفحة، يمكنك{" "}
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

export default BoardMinutes;
