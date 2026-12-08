import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/free-mode";
import { FreeMode } from "swiper/modules";
import { Link } from "react-router";
import SliderControls from "./SliderControls";
import { newsItems } from "@/data/news";
import { cldImage } from "@/lib/cloudinary";
import { CardBody, CardContainer, CardItem } from "@/componets/ui/3d-card";

const News = () => {
  const swiperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  return (
    <section className="brand-gradient py-16">
      <div className="container">
        <div data-aos="fade-up" className="mb-10 flex items-center justify-between gap-4">
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            أخبار الجمعية
          </h2>
          <Link
            to="/media-center/news"
            className="btn btn-primary rounded-full border-none px-8"
          >
            تصفح الجميع
          </Link>
        </div>

        <Swiper
          dir="rtl"
          slidesPerView={1.15}
          spaceBetween={20}
          freeMode
          modules={[FreeMode]}
          onSwiper={(instance) => {
            swiperRef.current = instance;
          }}
          onProgress={(_, value) => setProgress(value)}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
            1280: { slidesPerView: 4, spaceBetween: 28 },
          }}
          className="mySwiper"
        >
          {newsItems.map((item, index) => {
            const cover = item.cover
              ? cldImage(item.cover, "thumb")
              : null;

            return (
              <SwiperSlide key={item.id} className="!h-auto flex">
                <div
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="flex w-full"
                >
                  <CardContainer className="h-full">
                    <CardBody
                      as={Link}
                      to={`/media-center/news/${item.id}`}
                      className="group flex w-full flex-col"
                    >
                      <CardItem
                        translateZ={40}
                        className="w-full overflow-hidden rounded-3xl bg-white/10"
                      >
                        {cover ? (
                          <img
                            {...cover}
                            sizes="(min-width: 1280px) 18rem, (min-width: 640px) 30vw, 80vw"
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="aspect-4/3 w-full bg-white/10" />
                        )}
                      </CardItem>

                      <CardItem
                        as="h3"
                        translateZ={30}
                        className="mt-6 line-clamp-2 text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-primary sm:text-2xl"
                      >
                        {item.title}
                      </CardItem>

                      <CardItem
                        as="p"
                        translateZ={20}
                        className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75"
                      >
                        {item.excerpt}
                      </CardItem>

                      <p className="mt-auto pt-6 text-sm font-semibold text-white/80">
                        {item.date}
                      </p>
                    </CardBody>
                  </CardContainer>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <SliderControls
          swiperRef={swiperRef}
          progress={progress}
          prevLabel="الأخبار السابقة"
          nextLabel="الأخبار التالية"
          className="mt-10"
        />
      </div>
    </section>
  );
};

export default News;
