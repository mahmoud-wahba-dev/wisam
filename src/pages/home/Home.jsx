import { useEffect } from "react";
import { useLocation } from "react-router";
import HappenNow from "./components/HappenNow";
import Hero from "./components/Hero";
import TodaySlider from "./components/TodaySlider";
import OurProducts from "./components/OurProducts";
import Marafeqna from "./components/OurPrograms";
import News from "./components/News";
// import Packages from "./components/Packages";
import DownloadApp from "./components/DownloadApp";
import Stats from "./components/Stats";
import Partners from "./components/Partners";

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <Hero />
      <Marafeqna />
      <News />
      <HappenNow />
      <TodaySlider />
      <OurProducts />
      <Stats />
      {/* <Packages /> */}
      <DownloadApp />
      <Partners />
    </>
  );
};

export default Home;
