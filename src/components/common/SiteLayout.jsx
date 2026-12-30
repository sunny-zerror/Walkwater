"use client";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import LenisScroll from "@/components/common/LenisScroll";
import PageSwitch from "@/components/common/PageSwitch";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { ViewTransitions } from "next-view-transitions";
import Reveals from "../animation/Reveals";
import { markNavigated } from "@/utils/navigation";
import { usePageCount } from "@/utils/pageReady";
import "@/utils/viewTransition";

gsap.registerPlugin(ScrollTrigger);

export default function SiteLayout({ children }) {
  const pathname = usePathname();
  // Goes up each time a page is in place; 0 until the first one is
  const pageCount = usePageCount();
  const openedPath = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    window.addEventListener("popstate", markNavigated);
    return () => window.removeEventListener("popstate", markNavigated);
  }, []);

  // Every page opens at the top, unless its link points at a part of it (/industry/...#sub-sectors)
  useEffect(() => {
    const goTo = (target, offset = 0) => {
      if (window.lenis) {
        window.lenis.resize();
        window.lenis.scrollTo(target, { immediate: true, force: true, offset });
      } else {
        window.scrollTo({ top: (target ? target.getBoundingClientRect().top + window.scrollY : 0) + offset, behavior: "instant" });
      }
    };

    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) goTo(target, -parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
    else if (openedPath.current !== pathname) goTo(0);
    openedPath.current = pathname;

    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
      window.lenis?.resize();
    }, 500);

    return () => clearTimeout(timeout);
  }, [pathname, pageCount]);

  return (
    <ViewTransitions>
      {pageCount > 0 && <Reveals key={pageCount} />}
      <LenisScroll>
        <Header />
        <main>
          <PageSwitch>{children}</PageSwitch>
        </main>
        <footer>
          <Footer />
        </footer>
      </LenisScroll>
    </ViewTransitions>
  );
}
