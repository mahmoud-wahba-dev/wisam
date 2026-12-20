import { useState } from "react";
import { Link } from "react-router";
import { Camera } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { programs, programPath } from "@/data/ourPrograms";
import { mediaAlbums } from "@/data/mediaAlbums";
import photosData from "@/data/programPhotosData.json";
import { cldImage } from "@/lib/cloudinary";
import PhotoLightbox from "@/pages/programs/components/PhotoLightbox";

const ALL = "__all__";

const photosOf = (slug) => photosData.byTag[slug] ?? [];

// Program albums link to their program page; the others (trips, events) have
// no page, so they open their photos in the viewer. Albums with no photos yet
// are left out.
const albums = [
  ...programs.map((p) => ({ slug: p.slug, name: p.name, to: programPath(p) })),
  ...mediaAlbums.map((a) => ({ slug: a.slug, name: a.name, to: null })),
].filter((album) => photosOf(album.slug).length > 0);

// Arabic counts: 1 صورة واحدة, 2 صورتان, 3-10 صور, 11+ صورة.
const photoCount = (n) => {
  if (n === 1) return "صورة واحدة";
  if (n === 2) return "صورتان";
  if (n >= 3 && n <= 10) return `${n} صور`;
  return `${n} صورة`;
};

const chipClass = (active) =>
  `shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition-all
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
    active
      ? "bg-primary text-white shadow-lg shadow-primary/30"
      : "bg-secondary/10 text-secondary/70 hover:bg-secondary/20 hover:text-secondary"
  }`;

const cardClass = `group block w-full overflow-hidden rounded-2xl bg-white text-start shadow-md
  transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-primary`;

const AlbumCard = ({ album }) => {
  const photos = photosOf(album.slug);
  const cover = photosData.covers[album.slug] ?? photos[0];

  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          {...cldImage(cover, "thumb")}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          <Camera className="size-3.5" aria-hidden="true" />
          {photoCount(photos.length)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-base font-bold text-secondary">{album.name}</h3>
      </div>
    </>
  );
};

const ProgramAlbums = () => {
  const [filter, setFilter] = useState(ALL);
  // The standalone album open in the viewer, or null.
  const [openAlbum, setOpenAlbum] = useState(null);
  const reduceMotion = useReducedMotion();

  const visible = filter === ALL ? albums : albums.filter((a) => a.slug === filter);

  if (albums.length === 0) return null;

  return (
    <section className="bg-base-200 py-16 sm:py-20">
      <div className="container">
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-3xl font-extrabold text-secondary sm:text-4xl"
        >
          ألبومات البرامج
        </motion.h2>

        {/* One scrolling row on small screens, so many albums don't push the grid down. */}
        <div
          role="group"
          aria-label="تصفية الألبومات"
          className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <button
            type="button"
            aria-pressed={filter === ALL}
            onClick={() => setFilter(ALL)}
            className={chipClass(filter === ALL)}
          >
            الكل
          </button>
          {albums.map((album) => (
            <button
              key={album.slug}
              type="button"
              aria-pressed={filter === album.slug}
              onClick={() => setFilter(album.slug)}
              className={chipClass(filter === album.slug)}
            >
              {album.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((album, i) => (
            <motion.div
              key={album.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: (i % 3) * 0.08 }}
            >
              {album.to ? (
                <Link to={album.to} className={cardClass}>
                  <AlbumCard album={album} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenAlbum(album)}
                  aria-haspopup="dialog"
                  className={cardClass}
                >
                  <AlbumCard album={album} />
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <PhotoLightbox
        photos={openAlbum ? photosOf(openAlbum.slug) : []}
        index={openAlbum ? 0 : null}
        title={openAlbum?.name ?? ""}
        onClose={() => setOpenAlbum(null)}
      />
    </section>
  );
};

export default ProgramAlbums;
