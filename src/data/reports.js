import q1 from "@/assets/files/reports/التقرير_المالي_لجمعية_وسام_لتنمية_الطفل_للربع_الاول_2026.pdf";
import q2 from "@/assets/files/reports/التقرير_المالي_لجمعية_وسام_للربع_الثاني_2026م.pdf";
import q3 from "@/assets/files/reports/التقرير_المالي_لجمعية_وسام_للربع_الثالث_2026م.pdf";

import profilePdf from "@/assets/files/reports/الملف_التعريفي_لجمعية_وسام_2026م.pdf";

// Association profile. The PDF is ~12 MB (compressed from 69 MB); the original
// is kept outside the repo (../wissam-originals).
export const associationProfile = {
  title: "الملف التعريفي",
  description:
    "الملف التعريفي المعتمد لجمعية وسام لعام 2026م، يتعرف من خلاله على رسالتنا وبرامجنا ومنجزاتنا.",
  pages: 27,
  size: "12 ميغابايت",
  file: profilePdf,
};

// Quarterly financial reports, newest first.
export const financialReports = {
  title: "التقارير المالية الربعية",
  intro:
    "التقارير المالية لجمعية وسام لعام 2026م، متاحة للاطلاع والتحميل. اختر الربع لعرض التقرير داخل الصفحة.",
  items: [
    {
      id: "q3-2026",
      quarter: "الربع الثالث",
      year: "2026م",
      pages: 5,
      file: q3,
    },
    {
      id: "q2-2026",
      quarter: "الربع الثاني",
      year: "2026م",
      pages: 5,
      file: q2,
    },
    {
      id: "q1-2026",
      quarter: "الربع الأول",
      year: "2026م",
      pages: 5,
      file: q1,
    },
  ],
};
