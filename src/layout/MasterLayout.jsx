import { Suspense, useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import AOS from "aos";
import Footer from "./Footer";
import Navbar from "./Navbar";

const MasterLayout = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 950,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <>
      <Navbar />
      <main className="min-h-[70vh]">
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
};

export default MasterLayout;
