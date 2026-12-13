import bandar from "@/assets/imgs/board/bandar.jpg";
import mohamedElfawzan from "@/assets/imgs/board/mohamed-elfawzan.jpg";
import omar from "@/assets/imgs/board/omar.jpg";
import mubarak from "@/assets/imgs/board/mubarak.jpg";
import ibrahim from "@/assets/imgs/board/ibrahim.jpg";
import crownPrince from "@/assets/imgs/story/crown-prince.webp";
import assemblyMinutesPdf from "@/assets/files/محضر_اجتماع_الجمعية_العمومية_العادية_1.pdf";
import boardDecision1 from "@/assets/files/قرار اجتماع مجلس الإدارة -ت- 1.pdf";
import boardDecision2 from "@/assets/files/قرار اجتماع مجلس الإدارة -ت-2.pdf";
import boardDecision3 from "@/assets/files/قرار اجتماع مجلس الإدارة -ت-3.pdf";
import boardTopics4 from "@/assets/files/محاور اجتماع مجلس الإدارة -ت-4.pdf";
import organizationalStructurePdf from "@/assets/files/الهيكل التنظيمي.pdf";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/data/contact";

// Copy for the "عن وسام" pages, taken from the association's profile and bylaws.

export const SLOGAN = "بسواعد أبنائنا | نبني مملكتنا";

export const story = {
  title: "قصة وسام",
  pillars: ["نغرس قيمًا", "نبني جيلًا", "نصنع أثرًا"],
  lead: "كل حكاية عظيمة تبدأ من فكرة بسيطة",
  year: "2014م",
  // Qader celebration photo (2400×1600). Cloudinary crops it to the tall
  // timeline frame. The previous local photo stays in `story/side.jpg`.
  sidePhoto: {
    id: "0E1A1305",
    version: 1796309398,
    width: 2400,
    height: 1600,
  },
  sideImageAlt: "مشاركو برنامج قادر القيمي يحتفلون بشهاداتهم",
  crownPrinceImage: crownPrince,
  // Read top to bottom, the chapter texts are the full story. Each title is a
  // phrase from that same text.
  chapters: [
    {
      title: "بدأت بفكرة",
      text: "ففي عام 2014م أطلقنا مبادرة نوعية قيمية بإحدى المدارس في مدينتنا الجميلة الرياض حملت اسم قادر",
    },
    {
      title: "ونمت بطموح",
      text: "كانت مبادرة واعدة في بدايتها ممتدة في أثرها (فأزهرت وأثمرت)",
    },
    {
      title: "واستقرّت برسالةٍ صنعت أثرًا",
      text: "رحلةٌ بدأت بفكرة ونمت بطموح واستقرّت برسالةٍ صنعت أثرًا، طفل الأمس ذو 10 ربيعًا نما وازدهر والتحق بالركب الجامعي ليبدأ قيادة المبادرة التي نشأ بها",
    },
  ],
  quote: {
    name: "ولي العهد الأمير محمد بن سلمان آل سعود",
    honorific: "حفظه الله",
    roles: ["ولي العهد", "رئيس مجلس الوزراء"],
    intro:
      "وحفظ الله ولي العهد صاحب السمو الملكي الأمير محمد بن سلمان آل سعود حين قال:",
    text: "بسواعد أبنائها قامت هذه الدولة",
    portraitLabel: "ولي العهد الأمير محمد بن سلمان آل سعود حفظه الله",
  },
};

export const assemblyMembers = [
  "مساعد سعود عبدالله التمامي",
  "محمد أحمد محمد الحمدان",
  "مبارك فهد مبارك الهويشل",
  "عبدالله محمد بن علي الرسي",
  "بندر بن عايد الرقاص",
  "عاصم عبدالله عبدالعزيز الغيث",
  "إبراهيم عبدالله بن عبدالعزيز المطلق",
  "عبدالملك حمد محمد الشثري",
  "عمر محمد عبدالله الخطاف",
  "عبدالعزيز عبدالله عبدالعزيز السيف",
];

