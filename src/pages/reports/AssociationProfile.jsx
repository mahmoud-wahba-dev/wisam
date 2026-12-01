import { motion, MotionConfig } from "motion/react";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  HardDrive,
  Layers,
} from "lucide-react";
import { associationProfile } from "@/data/reports";
import AboutHero from "@/pages/about/components/AboutHero";
import { reveal, stagger } from "@/pages/about/components/motion";

const doc = associationProfile;

const Meta = ({ icon: Icon, children }) => (
  <li className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-1.5 text-sm font-bold text-secondary/80">
    <Icon className="size-4 text-accent" aria-hidden="true" />
    {children}
  </li>
);

const AssociationProfile = () => {
  const pagesLabel = `${doc.pages} صفحة`;

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero crumbs={["التقارير", doc.title]} title={doc.title} />

      <section className="bg-base-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            variants={stagger(0.16)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 lg:grid-cols-[300px_1fr] lg:items-start"
          >
            <motion.aside
              variants={reveal}
              className="rounded-box border border-base-300 bg-base-100 p-6 shadow-xl
                shadow-secondary/5"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="size-7" strokeWidth={1.8} aria-hidden="true" />
              </span>

              <h2 className="mt-5 text-xl font-bold leading-snug text-secondary">
                الملف التعريفي المعتمد
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary/70">
                {doc.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                <Meta icon={FileText}>PDF</Meta>
                <Meta icon={Layers}>{pagesLabel}</Meta>
                <Meta icon={HardDrive}>{doc.size}</Meta>
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={doc.file}
                  download
                  className="btn btn-primary w-full whitespace-nowrap rounded-full px-5"
                >
                  <Download className="size-4" aria-hidden="true" />
                  تحميل الملف
                </a>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline w-full whitespace-nowrap rounded-full px-5"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  فتح في نافذة جديدة
                </a>
              </div>
            </motion.aside>

            <motion.div
              variants={reveal}
              className="overflow-hidden rounded-box border border-base-300 bg-base-100
                shadow-xl shadow-secondary/5"
            >
              <div className="flex items-center gap-3 p-4 sm:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-secondary/60">معاينة الملف</p>
                  <h2 className="text-base font-bold text-secondary sm:text-lg">
                    {doc.title} · 2026م
                  </h2>
                </div>
              </div>

              <div className="bg-base-300/40 p-2 pt-0 sm:p-3 sm:pt-0">
                <iframe
                  src={`${doc.file}#view=FitH`}
                  title={doc.title}
                  loading="lazy"
                  className="h-[72vh] min-h-[540px] w-full rounded-xl bg-base-100"
                />
              </div>
            </motion.div>
          </motion.div>

          <p className="mt-4 text-center text-sm leading-relaxed text-secondary/65">
            إذا لم يظهر الملف داخل الصفحة، يمكنك{" "}
            <a
              href={doc.file}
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

export default AssociationProfile;
