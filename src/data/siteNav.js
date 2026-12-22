import { OUR_PROGRAMS_PATH, programs } from "@/data/ourPrograms";

// Single source of truth for the megamenu structure. The navbar builds its
// menus from this list and the router builds one page per entry, so labels and
// URLs can never drift apart.
export const navSections = [
  {
    label: "عن وسام",
    basePath: "/about-wisam",
    pages: [
      { label: "من نحن (قصة وسام)", slug: "story", page: "story" },
      {
        label: "الجمعية العمومية",
        slug: "general-assembly",
        children: [
          {
            label: "أعضاء الجمعية العمومية",
            slug: "members",
            page: "assembly-members",
          },

          {
            label: "محاضر الجمعية العمومية",
            slug: "minutes",
            page: "assembly-minutes",
          },
        ],
      },
      {
        label: "مجلس الإدارة",
        slug: "board-of-directors",
        children: [
          {
            label: "أعضاء مجلس الإدارة",
            slug: "members",
            page: "board-members",
          },
          {
            label: "محاضر مجلس الإدارة",
            slug: "minutes",
            page: "board-minutes",
          },
          // { label: "القرارات", slug: "resolutions" },
        ],
      },
      {
        label: "المدير التنفيذي",
        slug: "executive-director",
        page: "executive-director",
      },
      // { label: "التوجه الاستراتيجي", slug: "strategic-dir" },
      {
        label: "الهيكل التنظيمي",
        slug: "organizational-structure",
        page: "organizational-structure",
      },
    ],
  },
  {
    label: "الحوكمة",
    basePath: "/governance",
    pages: [
      { label: "الوثائق الرسمية", slug: "official-documents", page: "governance-official-documents" },
      { label: "السياسات", slug: "policies", page: "governance-policies" },
      { label: "اللوائح", slug: "regulations", page: "governance-regulations" },
      { label: "الإجراءات", slug: "procedures", page: "governance-procedures" },
      { label: "المواثيق", slug: "charters", page: "governance-charters" },
      { label: "الإفصاح", slug: "disclosure", page: "governance-disclosure" },
      { label: "الاستثمار", slug: "investment" },
      { label: "القوائم المالية", slug: "financial-statements" },
      {
        label: "قياس الرضا",
        slug: "satisfaction",
        children: [
          { label: "قياس رضا العاملين", slug: "employees", page: "staff-satisfaction" },
          { label: "قياس رضا المستفيدين", slug: "beneficiaries", page: "beneficiary-satisfaction" },
          { label: "تقرير قياس الرضا (العاملين والمستفيدين)", slug: "satisfaction-report" },
        ],
      },
      { label: "الخطط", slug: "plans" },
    ],
  },
  {
    label: "برامجنا",
    basePath: OUR_PROGRAMS_PATH,
    // The section root is the programs page; each program has its own page.
    page: "our-programs",
    pages: programs.map(({ slug, name }) => ({
      label: name,
      slug,
      page: "program",
    })),
  },
  {
    label: "التقارير",
    basePath: "/reports",
    pages: [
      { label: "الملف التعريفي", slug: "profile", page: "profile" },
      { label: "تقرير المنجزات الربعية", slug: "quarterly-achievements" },
      {
        label: "التقارير المالية الربعية",
        slug: "quarterly-financial-reports",
        page: "quarterly-financial-reports",
      },
    ],
  },

  {
    label: "تواصل معنا",
    basePath: "/contact",
    pages: [
      { label: "زرنا ", slug: "visit", page: "visit" },
      { label: "شاركنا رأيك", slug: "feedback", page: "feedback" },
      { label: "اتصل بنا", slug: "contact-us", page: "contact-us" },
      {
        label: "قيم تجربتك معنا",
        slug: "rate-experience",
        page: "rate-experience",
      },
    ],
  },
  {
    label: "المركز الإعلامي",
    basePath: "/media-center",
    pages: [
      { label: "الشواهد (صور)", slug: "photos", page: "photos" },
      { label: "المشاهد (فيديو)", slug: "videos", page: "videos" },
      {
        label: "الهوية البصرية",
        slug: "visual-identity",
        children: [
          {
            label: "شعار جمعية وسام",
            slug: "logo",
            page: "brand-logo",
          },
          {
            label: "دليل الهوية البصرية",
            slug: "guidelines",
            page: "brand-guidelines",
          },
        ],
      },
    ],
  },
  {
    label: "انضم لفريقنا",
    basePath: "/join-us",
    pages: [
      { label: "تطوع", slug: "volunteer", page: "volunteer" },
      { label: "توظيف", slug: "careers", page: "careers" },
    ],
  },
];
