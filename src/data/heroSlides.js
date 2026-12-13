import kid1 from "@/assets/imgs/kids/kid.webp";
import kid2 from "@/assets/imgs/kids/kid2.webp";
import kid3 from "@/assets/imgs/kids/kid3.webp";
import kid4 from "@/assets/imgs/kids/kid4.webp";
import kid5 from "@/assets/imgs/kids/kid5.webp";
import { OUR_PROGRAMS_PATH } from "@/data/ourPrograms";

// Hero carousel cards. Each card uses a destination already linked from the
// navbar or a homepage section, so the hero never invents a new page.
export const HERO_PROGRAMS_CTA = {
  label: "اكتشف البرامج",
  to: OUR_PROGRAMS_PATH,
};

export const heroSlides = [
  {
    title: "برامجنا",
    to: OUR_PROGRAMS_PATH,
    image: kid1,
    overlay: "from-secondary/95 via-secondary/35",
  },
  {
    title: "أخبار الجمعية",
    to: "/media-center/news",
    image: kid2,
    overlay: "from-info/90 via-info/35",
  },
  {
    title: "منجزاتنا",
    to: "/#program",
    image: kid3,
    overlay: "from-accent/90 via-accent/35",
  },
  {
    title: "عن وسام",
    to: "/about-wisam/story",
    image: kid4,
    overlay: "from-secondary/85 via-secondary/30",
  },
  {
    title: "انضم لفريقنا",
    to: "/join-us/volunteer",
    image: kid5,
    overlay: "from-secondary/95 via-secondary/35",
  },
];
