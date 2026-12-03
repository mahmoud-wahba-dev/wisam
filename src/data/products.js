import kid1 from "@/assets/imgs/kids/kid.webp";
import kid2 from "@/assets/imgs/kids/kid2.webp";
import kid3 from "@/assets/imgs/kids/kid3.webp";
import kid9 from "@/assets/imgs/kids/kid9.webp";

// Placeholder catalogue for the "منتجاتنا" section.
export const products = [
  {
    id: "training-bags-books",
    title: "الحقائب التدريبية والكتب",
    description:
      "حقائب تدريبية مصممة لدعم برامج وسام، تحتوي على مواد تعليمية وكتب قيمية تُثري تجربة المشارك.",
    // TODO: replace with actual price when confirmed
    price: "حسب الطلب",
    image: kid3,
  },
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
