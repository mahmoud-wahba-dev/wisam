import newsPhotos from "@/data/newsPhotosData.json";
import programPhotos from "@/data/programPhotosData.json";

const folderNews = (id, { title, excerpt, date, body }) => {
  const photos = newsPhotos[id] ?? [];
  return {
    id,
    title,
    excerpt,
    date,
    body,
    cover: photos[0] ?? null,
    photos,
  };
};

const programNews = (id, relatedProgram, { title, excerpt, date, body }) => {
  const photos = programPhotos.byTag[relatedProgram] ?? [];
  const cover =
    programPhotos.covers[relatedProgram] ?? photos[0] ?? null;
  return {
    id,
    relatedProgram,
    title,
    excerpt,
    date,
    body,
    cover,
    photos,
  };
};

// Real media-center أخبار: local folders uploaded to Cloudinary, plus summer-club
// / rawah galleries already synced for programs.
export const newsItems = [
  folderNews("mayadeen-al-ashbal", {
    title: "ميادين الأشبال",
    excerpt:
      "لقطات من برنامج ميادين الأشبال التربوي التفاعلي الذي يجمع الحكايات النبوية والأنشطة والتحديات الجماعية.",
    date: "ديسمبر 2026",
    body: [
      "ميادين الأشبال برنامج تربوي تفاعلي يجمع بين الحكايات النبوية والأنشطة والتحديات الجماعية، ويتناول ميادين التميز والعلم والكرم والشجاعة والمبادرة.",
      "يهدف البرنامج إلى تعزيز القيم الإيجابية لدى الأشبال، وتنمية روح المنافسة الشريفة والتعاون والمبادرة، وتحويل الدروس المستفادة إلى ممارسات عملية.",
    ],
  }),
  programNews("summer-club", "summer-club", {
    title: "نادي وسام الصيفي",
    excerpt:
      "صور من نادي وسام الصيفي: غرس القيم النبوية والأنشطة الهادفة في بيئة آمنة وملهمة خلال الإجازة.",
    date: "صيف 2026",
    body: [
      "مشروع نادي وسام الصيفي يجمع بين غرس القيم النبوية والأنشطة الهادفة في بيئة آمنة وملهمة تبني شخصية النشء وتعزز سلوكهم القيمي.",
      "نستثمر الإجازة لبناء قيم وتعزيز سلوك وتكوين مهارة واستقطاب مميزين.",
    ],
  }),
  programNews("rawah", "rawah", {
    title: "برنامج رواح",
    excerpt:
      "صور من برنامج رواح القيمي الترويحي الذي يدمج تعليم القيم مع الأنشطة الترفيهية الموجهة.",
    date: "2026",
    body: [
      "برنامج رواح مبادرة متكاملة تجمع بين المناشط القيمية والترويحية بطريقة تكاملية، حيث تعزز كل منها الأخرى.",
      "يستهدف البرنامج طلاب المرحلتين الابتدائية والمتوسطة، ويعمل على بناء شخصياتهم من خلال دمج تعليم القيم الهادفة مع الأنشطة الترفيهية الموجهة.",
    ],
  }),
  folderNews("nady-wissam-elramadany", {
    title: "نادي وسام الرمضاني",
    excerpt:
      "لحظات من نادي وسام الرمضاني وأنشطته التربوية خلال شهر رمضان المبارك.",
    date: "رمضان 1447",
    body: [
      "نادي وسام الرمضاني مساحة تربوية تجمع المشاركين حول أنشطة قيمية وترفيهية هادفة خلال الشهر الفضيل.",
    ],
  }),
  folderNews("dawry-abtal-wissam", {
    title: "دوري أبطال وسام",
    excerpt:
      "صور من دوري أبطال وسام والمنافسات الرياضية والقيمية التي تجمع المشاركين بروح الفريق.",
    date: "2026",
    body: [
      "دوري أبطال وسام فعالية تجمع بين المنافسة الرياضية الشريفة والقيم التربوية في أجواء جماعية محفّزة.",
    ],
  }),
  folderNews("nadina-imgs", {
    title: "نادينا",
    excerpt:
      "لقطات من أنشطة نادينا ومشاركات الأبناء في برامج الجمعية.",
    date: "2026",
    body: [
      "مجموعة صور من أنشطة نادينا تعكس تفاعل المشاركين وحيوية البرامج التي تقدمها جمعية وسام.",
    ],
  }),
];

export const findNews = (id) => newsItems.find((item) => item.id === id);
