import {
  BookOpen,
  Bus,
  HandCoins,
  HandHeart,
  Medal,
  MoonStar,
  Star,
  Sun,
  Tent,
  Trophy,
  Users,
  Waves,
} from "lucide-react";

import kid1 from "@/assets/imgs/kids/kid.webp";
import kid6 from "@/assets/imgs/kids/kid6.webp";
import kid8 from "@/assets/imgs/kids/kid8.webp";
import kid9 from "@/assets/imgs/kids/kid9.webp";

export const OUR_PROGRAMS_PATH = "/our-programs";

export const PROGRAMS_INTRO =
  "نؤمن أن الطفل يتعلم بالنشاط والتجربة والممارسة؛ لذا نقدم برامج متنوعة تنمي القيم والمهارات، وتبني الشخصية، وتمنح الطفل تجارب تصنع ذكريات وأثراً مستداماً.";

export const PROGRAM_KINDS = {
  continuous: "برنامج مستمر",
  seasonal: "برنامج موسمي",
};

// The association's programs, in its order. Each one gets a page at
// /our-programs/<slug>, a link in the "برامجنا" menu and a row on /our-programs.
// Only text the association supplied goes here; a program without a
// description shows "coming soon" instead.
//   name           as the association wrote it
//   icon           shown in lists
//   kind           key of PROGRAM_KINDS, only when the association gave it
//   tagline        one short line for cards, only when the association gave it
//   description    paragraphs, verbatim
//   highlights     bullet list under the description
//   fallbackImage  local placeholder for cards until Cloudinary has photos
//
// Photos live on Cloudinary: tag a program's photos `wissam-<slug>` (e.g.
// wissam-rawah) and one of them also `wissam-cover` to make it the card and
// page photo. See src/pages/programs/programPhotos.js.
export const programs = [
  {
    slug: "qader",
    name: "برنامج قادر القيمي",
    icon: Medal,
    kind: "continuous",
    tagline: "بناء الشخصية والقيم والمهارات",
    description: [
      "مشروع قادر القيمي هو عبارة عن رحلة إثرائية تمزج المرح بالفائدة، ذات منهجية مبتكرة، موجهة لطلاب التعليم العام (ابتدائي - متوسط - ثانوي) تهدف إلى ترسيخ القيم النبيلة والأخلاق السامية في نفوسهم، إلى جانب تزويدهم بالمهارات الحياتية التي تصقل شخصياتهم.",
      "يقدم المشروع أنشطة ترفيهية وتنافسية ذات البعد القيمي، في أجواء محفِّزة وداعمة لتطوير الذات، يقدم البرنامج فريق متخصص يجمع بين الخبرة التربوية والقدرة على التواصل الفعال مع المشاركين وتقديم البرامج النافعة لهم.",
    ],
    fallbackImage: kid6,
  },
  { slug: "ajyal", name: "ملتقى أجيال (الابتدائية العليا)", icon: Users },
  { slug: "nujaba", name: "برنامج نجباء", icon: Star },
  {
    slug: "specialized",
    name: "البرامج التخصصية (غوص / صناعة العطور)",
    icon: Waves,
  },
  { slug: "mulhimoun", name: "برنامج ملهمون – نادي القراءة", icon: BookOpen },
  { slug: "champions-league", name: "دوري أبطال وسام الرياضي", icon: Trophy },
  { slug: "mubadir", name: "برنامج مبادر الرمضاني", icon: HandHeart },
  {
    slug: "durub",
    name: "رحلة دروب – سفرية اليوم الواحد",
    icon: Bus,
    description: [
      "دروب مملكتي برنامج ينمي قيمة الانتماء لمملكتنا الحبيبة يقوم على السياحة القيمية حيث يتم تنظيم رحلات اليوم الواحد إلى المناطق المحيطة بمدينة الرياض يعيش خلالها المشاركون تجربة متكاملة تشمل:",
    ],
    highlights: [
      "استكشاف المعالم التاريخية والثقافية",
      "زيارة المتاحف والمواقع النوعية",
      "لقاء أعيان وحكماء المنطقة",
      "الاستفادة من قصص النجاح المحلية",
      "المشاركة في أنشطة تعليمية وقيمية",
      "الترفيه عبر برامج رياضية وتنافسية",
    ],
    fallbackImage: kid8,
  },
  {
    slug: "summer-club",
    name: "نادي وسام الصيفي",
    icon: Sun,
    kind: "seasonal",
    tagline: "صيف مليء بالتجارب والمهارات",
    description: [
      "مشروع نادي وسام الصيفي هو مشروع يجمع بين غرس القيم النبوية والأنشطة الهادفة في بيئة آمنة وملهمة تبني شخصية النشء وتعزز سلوكهم القيمي.",
      "نستثمر الإجازة لبناء قيم وتعزيز سلوك وتكوين مهارة واستقطاب مميزين.",
    ],
    fallbackImage: kid1,
  },
  { slug: "ramadan-club", name: "نادي وسام الرمضاني", icon: MoonStar },
  { slug: "rawaj", name: "برنامج رواج للصناديق العائلية", icon: HandCoins },
  {
    slug: "rawah",
    name: "برنامج رواح القيمي الترويحي",
    icon: Tent,
    description: [
      "برنامج رواح مبادرة متكاملة تجمع بين المناشط القيمية والترويحية بطريقة تكاملية، حيث تعزز كل منها الأخرى.",
      "يستهدف البرنامج طلاب المرحلتين الابتدائية والمتوسطة، ويعمل على بناء شخصياتهم من خلال دمج تعليم القيم الهادفة مع الأنشطة الترفيهية الموجهة، لتحقيق نمو متوازن في كافة الجوانب.",
    ],
    fallbackImage: kid9,
  },
];

export const programPath = (program) => `${OUR_PROGRAMS_PATH}/${program.slug}`;

export const findProgram = (slug) =>
  programs.find((program) => program.slug === slug);

// Shown large on the home page and at the top of /our-programs: the programs
// with a description and photos.
export const featuredPrograms = ["qader", "summer-club", "durub", "rawah"].map(
  findProgram,
);
