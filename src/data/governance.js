// Governance documents (الحوكمة). Every PDF under src/assets/files/hawkma is
// picked up automatically: to add a document, drop its PDF into the right
// folder and deploy. Filenames look like
// "WSM-GOV-2027-07 - سياسة تعارض المصالح.pdf"; disclosure files have no code.
const ROOT = "/src/assets/files/hawkma/";

const files = import.meta.glob("/src/assets/files/hawkma/**/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const CODE_RE = /^(WSM-GOV-\d{4}-\d+)\s*-\s*(.+)$/;

const docs = Object.entries(files).map(([path, file]) => {
  const [folder, ...rest] = path.slice(ROOT.length).split("/");
  const name = rest.join("/").replace(/\.pdf$/i, "").trim();
  const match = name.match(CODE_RE);
  const code = match ? match[1] : null;
  const title = match ? match[2].trim() : name;
  return { id: code ?? title, folder, code, title, file };
});

const byCodeThenTitle = (a, b) =>
  (a.code ?? "￿").localeCompare(b.code ?? "￿", "en", { numeric: true }) ||
  a.title.localeCompare(b.title, "ar");

export const governanceCategories = {
  policies: {
    folder: "01 السياسات",
    title: "السياسات",
    intro:
      "السياسات المعتمدة لجمعية وسام التي تنظم عملها وتضمن الشفافية والنزاهة. اختر السياسة لعرضها داخل الصفحة أو تحميلها.",
  },
  regulations: {
    folder: "02 اللوائح",
    title: "اللوائح",
    intro:
      "اللوائح التنظيمية المعتمدة لجمعية وسام في الشؤون المالية والإدارية والموارد البشرية. اختر اللائحة لتتصفحها كتابًا تفاعليًا أو تحمّلها.",
    // Shown as a page-turning book instead of the browser's PDF viewer.
    viewer: "book",
  },
  procedures: {
    folder: "03 الإجراءات والآليات",
    title: "الإجراءات",
    intro:
      "الإجراءات والآليات المعتمدة التي تتبعها جمعية وسام في أعمالها اليومية. اختر الإجراء لعرضه داخل الصفحة أو تحميله.",
  },
  charters: {
    folder: "04 المواثيق",
    title: "المواثيق",
    intro:
      "المواثيق الأخلاقية التي يلتزم بها العاملون في جمعية وسام. اختر الميثاق لعرضه داخل الصفحة أو تحميله.",
  },
  disclosure: {
    folder: "05 الإفصاح",
    title: "الإفصاح",
    intro:
      "إفصاحات جمعية وسام المعتمدة، التزامًا بمبادئ الشفافية والإفصاح. اختر الإفصاح لعرضه داخل الصفحة أو تحميله.",
  },
  "official-documents": {
    folder: "الوثائق-الرسميه",
    title: "الوثائق الرسمية",
    intro:
      "الوثائق الرسمية لجمعية وسام، بما يشمل شهادة الترخيص والنظام الأساسي وخطابات التشكيل. اختر الوثيقة لعرضها داخل الصفحة أو تحميلها.",
  },
};

export const getGovernanceDocs = (key) => {
  const folder = governanceCategories[key]?.folder;
  return docs.filter((doc) => doc.folder === folder).sort(byCodeThenTitle);
};
