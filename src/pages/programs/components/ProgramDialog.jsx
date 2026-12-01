import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, MotionConfig } from "motion/react";
import { Clock, Mail, X } from "lucide-react";
import { OUR_PROGRAMS_PATH } from "@/data/ourPrograms";
import { EASE } from "@/pages/about/components/motion";
import KindTag from "./KindTag";

/*
 * Program detail view in a native <dialog>: Esc, focus trap and the backdrop
 * come from the browser. It is controlled by the URL: pass the program found
 * from /our-programs/<group>/<program> (or null) and a close handler.
 */
const ProgramDialog = ({ item, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  const { program, details, cover } = item ?? { details: {} };
  const images = details.images ?? [];

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="program-dialog-title"
        onClose={onClose}
        // A click on the backdrop (outside the box) closes the dialog.
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        {item && (
          <motion.div
            key={program.slug}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="modal-box max-w-3xl overflow-hidden rounded-box bg-base-100 p-0 text-secondary"
          >
            <div className="relative aspect-video max-h-[38vh] w-full bg-secondary">
              <img
                src={cover}
                alt=""
                decoding="async"
                className="size-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-secondary/70 via-transparent to-secondary/20"
              />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="إغلاق"
                className="btn btn-circle btn-sm absolute end-4 top-4 border-0 bg-base-100/90 text-secondary
                  hover:bg-base-100"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <KindTag kind={details.kind} />
              <h2
                id="program-dialog-title"
                className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl"
              >
                {program.name}
              </h2>
              {details.tagline && (
                <p className="mt-2 text-base text-secondary/70">
                  {details.tagline}
                </p>
              )}

              {details.description ? (
                <p className="mt-5 text-base leading-loose text-secondary/80">
                  {details.description}
                </p>
              ) : (
                <p className="mt-5 flex items-center gap-3 rounded-box bg-base-200 p-4 text-sm leading-relaxed text-secondary/70">
                  <Clock
                    className="size-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  سيتم إضافة وصف البرنامج وصوره قريباً.
                </p>
              )}

              {images.length > 0 && (
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.map((src, index) => (
                    <li
                      key={src}
                      className="aspect-4/3 overflow-hidden rounded-xl bg-base-200"
                    >
                      <img
                        src={src}
                        alt={`${program.name} - صورة ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact/contact-us"
                  className="btn btn-primary whitespace-nowrap rounded-full px-6"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  تواصل معنا للتسجيل
                </Link>
                <Link
                  to={OUR_PROGRAMS_PATH}
                  preventScrollReset
                  className="btn btn-outline whitespace-nowrap rounded-full px-6"
                >
                  كل البرامج
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </dialog>
    </MotionConfig>
  );
};

export default ProgramDialog;
