import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, MotionConfig } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/free-mode";
import "swiper/css/a11y";
import { FreeMode, A11y } from "swiper/modules";
import SliderControls from "./SliderControls";
import { trainingBags } from "@/data/trainingBags";
import { cldImage } from "@/lib/cloudinary";
import { CardBody, CardContainer, CardItem } from "@/componets/ui/3d-card";

const EASE = [0.22, 1, 0.36, 1];

// Arabic counted-noun grammar: 3–10 take the plural, 11+ the singular.
const bagCount = (n) => {
  if (n === 1) return "حقيبة تدريبية واحدة";
  if (n === 2) return "حقيبتان تدريبيتان";
  if (n >= 3 && n <= 10) return `${n} حقائب تدريبية`;
  return `${n} حقيبة تدريبية`;
};

const OurProducts = () => {
  const swiperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-accent py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-10 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <h2 className="text-4xl font-bold text-white sm:text-5xl">
                منتجاتنا
              </h2>
              <p className="mt-3 text-sm font-semibold text-white/75 sm:text-base">
                {bagCount(trainingBags.length)}
              </p>
            </div>
            <Link
              to="/products"
              className="btn btn-primary whitespace-nowrap rounded-full border-none px-8"
            >
              اكتشف حقائبنا
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          >
            <Swiper
              dir="rtl"
              slidesPerView={1.15}
              spaceBetween={20}
              freeMode
              modules={[FreeMode, A11y]}
              a11y={{
                prevSlideMessage: "الحقيبة السابقة",
                nextSlideMessage: "الحقيبة التالية",
              }}
              onSwiper={(instance) => {
                swiperRef.current = instance;
              }}
              onProgress={(_, value) => setProgress(value)}
              breakpoints={{
                640: { slidesPerView: 2.2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
                1280: { slidesPerView: 4, spaceBetween: 28 },
              }}
              className="!pb-2"
            >
              {trainingBags.map((bag) => {
                const cover = bag.cover ? cldImage(bag.cover, "cover") : null;
                return (
                  <SwiperSlide key={bag.id} className="!h-auto flex">
                    <CardContainer className="h-full w-full">
                      <CardBody
                        as={Link}
                        to={`/products#${bag.id}`}
                        className="group flex w-full flex-col rounded-3xl bg-white text-secondary shadow-lg shadow-black/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <CardItem
                          translateZ={40}
                          className="flex w-full items-center justify-center rounded-t-3xl bg-base-200 p-4"
                        >
                          {cover ? (
                            <img
                              {...cover}
                              sizes="(min-width: 1280px) 16rem, (min-width: 640px) 40vw, 80vw"
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="aspect-3/4 max-h-56 w-auto max-w-full object-contain"
                            />
                          ) : (
                            <div className="aspect-3/4 w-32 bg-base-300" />
                          )}
                        </CardItem>
                        <CardItem translateZ={25} className="flex flex-1 flex-col p-5">
                          <h3 className="line-clamp-2 text-xl font-extrabold leading-snug transition-colors group-hover:text-primary">
                            {bag.title}
                          </h3>
                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-secondary/75">
                            {bag.description}
                          </p>
                          <span className="mt-auto pt-4 text-sm font-bold text-accent">
                            التفاصيل <span aria-hidden="true">←</span>
                          </span>
                        </CardItem>
                      </CardBody>
                    </CardContainer>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </motion.div>

          <SliderControls
            swiperRef={swiperRef}
            progress={progress}
            prevLabel="الحقائب السابقة"
            nextLabel="الحقائب التالية"
            className="mt-10"
          />
        </div>
      </section>
    </MotionConfig>
  );
};

export default OurProducts;
