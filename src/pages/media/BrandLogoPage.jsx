import { motion, MotionConfig } from "motion/react";
import { Download, Image as ImageIcon } from "lucide-react";
import { brandLogoAsset } from "@/data/mediaIdentity";
import AboutHero from "@/pages/about/components/AboutHero";
import { reveal, stagger } from "@/pages/about/components/motion";

const TITLE = brandLogoAsset.title;

const BrandLogoPage = () => (
  <MotionConfig reducedMotion="user">
    <AboutHero
      crumbs={["المركز الإعلامي", "الهوية البصرية", TITLE]}
      title={TITLE}
    />

    <section className="bg-base-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          variants={stagger(0.16)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 lg:grid-cols-[280px_1fr] lg:items-start"
        >
          <motion.aside
            variants={reveal}
            className="rounded-box border border-base-300 bg-base-100 p-6 shadow-xl
              shadow-secondary/5"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <ImageIcon className="size-7" strokeWidth={1.8} aria-hidden="true" />
            </span>

            <h2 className="mt-5 text-xl font-bold leading-snug text-secondary">
              {TITLE}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/70">
              {brandLogoAsset.description}
            </p>

            <a
              href={brandLogoAsset.file}
              download={brandLogoAsset.fileName}
              className="btn btn-primary mt-6 w-full whitespace-nowrap rounded-full px-5"
            >
              <Download className="size-4" aria-hidden="true" />
              تحميل الشعار
            </a>
          </motion.aside>

          <motion.figure
            variants={reveal}
            className="overflow-hidden rounded-box border border-base-300 bg-base-100
              p-6 shadow-xl shadow-secondary/5 sm:p-10"
          >
            <img
              src={brandLogoAsset.file}
              alt={brandLogoAsset.alt}
              width={1280}
              height={1280}
              className="mx-auto h-auto w-full max-w-xl object-contain"
            />
          </motion.figure>
        </motion.div>
      </div>
    </section>
  </MotionConfig>
);

export default BrandLogoPage;
