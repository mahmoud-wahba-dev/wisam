import { useEffect } from "react";
import { useLocation } from "react-router";
import SectionPage from "@/pages/section/SectionPage";
import { cn } from "@/lib/utils";
// Parked with «منتجات أخرى». Data and images stay in src/data/products.js.
// import { products } from "@/data/products";
import { trainingBags, trainingBagsIntro } from "@/data/trainingBags";
import { cldImage } from "@/lib/cloudinary";
import { CardBody, CardContainer, CardItem } from "@/componets/ui/3d-card";
// import { ProductPrice } from "@/componets/ui/ProductPrice";

const BagCard = ({ bag, highlighted }) => {
  const cover = bag.cover ? cldImage(bag.cover, "cover") : null;

  return (
    <CardContainer className="h-full">
      <CardBody
        as="article"
        id={bag.id}
        className={cn(
          "flex w-full scroll-mt-32 flex-col rounded-3xl bg-white text-secondary shadow-lg shadow-black/15 transition-shadow duration-500",
          highlighted && "outline-4 outline-offset-4 outline-primary"
        )}
      >
        <CardItem
          translateZ={40}
          className="flex w-full items-center justify-center rounded-t-3xl bg-base-200 p-4"
        >
          {cover ? (
            <img
              {...cover}
              sizes="(min-width: 1024px) 16rem, (min-width: 640px) 40vw, 70vw"
              alt={bag.title}
              loading="lazy"
              decoding="async"
              className="aspect-3/4 max-h-72 w-auto max-w-full object-contain"
            />
          ) : (
            <div className="aspect-3/4 w-40 bg-base-300" />
          )}
        </CardItem>
        <CardItem translateZ={25} className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-extrabold leading-snug sm:text-xl">
            {bag.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary/75">
            {bag.description}
          </p>
          {bag.audience && (
            <p className="mt-3 text-sm leading-relaxed text-secondary/80">
              <span className="font-bold text-accent">الفئة المستهدفة: </span>
              {bag.audience}
            </p>
          )}
          {bag.feature && (
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              <span className="font-bold text-accent">ميزة الحقيبة: </span>
              {bag.feature}
            </p>
          )}
          {bag.goal && (
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              <span className="font-bold text-accent">الهدف: </span>
              {bag.goal}
            </p>
          )}
        </CardItem>
      </CardBody>
    </CardContainer>
  );
};

const Products = () => {
  const { hash } = useLocation();
  const activeId = hash ? decodeURIComponent(hash.slice(1)) : null;

  useEffect(() => {
    if (!activeId) return;
    const target = document.getElementById(activeId);
    if (!target) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [activeId]);

  return (
    <SectionPage
      section="منتجاتنا"
      title="منتجاتنا"
      intro="منتجات وهدايا تعود عوائدها لدعم برامج الجمعية وتمكين الأسر المستفيدة."
    >
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          نبذة عن حقائبنا التدريبية
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
          {trainingBagsIntro}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingBags.map((bag) => (
            <BagCard key={bag.id} bag={bag} highlighted={bag.id === activeId} />
          ))}
        </div>
      </section>

      {/*
        «منتجات أخرى» is hidden for now. The catalogue, copy, and images stay in
        src/data/products.js (kid.webp, kid2.webp, kid9.webp) so this block can
        come back later without rebuilding the cards.
      {products.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            منتجات أخرى
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <CardContainer key={product.id} className="h-full">
                <CardBody
                  as="article"
                  className="flex w-full flex-col rounded-3xl bg-white text-secondary shadow-lg shadow-black/15"
                >
                  <CardItem translateZ={40} className="w-full">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="aspect-4/3 w-full rounded-t-3xl object-cover"
                    />
                  </CardItem>
                  <CardItem translateZ={25} className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-extrabold leading-snug">
                      {product.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary/75">
                      {product.description}
                    </p>
                    <ProductPrice product={product} className="mt-auto pt-5" />
                  </CardItem>
                </CardBody>
              </CardContainer>
            ))}
          </div>
        </section>
      )}
      */}
    </SectionPage>
  );
};

export default Products;