// From the association's bylaws, shown under the general assembly members.
export const assemblyArticles = [
  {
    title: "المادة الثالثة",
    text: "للجمعية شخصيتها الاعتبارية ويمثلها رئيس مجلس الإدارة حسب اختصاصاته الواردة في هذه اللائحة، ويجوز بقرار من الجمعية العمومية تفويضه فيما يزيد على ذلك.",
  },
  {
    title: "المادة الرابعة",
    // TODO: the source continues «، والنطاق الجغرافي لخدماتها …» on its next
    // page. Add the rest of the sentence once that page is available.
    text: "يكون مقر الجمعية الرئيس في منطقة الرياض بمدينة الرياض.",
  },
];

// Minutes of the general assembly meetings, shown on the minutes page.
export const assemblyMinutes = [
  {
    id: "ordinary-1",
    title: "محضر اجتماع الجمعية العمومية العادية",
    description:
      "محضر الاجتماع الأول للجمعية العمومية العادية، متاح للاطلاع والتحميل بصيغة PDF.",
    session: "الاجتماع الأول",
    year: "2026م",
    pages: 3,
    file: assemblyMinutesPdf,
  },
];

// Documents from the board of directors meeting, shown on the minutes page.
export const boardMinutes = [
  {
    id: "decision-1",
    order: 1,
    title: "قرار اجتماع مجلس الإدارة",
    part: "ت-1",
    pages: 2,
    file: boardDecision1,
  },
  {
    id: "decision-2",
    order: 2,
    title: "قرار اجتماع مجلس الإدارة",
    part: "ت-2",
    pages: 1,
    file: boardDecision2,
  },
  {
    id: "decision-3",
    order: 3,
    title: "قرار اجتماع مجلس الإدارة",
    part: "ت-3",
    pages: 3,
    file: boardDecision3,
  },
  {
    id: "topics-4",
    order: 4,
    title: "محاور اجتماع مجلس الإدارة",
    part: "ت-4",
    pages: 1,
    file: boardTopics4,
  },
];

// Photo/name supplied by the association. TODO: add the director's direct
// phone number; it currently falls back to the main line.
export const executiveDirector = {
  name: "محمد بن صالح الفوزان",
  role: "المدير التنفيذي",
  bio: "يتولى الإدارة التنفيذية للجمعية وقيادة فرق العمل لتنفيذ البرامج والمبادرات وتحقيق أهداف الجمعية.",
  photo: mohamedElfawzan,
  email: "11abomalek@gmail.com",
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_HREF,
  whatsappHref: WHATSAPP_HREF,
};

// Organizational chart document (PDF kept as optional download).
export const organizationalStructure = {
  title: "الهيكل التنظيمي",
  description:
    "الهيكل التنظيمي لجمعية وسام، يوضح الوحدات الإدارية وارتباطاتها التنظيمية.",
  pages: 1,
  file: organizationalStructurePdf,
};

// Live org chart hierarchy — content mirrors the association PDF chart.
export const organizationalChart = {
  top: [
    { id: "assembly", title: "الجمعية العمومية", level: "governance" },
    { id: "board", title: "مجلس الإدارة", level: "governance" },
  ],
  executive: {
    id: "ceo",
    title: "المدير التنفيذي",
    level: "executive",
  },
  assistant: {
    id: "admin-assistant",
    title: "المساعد الإداري",
    level: "support",
  },
  departments: [
    { id: "finance-admin", title: "الشؤون المالية والإدارية", tone: "navy" },
    { id: "programs", title: "البرامج والمشاريع", tone: "teal" },
    { id: "pr", title: "العلاقات العامة والاتصال", tone: "primary" },
    { id: "fundraising", title: "تنمية الموارد المالية", tone: "accent" },
  ],
};

// `featured` members get the large cards at the top of the page. Replace the
// files in assets/imgs/board with higher-resolution originals when available; a
// member without `photo` gets an initial-letter avatar.
export const boardMembers = [
  { name: "بندر بن عايد الرقاص", role: "رئيس مجلس الإدارة", photo: bandar, featured: true },
  { name: "عمر بن محمد الخطاف", role: "نائب رئيس مجلس الإدارة", photo: omar, featured: true },
  { name: "مبارك بن فهد الهويشل", role: "عضو مجلس الإدارة", photo: mubarak },
  { name: "إبراهيم بن عبد الله المطلق", role: "عضو مجلس الإدارة", photo: ibrahim },
  { name: "عاصم بن عبد الله الغيث", role: "عضو مجلس الإدارة" },
];
