import { lazy, Suspense, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { Download, ExternalLink, FileText, Search } from "lucide-react";
import { getGovernanceDocs, governanceCategories } from "@/data/governance";
import AboutHero from "@/pages/about/components/AboutHero";
import { EASE, reveal, stagger } from "@/pages/about/components/motion";

const PdfFlipBook = lazy(() => import("./components/PdfFlipBook"));

const SEARCH_THRESHOLD = 6;

// Arabic count grammar: وثيقة واحدة / وثيقتان / 3–10 وثائق / 11+ وثيقة.
const countLabel = (n) => {
  if (n === 1) return "وثيقة واحدة";
  if (n === 2) return "وثيقتان";
  if (n >= 3 && n <= 10) return `${n} وثائق`;
  return `${n} وثيقة`;
};

const DocButton = ({ doc, active, onSelect }) => (
  <motion.li variants={reveal}>
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={`group relative flex w-full items-start gap-3 overflow-hidden rounded-box border
        p-4 text-start transition-colors duration-300 focus-visible:outline-2
        focus-visible:outline-offset-2 focus-visible:outline-primary ${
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
        className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${
          active
            ? "bg-primary text-primary-content"
            : "bg-primary/10 text-primary group-hover:bg-primary/15"
        }`}
      >
        <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        {doc.code && (
          <span className="block text-[11px] font-bold tracking-wide text-accent">
            <span dir="ltr">{doc.code}</span>
          </span>
        )}
        <span className="mt-0.5 block text-sm font-bold leading-relaxed text-secondary">
          {doc.title}
        </span>
        <span
          className={`mt-1 block text-xs font-bold ${
            active ? "text-primary" : "text-secondary/45 group-hover:text-accent"
          }`}
        >
          {active ? "معروض الآن" : "عرض الوثيقة"}
        </span>
      </span>
    </button>
  </motion.li>
);

const ViewerHeader = ({ doc, category }) => (
  <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <FileText className="size-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-secondary/60">
          {category}
          {doc.code && (
            <>
              {" · "}
              <span dir="ltr">{doc.code}</span>
            </>
          )}
        </p>
        <h2 className="text-base font-bold leading-snug text-secondary sm:text-lg">
          {doc.title}
        </h2>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      <a
        href={doc.file}
        target="_blank"
        rel="noreferrer"
        className="btn btn-outline btn-sm whitespace-nowrap rounded-full px-4"
      >
        <ExternalLink className="size-4" aria-hidden="true" />
        فتح في نافذة جديدة
      </a>
      <a
        href={doc.file}
        download={`${doc.title}.pdf`}
        className="btn btn-primary btn-sm whitespace-nowrap rounded-full px-4"
      >
        <Download className="size-4" aria-hidden="true" />
        تحميل
      </a>
    </div>
  </div>

);

const PdfFrame = ({ doc }) => (
  <iframe
    src={`${doc.file}#view=FitH`}
    title={doc.title}
    className="h-[70vh] min-h-[520px] w-full rounded-xl bg-base-100"
  />
);

const ViewerCard = ({ children }) => (
  <div className="overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl shadow-secondary/5">
    {children}
  </div>
);

const Viewer = ({ doc, category }) => (
  <ViewerCard>
    <ViewerHeader doc={doc} category={category} />
    <div className="bg-base-300/40 p-2 pt-0 sm:p-3 sm:pt-0">
      <PdfFrame doc={doc} />
    </div>
  </ViewerCard>
);

const BookSkeleton = () => (
  <div className="grid min-h-[420px] place-items-center rounded-xl bg-secondary text-white/70">
    <span className="loading loading-dots loading-md text-primary" aria-label="جارٍ تحميل الكتاب" />
  </div>
);

// Flip-book version of the viewer. Falls back to the browser's PDF viewer if
// pdf.js cannot open the file.
const BookViewer = ({ doc, category }) => {
  const [failed, setFailed] = useState(false);

  return (
    <ViewerCard>
      <ViewerHeader doc={doc} category={category} />
      <div className="p-2 pt-0 sm:p-3 sm:pt-0">
        {failed ? (
          <PdfFrame doc={doc} />
        ) : (
          <Suspense fallback={<BookSkeleton />}>
            <PdfFlipBook file={doc.file} title={doc.title} onError={() => setFailed(true)} />
          </Suspense>
        )}
      </div>
    </ViewerCard>
  );
};

const GovernanceDocuments = ({ category }) => {
  const { title, intro, viewer } = governanceCategories[category];
  const isBook = viewer === "book";
  const docs = getGovernanceDocs(category);
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const viewerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const requested = searchParams.get("doc");
  const active = docs.find((doc) => doc.id === requested) ?? docs[0];

  const q = query.trim().toLowerCase();
  const visible = q
    ? docs.filter(
        (doc) =>
          doc.title.includes(q) || (doc.code ?? "").toLowerCase().includes(q),
      )
    : docs;

  const select = (doc) => {
    setSearchParams({ doc: doc.id }, { replace: true, preventScrollReset: true });
    // When the viewer sits below the list (book layout, or narrow screens),
    // bring it into view.
    if (isBook || !window.matchMedia("(min-width: 1024px)").matches) {
      viewerRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AboutHero crumbs={["الحوكمة", title]} title={title} />

      <section className="bg-base-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
          >
            <p className="max-w-3xl text-base leading-relaxed text-secondary/75">{intro}</p>
            {docs.length > 0 && (
              <p className="text-sm font-bold text-accent">{countLabel(docs.length)}</p>
            )}
          </motion.div>

          {!active ? (
            <p className="mt-8 rounded-box border border-base-300 bg-base-100 p-6 text-center text-secondary/70">
              لا توجد وثائق منشورة في هذا القسم حاليًا.
            </p>
          ) : (
            <>
              <div
                className={`mt-6 grid gap-6 ${
                  isBook ? "" : "lg:grid-cols-[320px_1fr] lg:items-start"
                }`}
              >
                <aside className={isBook ? "" : "lg:sticky lg:top-28"}>
                  {docs.length > SEARCH_THRESHOLD && (
                    <label className="input mb-3 w-full rounded-full border-base-300 bg-base-100">
                      <Search className="size-4 text-secondary/50" aria-hidden="true" />
                      <span className="sr-only">ابحث في {title}</span>
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="ابحث بالاسم أو الرمز"
                        className="grow"
                      />
                    </label>
                  )}

                  <motion.ul
                    variants={stagger(0.05)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className={`grid gap-3 sm:grid-cols-2 ${
                      isBook
                        ? "lg:grid-cols-3"
                        : "lg:max-h-[calc(100vh-13rem)] lg:grid-cols-1 lg:overflow-y-auto lg:p-1 lg:pe-2"
                    }`}
                  >
                    {visible.map((doc) => (
                      <DocButton
                        key={doc.id}
                        doc={doc}
                        active={doc.id === active.id}
                        onSelect={() => select(doc)}
                      />
                    ))}
                  </motion.ul>

                  {visible.length === 0 && (
                    <p className="rounded-box border border-base-300 bg-base-100 p-4 text-center text-sm text-secondary/70">
                      لا توجد نتائج مطابقة لـ «{query.trim()}».
                    </p>
                  )}
                </aside>

                <motion.div
                  ref={viewerRef}
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="min-w-0 scroll-mt-28"
                >
                  {isBook ? (
                    <BookViewer doc={active} category={title} />
                  ) : (
                    <Viewer doc={active} category={title} />
                  )}
                </motion.div>
              </div>

              <p className="mt-4 text-center text-sm leading-relaxed text-secondary/65">
                إذا لم تظهر الوثيقة داخل الصفحة، يمكنك{" "}
                <a
                  href={active.file}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-accent underline underline-offset-4 hover:text-primary"
                >
                  فتحها في نافذة جديدة
                </a>
                .
              </p>
            </>
          )}
        </div>
      </section>
    </MotionConfig>
  );
};

export default GovernanceDocuments;
