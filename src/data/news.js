import newsPhotos from "@/data/newsPhotosData.json";
import programPhotos from "@/data/programPhotosData.json";

const EXT_SUFFIX = /_(jpe?g|png|webp)$/i;

// Cloudinary sometimes stores the same file twice: once as `name` and once as
// `name_jpg`. Keep the first copy only.
const uniquePhotos = (photos) => {
  const ids = new Set(photos.map((photo) => photo.id));
  return photos.filter((photo) => {
    const base = photo.id.replace(EXT_SUFFIX, "");
    return base === photo.id || !ids.has(base);
  });
};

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
  const photos = uniquePhotos(programPhotos.byTag[relatedProgram] ?? []);
  const cover =
    photos.find((photo) => photo.id === programPhotos.covers[relatedProgram]?.id) ??
    photos[0] ??
    null;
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

// Eight media-center albums from Downloads/الأخبار وصورها. Copy is from
// الأخبار.docx where the Word file names the story. برنامج رواح has a zip
// but no Word entry, so its program description stays.
export const newsItems = [
  folderNews("mayadeen-al-ashbal", {
    title: "ميادين الأشبال",
    excerpt: "ثلاثة ميادين تجمع المتعة والقيم",
    date: "نوفمبر 2026",
    body: [
      "نفذت جمعية وسام برنامج «ميادين الأشبال» خلال أيام 25 و26 و28 نوفمبر 2026م، بمشاركة أكثر من 110 طلاب، تضمن أكثر من 15 برنامجًا وفعالية ومذكرة قيمية تفاعلية. وتنوعت أنشطته بين ميدان الفرسان للمنافسات، وميدان الرحّال للزيارات، وميدان النشامى للكشتات والمغامرات.",
    ],
  }),
  folderNews("nadina-imgs", {
    title: "نادينا",
    excerpt: "برامج يومية لتنمية أبناء الحي",
    date: "2026",
    body: [
      "أطلقت جمعية وسام مبادرة «نادينا» لخدمة أبناء حي العزيزية والأحياء المجاورة، بمشاركة أكثر من 150 طالبًا. ويستمر البرنامج خمسة أيام أسبوعيًا خلال أيام الدراسة، مقدمًا باقة من البرامج القيمية والتعليمية والترفيهية، بإشراف كادر تربوي متخصص.",
    ],
  }),
  folderNews("nady-wissam-elramadany", {
    title: "نادي وسام الرمضاني",
    excerpt: "87 برنامجًا وفعالية",
    date: "رمضان 1447",
    body: [
      "اختتمت جمعية وسام «نادي وسام الرمضاني» بمشاركة 120 طالبًا، وتنفيذ أكثر من 87 برنامجًا وفعالية، تنوعت بين الأنشطة القيمية والثقافية والرياضية والترفيهية، في تجربة رمضانية جمعت بين التعلم والمتعة وتعزيز السلوكيات الإيجابية لدى المشاركين.",
    ],
  }),
  programNews("summer-club", "summer-club", {
    title: "نادي وسام الصيفي",
    excerpt: "صيف حافل بالإنجازات",
    date: "صيف 2026",
    body: [
      "أطلقت جمعية وسام «نادي وسام الصيفي» بمشاركة 250 طالبًا، متضمنًا أكثر من 120 برنامجًا وفعالية، إلى جانب أكثر من ثلاث زيارات ميدانية. وجمع النادي بين البرامج القيمية والمهارية والأنشطة الرياضية والترفيهية، لإثراء أوقات الطلاب خلال الإجازة الصيفية.",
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
  programNews("qader", "qader", {
    title: "نادي بناء القيمي",
    excerpt: "قيم تنمو ومهارات تُكتسب",
    date: "2026",
    body: [
      "يأتي «نادي بناء القيمي» ضمن البرامج التربوية لجمعية وسام، بهدف الإسهام في تنمية القيم والسلوكيات الإيجابية لدى النشء، وتعزيز المهارات الحياتية من خلال التعلم والتفاعل والتطبيق العملي.",
    ],
  }),
  folderNews("dawry-abtal-wissam", {
    title: "دوري أبطال وسام",
    excerpt: "منافسات رياضية بروح تربوية",
    date: "2026",
    body: [
      "نظمت جمعية وسام «دوري أبطال وسام» بمشاركة 8 فرق، على مدار خمس ساعات من المنافسات الرياضية، بإدارة حكام متخصصين. وتخللت البطولة توجيهات قيمية لتعزيز الروح الرياضية والتنافس الشريف، واختُتمت بتتويج فريق الجميح بلقب البطولة.",
    ],
  }),
  programNews("durub", "durub", {
    title: "دروب مملكتي",
    excerpt: "رحلات للتعرف على معالم الحوطة وسدير",
    date: "2026",
    body: [
      "نظمت جمعية وسام رحلة «دروب الحوطة» بمشاركة 50 طالبًا، شملت جولة تعريفية بمعالم المحافظة، وزيارة عدد من أعيانها، ومتحف آل سليم ومحمية الوعلان، إلى جانب برامج تربوية وترفيهية جمعت بين اكتشاف الموروث المحلي والمتعة المعرفية.",
      "نفذت جمعية وسام رحلة «دروب سدير» بمشاركة 50 طالبًا، للتعرف على معالم المنطقة وموروثها المحلي. وشمل البرنامج زيارة مزرعة الشبانات وإقامة أنشطة ترفيهية فيها، وزيارة بيت المهيدب وإسطبل الخيل، ضمن تجربة تجمع بين المعرفة والترفيه.",
    ],
  }),
];

export const findNews = (id) => newsItems.find((item) => item.id === id);
