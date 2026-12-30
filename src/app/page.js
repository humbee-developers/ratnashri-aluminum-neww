"use client"
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
// import { usePathname, useSearchParams  } from "next/navigation";
import FirstSection from "@/components/firstSection/page";
import AboutExperience from "@/components/aboutExperience/AboutExperience";
import "./globals.scss";
import Timeline from "@/components/timeline/page";
import Timeline1 from "@/components/timeline/page2";
import DifferenceSection from "@/components/differenceSection/differenceSection";
import PrecisionSection from "@/components/precisionSectionNew/precisionSection";
import StickySection from "@/components/stickySectionNew/page"
import BrochureForm from "@/components/brochure/brochureForm";
import Form1 from "@/components/form1New/FormNew";
import Preloader from "@/components/preloader/index";
import VideoPlayer from "@/components/videoPlayerNew/videoplayerNew";
import Blogs from "@/components/blogsCards/blogs";
import ProductRange from "@/components/productRange/productRange";

// Only one of these is ever shown, and both pull in GSAP, so keep them out of the first download.
const factoryPlaceholder = () => <div style={{ minHeight: "100vh" }} />;
const Factory = dynamic(() => import("@/components/factory/page"), {
  ssr: false,
  loading: factoryPlaceholder,
});
const FactoryMobile = dynamic(() => import("@/components/factory/pageMobile"), {
  ssr: false,
  loading: factoryPlaceholder,
});

export default function Home() {
  // const [width, setWidth] = useState<number | null>(null);
  const [width, setWidth] = useState(null);
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    handleResize(); // Initialize width
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
// Render nothing for Factory until width is initialized
  // const FactoryComponent = width !== null ? (width > 575 ? <Factory /> : <FactoryTwo />) : null;

  // BLOGS CODE
//  const pathname = usePathname();
//  const searchParams = useSearchParams();
  
  // useEffect(() => {
  //   // 👇 Create a function to handle scroll when hash is present
  //   const scrollToSection = () => {
  //     const hash = window.location.hash;
  //     if (pathname === "/" && hash === "#blogs-section") {
  //       const el = document.getElementById("blogs-section");
  //       if (el) {
  //         // Small timeout ensures render completion
  //         setTimeout(() => {
  //           el.scrollIntoView({ behavior: "smooth", block: "start" });
  //         }, 400);
  //       }
  //     }
  //   };

  //   scrollToSection();

  //   // Handle hash changes dynamically too
  //   window.addEventListener("hashchange", scrollToSection);

  //   return () => window.removeEventListener("hashchange", scrollToSection);
  // }, [pathname, searchParams]);


  //  useEffect(() => {
  //   const scrollToSection = () => {
  //     const hash = window.location.hash;

  //     if (pathname === "/" && hash === "#blogs-section") {
  //       const el = document.getElementById("blogs-section");

  //       if (el) {
  //         // Delay to ensure DOM is ready
  //         setTimeout(() => {
  //           el.scrollIntoView({ behavior: "smooth", block: "start" });

  //           // 👇 Remove the hash from the URL (without reloading)
  //           history.replaceState(
  //             null,
  //             "",
  //             window.location.pathname + window.location.search
  //           );
  //         }, 400);
  //       }
  //     }
  //   };

  //   scrollToSection();

  //   window.addEventListener("hashchange", scrollToSection);
  //   return () => window.removeEventListener("hashchange", scrollToSection);
  // }, [pathname, searchParams]);
  return (
    <>
      <Preloader />
      <main className="main">
        <FirstSection />
        <VideoPlayer />
        {width === null ? factoryPlaceholder() : width > 575 ? <Factory /> : <FactoryMobile />}
        <AboutExperience />
        <DifferenceSection />
        <Timeline />
        <Timeline1 />
        <ProductRange />
        <PrecisionSection />
        <StickySection />
        <BrochureForm />
        <Form1 />
        <Blogs />
      </main>
    </>
  );
}
