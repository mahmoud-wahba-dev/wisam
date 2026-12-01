import { OUR_PROGRAMS_PATH, programGroups } from "@/data/ourPrograms";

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
          { label: "القرارات", slug: "resolutions" },
        ],
      },
      {
        label: "المدير التنفيذي",
        slug: "executive-director",
        page: "executive-director",
      },
      { label: "التوجه الاستراتيجي", slug: "strategic-dir" },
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
      { label: "  اللوائح و السياسات", slug: "policies-and-regulations" },

      { label: "الافصاح", slug: "legal-documents" },

      { label: "الاستثمار", slug: "committees" },
      { label: "القوائم المالية", slug: "financial-statements" },
      { label: "المحاضر والتوصيات", slug: "minutes-and-recommendations" },
    ],
  },
  {
    label: "برامجنا",
    basePath: OUR_PROGRAMS_PATH,
    // The section root and every group render the shared programs page (no
    // redirect), so closing a program dialog can return to /our-programs.
    page: "our-programs",
    // One entry per group, with its programs as children. Every program opens
    // the shared programs page, which shows that program's detail dialog.
    pages: programGroups.map(({ slug, title, programs }) => ({
      label: title,
      slug,
      page: "our-programs",
      children: programs.map((program) => ({
        label: program.name,
        slug: program.slug,
        page: "our-programs",
      })),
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
      { label: "المركز الاعلامي", slug: "news", page: "news" },
      // { label: "جمال اللقطة | صور", slug: "photos" },
      // { label: "روعة اللحظة | فديو", slug: "videos" },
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
