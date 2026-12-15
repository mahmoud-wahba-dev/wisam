import { Link } from "react-router";
import SectionPage from "@/pages/section/SectionPage";
import { newsItems } from "@/data/news";
import { cldImage } from "@/lib/cloudinary";
import { LiftCard } from "@/componets/ui/3d-card";

const NewsPage = () => {
  return (
    <SectionPage
      section="المركز الإعلامي"
      title="أخبار وسام"
      intro="آخر أخبار الجمعية وبرامجها ومبادراتها."
    >
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {newsItems.map((item) => {
          const cover = item.cover
            ? cldImage(item.cover, "thumb")
            : null;

          return (
            <LiftCard
              key={item.id}
              as={Link}
              to={`/media-center/news/${item.id}`}
              surfaceClassName="group-hover:shadow-none"
            >
              <div className="w-full overflow-hidden rounded-3xl bg-white/10 transition-shadow duration-200 group-hover:shadow-2xl group-hover:shadow-black/40">
                {cover ? (
                  <img
                    {...cover}
                    sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="aspect-4/3 w-full bg-white/10" />
                )}
              </div>

              <h2 className="mt-5 line-clamp-2 text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-primary">
                {item.title}
              </h2>

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/70">
                {item.excerpt}
              </p>

              <p className="mt-auto pt-5 text-sm font-semibold text-white/80">
                {item.date}
              </p>
              </LiftCard>
          );
        })}
      </div>
    </SectionPage>
  );
};

export default NewsPage;
