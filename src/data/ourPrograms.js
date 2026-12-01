import {
  Bus,
  GraduationCap,
  HeartHandshake,
  Sprout,
  Tent,
  Trophy,
} from "lucide-react";

import kid1 from "@/assets/imgs/kids/kid.webp";
import kid2 from "@/assets/imgs/kids/kid2.webp";
import kid3 from "@/assets/imgs/kids/kid3.webp";
import kid5 from "@/assets/imgs/kids/kid5.webp";
import kid6 from "@/assets/imgs/kids/kid6.webp";
import kid8 from "@/assets/imgs/kids/kid8.webp";
import kid9 from "@/assets/imgs/kids/kid9.webp";

// The association's activity programs ("برامجنا"), grouped into categories so
// the mega menu and the home section stay readable. This is the single source
// for the menu (siteNav.js), the /our-programs page and the home section.
//
// To add details later, give a program `description`, `age`, `image`, etc. and
// render them in OurProgramsPage. To move a program, move its object between
// the `programs` arrays below.
//
// `image` on a group is the home-section backdrop (placeholder photos).
export const OUR_PROGRAMS_PATH = "/our-programs";

export const programGroups = [
  {
    slug: "core",
    title: "برامج الأبناء الأساسية",
    shortTitle: ["برامج", "الأبناء"],
    icon: Sprout,
    image: kid6,
    programs: [
      { slug: "qader", name: "برنامج قادر القيمي" },
      { slug: "ajyal", name: "ملتقى أجيال (الابتدائية العليا) 4 بلس 4 برو" },
      { slug: "ghaith", name: "ملتقى غيث (الابتدائية الأولية) 4 بلس 4 برو" },
      { slug: "nujaba", name: "برنامج نجباء" },
      { slug: "qaed", name: "برنامج قائد (المحميد - أوتاد)" },
      { slug: "value-meetings", name: "لقاءات قيمية" },
      // Not in the original list; added because it is a featured program.
      // Move it to another group here if needed.
      { slug: "bina", name: "برنامج بناء" },
    ],
  },
  {
    slug: "skills",
    title: "المهارات والأنشطة",
    shortTitle: ["المهارات", "والأنشطة"],
    icon: Trophy,
    image: kid5,
    programs: [
      { slug: "specialized", name: "البرامج التخصصية (غوص / صناعة العطور)" },
      { slug: "mulhimoun", name: "برنامج ملهمون – نادي القراءة" },
      { slug: "fun-one", name: "برنامج فن ون (تحديات ترفيهي قيمي)" },
      { slug: "champions-league", name: "دوري أبطال وسام الرياضي" },
      { slug: "mutafawiqoun", name: "برنامج المتفوقون – التقوية الدراسية" },
      { slug: "competitions", name: "مسابقات (السنة / القيم / القرآن)" },
    ],
  },
  {
    slug: "clubs",
    title: "النوادي والمواسم",
    shortTitle: ["النوادي", "والمواسم"],
    icon: Tent,
    image: kid1,
    programs: [
      { slug: "summer-club", name: "نادي وسام الصيفي" },
      { slug: "ramadan-club", name: "نادي وسام الرمضاني" },
      { slug: "mubadir", name: "برنامج مبادر الرمضاني" },
      { slug: "farhat-watan", name: "فرحة وطن (احتفالات العيد واليوم الوطني)" },
      { slug: "ikram", name: "حفل إكرام (الحفل السنوي)" },
    ],
  },
  {
    slug: "trips",
    title: "الرحلات والزيارات",
    shortTitle: ["الرحلات", "والزيارات"],
    icon: Bus,
    image: kid8,
    programs: [
      { slug: "durub", name: "رحلة دروب – سفرية اليوم الواحد" },
      {
        slug: "khuta",
        name: "برنامج خطى (زيارات للمصانع والمعارض والملتقيات والمعالم)",
      },
      { slug: "elderly-visit", name: "برنامج زيارة كبار السن" },
      { slug: "mobile-exhibition", name: "المعرض المتنقل (نقاء + مكارم)" },
    ],
  },
  {
    slug: "family",
    title: "الأسرة والمجتمع",
    shortTitle: ["الأسرة", "والمجتمع"],
    icon: HeartHandshake,
    image: kid3,
    programs: [
      { slug: "makeen", name: "برنامج مكين – تأهيل الأم القيمية" },
      { slug: "hakeem", name: "ديوانية حكيم" },
      { slug: "rawaj", name: "برنامج رواج للصناديق العائلية" },
      { slug: "hosn-al-ahd", name: "برنامج حسن العهد" },
    ],
  },
  {
    slug: "development",
    title: "التطوير والتأهيل",
    shortTitle: ["التطوير", "والتأهيل"],
    icon: GraduationCap,
    image: kid2,
    programs: [
      { slug: "supervisors", name: "برنامج تطوير المشرفين" },
      { slug: "athar", name: "ديوانية أثر (تطوير المشرفين)" },
      { slug: "second-line", name: "تأهيل وتمكين الصف الثاني للجمعية" },
      { slug: "quality-courses", name: "الدورات النوعية" },
    ],
  },
];

// Link to a program: /our-programs/<group>/<program> (opens its detail dialog)
export const programPath = (group, program) =>
  `${OUR_PROGRAMS_PATH}/${group.slug}/${program.slug}`;

export const PROGRAMS_INTRO =
  "نؤمن أن الطفل يتعلم بالنشاط والتجربة والممارسة؛ لذا نقدم برامج متنوعة تنمي القيم والمهارات، وتبني الشخصية، وتمنح الطفل تجارب تصنع ذكريات وأثراً مستداماً.";

export const PROGRAM_KINDS = {
  continuous: "برنامج مستمر",
  seasonal: "برنامج موسمي",
};

// Programs shown large on the home page and at the top of /our-programs.
export const featuredSlugs = ["qader", "summer-club", "durub", "bina"];

// Optional details per program, keyed by slug. A program without an entry (or
// without `description`) shows a "coming soon" line in the detail dialog, so
// nothing unofficial is ever displayed.
//   tagline     one short line shown on cards
//   kind        key of PROGRAM_KINDS
//   description 2-3 lines shown in the dialog
//   cover       card/dialog image (falls back to the group's placeholder photo)
//   images      gallery photos shown in the dialog
//
// TODO(content): add real descriptions and photos. Only the taglines and tags
// below were provided; everything else is intentionally empty.
export const programDetails = {
  qader: {
    tagline: "بناء الشخصية والقيم والمهارات",
    kind: "continuous",
  },
  "summer-club": {
    tagline: "صيف مليء بالتجارب والمهارات",
    kind: "seasonal",
  },
  durub: {},
  // Placeholder cover (stock photo) so it does not repeat قادر's; replace it.
  bina: { cover: kid9 },
};

// Finds a program by slug: { group, program, details, cover }.
export const findProgram = (slug) => {
  for (const group of programGroups) {
    const program = group.programs.find((item) => item.slug === slug);
    if (program) {
      const details = programDetails[slug] ?? {};
      return {
        group,
        program,
        details,
        cover: details.cover ?? group.image,
      };
    }
  }
  return null;
};
