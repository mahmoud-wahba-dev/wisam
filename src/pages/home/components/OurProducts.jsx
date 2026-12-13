import { Link } from "react-router";
import { trainingBags } from "@/data/trainingBags";
import { cldImage } from "@/lib/cloudinary";
import { CardBody, CardContainer, CardItem } from "@/componets/ui/3d-card";

const OurProducts = () => {
  const preview = trainingBags.slice(0, 4);

  return (
    <section className="bg-accent py-16">
      <div className="container">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 data-aos="fade-right" className="text-5xl font-bold text-white">
            منتجاتنا
          </h2>
          <Link data-aos="fade-left" to="/products" className="btn btn-primary">
            اكتشف حقائبنا
          </Link>
        </div>

        <div
          data-aos="zoom-in-up"
          data-aos-delay="150"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {preview.map((bag) => {
            const cover = bag.cover ? cldImage(bag.cover, "cover") : null;
            return (
              <CardContainer key={bag.id}>
                <CardBody
                  as={Link}
                  to="/products"
                  className="flex w-full flex-col rounded-3xl bg-white text-secondary shadow-lg shadow-black/10"
                >
                  <CardItem
                    translateZ={40}
                    className="flex w-full items-center justify-center rounded-t-3xl bg-base-200 p-4"
                  >
                    {cover ? (
                      <img
                        {...cover}
                        sizes="(min-width: 640px) 16rem, 70vw"
                        alt={bag.title}
                        loading="lazy"
                        decoding="async"
                        className="aspect-3/4 max-h-56 w-auto max-w-full object-contain"
                      />
                    ) : (
                      <div className="aspect-3/4 w-32 bg-base-300" />
                    )}
                  </CardItem>
                  <CardItem translateZ={25} className="flex flex-1 flex-col p-5">
                    <h3 className="line-clamp-2 text-xl font-extrabold leading-snug">
                      {bag.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-secondary/75">
                      {bag.description}
                    </p>
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
