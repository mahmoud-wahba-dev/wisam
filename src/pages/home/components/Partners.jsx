import { InfiniteMovingCards } from "@/componets/ui/infinite-moving-cards";
import { partners } from "@/data/partners";

const PartnerCard = ({ name, logo }) => (
  <div className="flex h-24 w-40 items-center justify-center px-3 sm:h-28 sm:w-48">
    <img
      src={logo}
      alt={name}
      loading="lazy"
      className="max-h-16 w-auto max-w-full object-contain opacity-90 transition duration-300 hover:opacity-100 sm:max-h-20"
    />
  </div>
);

const Partners = () => {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container">
        <h2
          data-aos="fade-up"
          className="mb-10 text-center text-4xl font-bold text-secondary sm:text-5xl"
        >
          شركاء <span className="text-primary">النجاح</span>
        </h2>
      </div>

      <div data-aos="fade-up" data-aos-delay="100">
        {/* ~30s per loop: between "normal" (40s) and "fast" (20s), so it feels
            noticeably quicker while the logos stay legible. direction="right"
            scrolls logos left → right. */}
        <InfiniteMovingCards
          items={partners}
          getKey={(partner) => partner.id}
          renderItem={(partner) => <PartnerCard {...partner} />}
          direction="right"
          speed="30s"
        />
      </div>
    </section>
  );
};

export default Partners;
