import { useEffect, useEffectEvent, useRef, useState } from "react";
import { GlobalWorkerOptions, getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import workerSrc from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { PageFlip } from "page-flip/dist/js/page-flip.module.js";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
  Minimize2,
} from "lucide-react";
import logo from "@/assets/imgs/logo-nav-removebg.webp";

GlobalWorkerOptions.workerSrc = workerSrc;

// A4 portrait, in PDF points. page-flip only uses the ratio.
const PAGE_W = 595;
const PAGE_H = 842;
// Pages are drawn up front, once, at a resolution that stays sharp in
// fullscreen on 2× screens.
const RENDER_WIDTH = 720;
// The book appears as soon as the cover and the first spread are ready.
const FIRST_BATCH = 3;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const renderPage = async (pdf, number) => {
  const page = await pdf.getPage(number);
  const scale = (RENDER_WIDTH * Math.min(window.devicePixelRatio || 1, 2)) / page.getViewport({ scale: 1 }).width;
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  await page.render({ canvas, viewport }).promise;
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.9));
  page.cleanup();
  canvas.width = 0;
  canvas.height = 0;
  return URL.createObjectURL(blob);
};

// page-flip moves and clones the page nodes, so they are built here, outside
// React. Tailwind still picks up these class names from this file.
// `side` is where the page sits in a two-page spread ("left" | "right" | null).
const makePage = (label, side) => {
  const page = document.createElement("div");
  page.className = "overflow-hidden bg-white select-none";

  const placeholder = document.createElement("div");
  placeholder.className =
    "absolute inset-0 grid place-items-center bg-base-100 text-sm font-bold text-secondary/35 animate-pulse";
  placeholder.textContent = label;

  const img = document.createElement("img");
  img.alt = label;
  img.draggable = false;
  img.decoding = "async";
  img.className = "absolute inset-0 size-full object-contain opacity-0 transition-opacity duration-300";
  img.addEventListener("load", () => {
    img.classList.remove("opacity-0");
    placeholder.remove();
  });

  page.append(placeholder, img);

  // Soft shadow along the spine, only in the two-page view.
  if (side) {
    const spine = document.createElement("div");
    spine.setAttribute("aria-hidden", "true");
    spine.className =
      side === "left"
        ? "pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-black/15 to-transparent group-data-[orientation=portrait]/book:hidden"
        : "pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-black/15 to-transparent group-data-[orientation=portrait]/book:hidden";
    page.append(spine);
  }

  return { page, img };
};

const makeBackCover = () => {
  const page = document.createElement("div");
  page.className = "brand-gradient grid place-items-center overflow-hidden select-none";
  const img = document.createElement("img");
  img.src = logo;
  img.alt = "";
  img.draggable = false;
  img.className = "w-2/5 opacity-90";
  page.append(img);
  return page;
};

const pagesLabel = (visible, total) => {
  if (visible.length === 0) return "الغلاف الخلفي";
  if (visible.length === 1) return `الصفحة ${visible[0]} من ${total}`;
  return `الصفحتان ${visible[0]}–${visible[1]} من ${total}`;
};

