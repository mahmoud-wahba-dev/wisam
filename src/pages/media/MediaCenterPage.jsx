import { NavLink, Outlet, useLocation } from "react-router";
import { Camera, Film } from "lucide-react";
import Breadcrumbs from "@/componets/ui/Breadcrumbs";

const tabs = [
  { label: "شواهد (صور)", to: "/media-center/photos", icon: Camera },
  { label: "مشاهد (فيديو)", to: "/media-center/videos", icon: Film },
];

const MediaCenterPage = () => {
  const { pathname } = useLocation();
  const activeTab = tabs.find((t) => pathname.startsWith(t.to));

  return (
    <section className="brand-gradient min-h-[70vh] pt-36 pb-20 text-white sm:pt-44">
      <div className="container">
        <Breadcrumbs
          items={["المركز الإعلامي", activeTab?.label]}
        />

        <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
          المركز الإعلامي
        </h1>

        <div
          role="tablist"
          className="mt-8 flex flex-wrap gap-2"
        >
          {tabs.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              role="tab"
              className={({ isActive }) =>
                `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                }`
              }
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </div>

        <Outlet />
      </div>
    </section>
  );
};

export default MediaCenterPage;
