import { lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import MasterLayout from "./layout/MasterLayout";
import Home from "@/pages/home/Home";
import { navSections } from "@/data/siteNav";

// Every page except Home is its own chunk, so a visitor only downloads the
// code for the pages they open. <Suspense> lives in MasterLayout.
const SectionPage = lazy(() => import("@/pages/section/SectionPage"));
const Programs = lazy(() => import("@/pages/programs/Programs"));
const ProgramDetail = lazy(() => import("@/pages/programs/ProgramDetail"));
const Products = lazy(() => import("@/pages/products/Products"));
const Memberships = lazy(() => import("@/pages/memberships/Memberships"));
const Join = lazy(() => import("@/pages/join/Join"));
const MediaCenterPage = lazy(() => import("@/pages/media/MediaCenterPage"));
const NewsPage = lazy(() => import("@/pages/media/NewsPage"));
const NewsDetail = lazy(() => import("@/pages/media/NewsDetail"));
const PhotosPage = lazy(() => import("@/pages/media/PhotosPage"));
const VideosPage = lazy(() => import("@/pages/media/VideosPage"));
const BrandLogoPage = lazy(() => import("@/pages/media/BrandLogoPage"));
const BrandGuidelinesPage = lazy(() => import("@/pages/media/BrandGuidelinesPage"));
const VisitUs = lazy(() => import("@/pages/contact/VisitUs"));
const ShareFeedback = lazy(() => import("@/pages/contact/ShareFeedback"));
const ContactUs = lazy(() => import("@/pages/contact/ContactUs"));
const RateExperience = lazy(() => import("@/pages/contact/RateExperience"));
const Volunteer = lazy(() => import("@/pages/join/Volunteer"));
const Careers = lazy(() => import("@/pages/join/Careers"));
const NotFound = lazy(() => import("@/pages/not-found/NotFound"));
const Story = lazy(() => import("@/pages/about/Story"));
const AssemblyMembers = lazy(() => import("@/pages/about/AssemblyMembers"));
const AssemblyMinutes = lazy(() => import("@/pages/about/AssemblyMinutes"));
const BoardMembers = lazy(() => import("@/pages/about/BoardMembers"));
const BoardMinutes = lazy(() => import("@/pages/about/BoardMinutes"));
const ExecutiveDirector = lazy(() => import("@/pages/about/ExecutiveDirector"));
const OrganizationalStructure = lazy(() => import("@/pages/about/OrganizationalStructure"));
const QuarterlyFinancialReports = lazy(() => import("@/pages/reports/QuarterlyFinancialReports"));
const AssociationProfile = lazy(() => import("@/pages/reports/AssociationProfile"));
const OurProgramsPage = lazy(() => import("@/pages/programs/OurProgramsPage"));
const ProgramPage = lazy(() => import("@/pages/programs/ProgramPage"));
const BeneficiarySatisfaction = lazy(() => import("@/pages/governance/BeneficiarySatisfaction"));
const StaffSatisfaction = lazy(() => import("@/pages/governance/StaffSatisfaction"));
const GovernanceDocuments = lazy(() => import("@/pages/governance/GovernanceDocuments"));

// One shared page per governance documents folder (see src/data/governance.js).
const governancePage = (category) => {
  const Page = () => <GovernanceDocuments category={category} />;
  return Page;
};

// Megamenu entries that have a richer page than the shared placeholder.
const specialPages = {
  story: Story,
  "assembly-members": AssemblyMembers,
  "assembly-minutes": AssemblyMinutes,
  "board-members": BoardMembers,
  "board-minutes": BoardMinutes,
  "executive-director": ExecutiveDirector,
  "organizational-structure": OrganizationalStructure,
  "quarterly-financial-reports": QuarterlyFinancialReports,
  profile: AssociationProfile,
  "our-programs": OurProgramsPage,
  program: ProgramPage,
  visit: VisitUs,
  feedback: ShareFeedback,
  "contact-us": ContactUs,
  "rate-experience": RateExperience,
  volunteer: Volunteer,
  careers: Careers,
  "beneficiary-satisfaction": BeneficiarySatisfaction,
  "staff-satisfaction": StaffSatisfaction,
  "governance-policies": governancePage("policies"),
  "governance-regulations": governancePage("regulations"),
  "governance-procedures": governancePage("procedures"),
  "governance-charters": governancePage("charters"),
  "governance-disclosure": governancePage("disclosure"),
  "governance-official-documents": governancePage("official-documents"),
};

const pageElement = (page, fallback) => {
  const Special = page ? specialPages[page] : null;
  return Special ? <Special /> : <SectionPage {...fallback} />;
};

// One index redirect + one page per megamenu entry, plus one more per nested
// (hover sub-column) entry, so every link in the navbar — top-level or
// nested — always resolves to a real, recognizable page. An entry with
// children has no page of its own and redirects to its first child.
// A section or entry with its own `page` renders it directly instead of
// redirecting (used by "برامجنا", whose root is the programs page).
const navRoutes = navSections.filter((s) => s.basePath !== "/media-center").flatMap(
  ({ label: section, basePath, page: sectionPage, pages }) => [
  {
    path: basePath,
    element: sectionPage ? (
      pageElement(sectionPage, { section, title: section })
    ) : (
      <Navigate to={`${basePath}/${pages[0].slug}`} replace />
    ),
  },
  ...pages.flatMap(({ label, slug, page, children }) => {
    const path = `${basePath}/${slug}`;

    const route = {
      path,
      element: children && !page ? (
        <Navigate to={`${path}/${children[0].slug}`} replace />
      ) : (
        pageElement(page, { section, title: label })
      ),
    };

    const childRoutes = (children ?? []).map((child) => ({
      path: `${path}/${child.slug}`,
      element: pageElement(child.page, {
        section,
        parent: label,
        title: child.label,
      }),
    }));

    return [route, ...childRoutes];
  }),
]);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MasterLayout />,
    children: [
      // Pathless route: keeps the navbar/footer around both page content and
      // errors thrown while rendering a page.
      {
        errorElement: <NotFound />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "/programs",
            element: <Programs />,
          },
          {
            path: "/programs/:id",
            element: <ProgramDetail />,
          },
          {
            path: "/products",
            element: <Products />,
          },
          {
            path: "/memberships",
            element: <Memberships />,
          },
          {
            path: "/join",
            element: <Join />,
          },
          {
            path: "/media-center",
            element: <MediaCenterPage />,
            children: [
              { index: true, element: <Navigate to="photos" replace /> },
              { path: "news", element: <NewsPage /> },
              { path: "photos", element: <PhotosPage /> },
              { path: "videos", element: <VideosPage /> },
              {
                path: "visual-identity",
                element: <Navigate to="/media-center/visual-identity/logo" replace />,
              },
              { path: "visual-identity/logo", element: <BrandLogoPage /> },
              {
                path: "visual-identity/guidelines",
                element: <BrandGuidelinesPage />,
              },
            ],
          },
          {
            path: "/media-center/news/:id",
            element: <NewsDetail />,
          },
          {
            path: "/privacy",
            element: <SectionPage section="قانوني" title="سياسة الخصوصية" />,
          },
          {
            path: "/terms",
            element: <SectionPage section="قانوني" title="الشروط والأحكام" />,
          },
          ...navRoutes,
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