const ControlButton = ({ label, onClick, disabled, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className="btn btn-circle btn-sm border-white/15 bg-white/10 text-white shadow-none
      hover:border-primary hover:bg-primary disabled:bg-white/5 disabled:text-white/30"
  >
    {children}
  </button>
);

// Shows a PDF as a page-turning book. Arabic reads right to left, but
// page-flip only turns left to right, so the pages are given in reverse
// (array index i is real page `count - i`) and the book opens on the last index.
const PdfFlipBook = ({ file, title, onError }) => {
  const stageRef = useRef(null);
  const hostRef = useRef(null);
  const flipRef = useRef(null);

  const [book, setBook] = useState(null); // { total, count } once the PDF is open
  const [rendered, setRendered] = useState(0);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [orientation, setOrientation] = useState("landscape");
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen] = useState(() => Boolean(document.fullscreenEnabled));

  const fail = useEffectEvent((error) => onError?.(error));

  useEffect(() => {
    let alive = true;
    let flip = null;
    let observer = null;
    const urls = [];
    const host = hostRef.current;
    const task = getDocument({ url: file });

    (async () => {
      try {
        const pdf = await task.promise;
        if (!alive) return;

        const total = pdf.numPages;
        // page-flip always shows index 0 alone. With an odd page count the
        // real cover would be paired, so a back cover pads the book.
        const pad = total % 2 === 1;
        const count = total + (pad ? 1 : 0);
        setBook({ total, count });

        // Real page r sits at index count - r; odd indexes are left-hand pages.
        const sideOf = (i) => (i === 0 || i === count - 1 ? null : i % 2 === 1 ? "left" : "right");
        const pages = {};
        for (let r = 1; r <= total; r += 1) {
          pages[r] = makePage(`صفحة ${r} من ${title}`, sideOf(count - r));
        }
        const ordered = [];
        if (pad) ordered.push(makeBackCover());
        for (let r = total; r >= 1; r -= 1) ordered.push(pages[r].page);

        const start = () => {
          const root = document.createElement("div");
          host.append(root);
          flip = new PageFlip(root, {
            width: PAGE_W,
            height: PAGE_H,
            size: "stretch",
            minWidth: 240,
            maxWidth: 700,
            minHeight: 340,
            maxHeight: 990,
            showCover: true,
            usePortrait: true,
            maxShadowOpacity: 0.45,
            flippingTime: prefersReducedMotion() ? 200 : 800,
            mobileScrollSupport: true,
            startPage: count - 1,
          });
          flip.on("init", (e) => {
            if (!alive) return;
            setIndex(e.data.page);
            setOrientation(e.data.mode);
            setReady(true);
          });
          flip.on("flip", (e) => alive && setIndex(e.data));
          flip.on("changeOrientation", (e) => alive && setOrientation(e.data));
          flip.loadFromHTML(ordered);
          flipRef.current = flip;
          // page-flip only re-measures on window resize, which fires before
          // React applies layout changes such as the fullscreen width.
          observer = new ResizeObserver(() => flip?.update());
          observer.observe(host);
        };

        // Real page order, so the cover and first spread come first.
        for (let r = 1; r <= total; r += 1) {
          const url = await renderPage(pdf, r);
          if (!alive) {
            URL.revokeObjectURL(url);
            return;
          }
          urls.push(url);
          pages[r].img.src = url;
          setRendered(r);
          if (r === Math.min(FIRST_BATCH, total)) start();
        }
      } catch (error) {
        if (alive) fail(error);
      }
    })();

    return () => {
      alive = false;
      flipRef.current = null;
      observer?.disconnect();
      try {
        flip?.destroy();
      } catch {
        // already torn down
      }
      task.destroy();
      urls.forEach((url) => URL.revokeObjectURL(url));
      host.replaceChildren();
    };
  }, [file, title]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const total = book?.total ?? 0;
  const count = book?.count ?? 0;
  const landscape = orientation === "landscape";

  // Real page numbers on screen. In the two-page view the current index is the
  // left-hand page of the spread (odd indexes start a spread).
  const indexes = landscape && index % 2 === 1 && index + 1 < count ? [index, index + 1] : [index];
  const visible = ready
    ? indexes.map((i) => count - i).filter((r) => r >= 1 && r <= total).sort((a, b) => a - b)
    : [1];

  const atStart = index === count - 1;
  const atEnd = index === 0;

  // Centre the closed book: the front cover sits on the left half and the
  // back cover on the right half of page-flip's spread.
  let shift = "none";
  if (ready && landscape && atStart) shift = "translateX(25%)";
  if (ready && landscape && atEnd) shift = "translateX(-25%)";

  const next = () => {
    const flip = flipRef.current;
    if (!flip || atEnd) return;
    if (prefersReducedMotion()) flip.turnToPrevPage();
    else flip.flipPrev("bottom");
  };
  const prev = () => {
    const flip = flipRef.current;
    if (!flip || atStart) return;
    if (prefersReducedMotion()) flip.turnToNextPage();
    else flip.flipNext("bottom");
  };
  const goTo = (realPage) => flipRef.current?.turnToPage(count - realPage);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stageRef.current?.requestFullscreen?.();
  };

  const onKeyDown = (e) => {
    if (!ready) return;
    const actions = {
      ArrowLeft: next,
      ArrowRight: prev,
      Home: () => goTo(1),
      End: () => goTo(total),
    };
    const action = actions[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  const bookMaxWidth = fullscreen
    ? "min(100%, calc((100svh - 9rem) * 1.4142))"
    : "min(100%, max(34rem, calc((100svh - 15rem) * 1.4142)))";

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="region"
      aria-roledescription="كتاب"
      aria-label={`كتاب تفاعلي: ${title}. استخدم الأسهم للتنقل بين الصفحات.`}
      className={`relative isolate flex flex-col overflow-hidden bg-secondary text-white outline-none
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
          fullscreen ? "h-full justify-center" : "rounded-xl"
        }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_50%_0%] from-accent/45 via-secondary to-secondary"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-radial-[at_50%_100%] from-primary/15 to-transparent to-70%"
      />

      <div className="flex justify-center px-3 pt-6 pb-4 sm:px-10 sm:pt-10">
        <div dir="ltr" className="relative w-full" style={{ maxWidth: bookMaxWidth }}>
          {!ready && (
            <div className="mx-auto grid aspect-[595/842] w-full max-w-[min(100%,26rem)] place-items-center rounded-sm bg-white/5 ring-1 ring-white/10 sm:w-1/2">
              <div dir="rtl" className="px-6 text-center">
                <span className="loading loading-dots loading-md text-primary" aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-white/80">جارٍ تجهيز الكتاب…</p>
                {total > 0 && (
                  <p className="mt-1 text-xs text-white/50">
                    الصفحات {Math.min(rendered, total)} / {total}
                  </p>
                )}
              </div>
            </div>
          )}

          <div
            className="transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: shift }}
          >
            <div
              ref={hostRef}
              data-orientation={orientation}
              className="group/book drop-shadow-[0_24px_32px_rgb(0_0_0/0.45)]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 border-t border-white/10 bg-black/15 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-1.5">
          <ControlButton label="الصفحة الأولى" onClick={() => goTo(1)} disabled={!ready || atStart}>
            <ChevronsRight className="size-4" aria-hidden="true" />
          </ControlButton>
          <ControlButton label="الصفحة السابقة" onClick={prev} disabled={!ready || atStart}>
            <ChevronRight className="size-4" aria-hidden="true" />
          </ControlButton>
        </div>

        <div className="order-first flex w-full min-w-48 flex-col items-center gap-2 sm:order-none sm:w-auto sm:flex-1">
          <p aria-live="polite" className="text-sm font-bold whitespace-nowrap text-white/90">
            {ready ? pagesLabel(visible, total) : "جارٍ التحميل…"}
          </p>
          {total > 1 && (
            <input
              type="range"
              min={1}
              max={total}
              value={visible[0] ?? total}
              onChange={(e) => goTo(Number(e.target.value))}
              disabled={!ready}
              aria-label="الانتقال إلى صفحة"
              className="range range-primary range-xs w-full max-w-md [--range-bg:rgb(255_255_255/0.15)]"
            />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <ControlButton label="الصفحة التالية" onClick={next} disabled={!ready || atEnd}>
            <ChevronLeft className="size-4" aria-hidden="true" />
          </ControlButton>
          <ControlButton label="الصفحة الأخيرة" onClick={() => goTo(total)} disabled={!ready || atEnd}>
            <ChevronsLeft className="size-4" aria-hidden="true" />
          </ControlButton>
        </div>

        {canFullscreen && (
          <ControlButton
            label={fullscreen ? "الخروج من ملء الشاشة" : "ملء الشاشة"}
            onClick={toggleFullscreen}
            disabled={!ready}
          >
            {fullscreen ? (
              <Minimize2 className="size-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="size-4" aria-hidden="true" />
            )}
          </ControlButton>
        )}
      </div>

      {ready && rendered < total && (
        <p className="pb-3 text-center text-xs text-white/45">
          يتم تحميل بقية الصفحات ({rendered} / {total})
        </p>
      )}
    </div>
  );
};

export default PdfFlipBook;
