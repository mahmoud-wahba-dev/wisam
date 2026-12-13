import kid1 from "@/assets/imgs/kids/kid.webp";
import kid2 from "@/assets/imgs/kids/kid2.webp";
import kid9 from "@/assets/imgs/kids/kid9.webp";

// Parked catalogue for «منتجات أخرى» on /products. The section is commented
// out in Products.jsx; keep this data and the image imports for later reuse.
// Training bags live in trainingBags.js.
export const products = [
  {
    id: "family-products",
    title: "منتجات الأسر المنتجة",
    description:
      "مجموعة من المنتجات اليدوية التي تصنعها أسر مستفيدة من برامج وسام، ويعود ريعها لدعم مشاريعها.",
    priceFrom: 50,
    image: kid9,
  },
  {
    id: "society-booklet",
    title: "كتيب وسام التعريفي",
    description:
      "نسخة مطبوعة تتناول خدمات الجمعية وبرامجها وطرق التواصل معها.",
    price: "مجاني",
    image: kid1,
  },
  {
    id: "occasion-gifts",
    title: "هدايا المناسبات",
    description:
      "تغليف وهدايا مخصصة للمناسبات الخاصة، بدعم من متطوعي الجمعية.",
    price: "حسب الطلب",
    image: kid2,
  },
];
