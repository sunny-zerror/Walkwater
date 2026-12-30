"use client";
import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useTransitionRouter } from 'next-view-transitions';
import { RiArrowDownSLine } from '@remixicon/react';
import CustomLink from './CustomLink';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { navItems, recentInsights } from '@/data/navData';
import Button from './Button';
import { hasNavigated, heroIntroDone, markNavigated } from '@/utils/navigation';

// Reading pages have no photo behind the header, so the bar is white there from the start
const plainPages = /^\/(insights\/(?!category\/)|case-studies\/)/;

// How long an open menu gets to close before the clicked page opens
const CLOSE_TIME = 420;

// ─── Recent Insights Sidebar ────────────────────────────────────────────────
const RecentInsightsSidebar = () => (
  <div data-panel-item className="p-5 w-full md:w-120 shrink-0 bg-tint  rounded-2xl">
    <h6 className="font-semibold pb-2  border-b border-mist text-blue mb-4">
      Recent Insights
    </h6>
    <div className="space-y-4">
      {recentInsights.map((insight, i) => (
        <CustomLink
          key={i}
          href={insight.href}
          className="flex gap-4 group border-b pb-4 border-mist last:border-none last:pb-0 group items-stretch"
        >
          <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-placeholder relative ">
            <Image
              src={insight.image}
              alt=""
              fill
              sizes="96px"
              className="object-cover group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <div className="flex flex-col justify-between min-w-0 pt-1">
            <p className=" leading-tight font-semibold text-blue group-hover:text-green transition-colors line-clamp-2">
              {insight.title}
            </p>
            <p className=" text-sm text-slate mt-2">{insight.date}</p>
          </div>
        </CustomLink>
      ))}
    </div>
  </div>
);

// ─── Dropdown Panel ─────────────────────────────────────────────────────────

const DropdownPanel = ({ navItem }) => (
  <div className="flex gap-8 ">
    <div className="flex-1 pt-5 pb-0">
      <h6 data-panel-item className="pb-2 border-b border-mist font-semibold text-blue tracking-wide mb-6">
        {navItem.label}
      </h6>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {navItem.items.map((item, i) => (
          <CustomLink
            key={i}
            href={item.href}
            data-panel-item
            className="flex gap-4 hover:pl-6 hover:bg-tint border border-transparent rounded-xl hover:border-line transition-[padding,background-color,border-color] duration-300 p-4 group items-start"
          >
            {item.icon ? (
              <div className="w-10 h-10 rounded-xl bg-tint border border-line flex items-center justify-center shrink-0">
                <Image src={item.icon} width={20} height={20} alt="" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-tint border border-line flex items-center justify-center shrink-0" />
            )}
            <div>
              <p className="text-base font-semibold text-blue group-hover:text-green transition-colors mb-1">
                {item.label}
              </p>
              <p className="text-sm text-slate w-[85%] leading-tight">
                {item.desc}
              </p>
            </div>
          </CustomLink>
        ))}
      </div>
    </div>
    <RecentInsightsSidebar />
  </div>
);


// ─── Main Header ────────────────────────────────────────────────────────────
const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  // Last opened panel, kept so the sheet still has its content while it slides away
  const [panelIndex, setPanelIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileNav, setExpandedMobileNav] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const timeoutRef = useRef(null);
  const headerRef = useRef(null);
  const sheetRef = useRef(null);
  const sheetOpenRef = useRef(false);
  // Set from a click in an open menu until its page is asked for
  const leavingRef = useRef(null);
  const router = useTransitionRouter();
  const pathname = usePathname();
  // Which part of the site the current page belongs to: "/expertise" for /expertise/talent-core
  const section = `/${pathname.split("/")[1]}`;

  const activeNav = activeDropdown !== null ? navItems[activeDropdown] : null;
  const hasDropdown = Boolean(activeNav && activeNav.items);
  const panelNav = panelIndex !== null ? navItems[panelIndex] : null;

  // A white sheet (desktop dropdown or mobile menu) sits behind the nav, so the bar itself stays clear
  const isSheetOpen = hasDropdown || isMobileMenuOpen;

  // Transparent over a page's hero; solid once scrolled, on other pages, or with a sheet open
  const isSolid = plainPages.test(pathname) || isScrolled || isSheetOpen;

  const openDropdown = (index) => {
    if (leavingRef.current) return;
    clearTimeout(timeoutRef.current);
    setActiveDropdown(index);
    setPanelIndex(index);
  };

  const closeDropdown = () => {
    clearTimeout(timeoutRef.current);
    setActiveDropdown(null);
  };

  // With a menu open, a link closes it first and then opens its page, which loads in the meantime.
  // Ctrl/middle clicks (new tab) and links to other sites work as usual.
  const closeThenOpen = (e) => {
    const link = e.target.closest("a[href^='/']");
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!isSheetOpen && !leavingRef.current) return;

    e.preventDefault();
    e.stopPropagation();
    if (leavingRef.current) return;

    const href = link.getAttribute("href");
    router.prefetch(href);
    closeDropdown();
    setIsMobileMenuOpen(false);
    leavingRef.current = setTimeout(() => {
      leavingRef.current = null;
      markNavigated();
      router.push(href);
    }, CLOSE_TIME);
  };

  const handleHeaderEnter = () => {
    clearTimeout(timeoutRef.current);
  };

  const handleHeaderLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  // A new page starts with every menu closed
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    setIsScrolled(false);
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutRef.current);
      clearTimeout(leavingRef.current);
    }
  }, []);

  // Freeze the page (Lenis and native scroll) while the dropdown or mobile menu is open
  useEffect(() => {
    if (!isSheetOpen) return;
    const html = document.documentElement;
    const header = headerRef.current;
    // Pad by the scrollbar width so the page and the fixed header don't jump when it disappears
    const scrollbar = window.innerWidth - html.clientWidth;

    window.lenis?.stop();
    html.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    if (header) header.style.paddingRight = `${scrollbar}px`;

    return () => {
      window.lenis?.start();
      html.style.overflow = "";
      document.body.style.paddingRight = "";
      if (header) header.style.paddingRight = "";
    };
  }, [isSheetOpen]);

  useGSAP(() => {
    const slideIn = () => gsap.to(headerRef.current, { transform: "translateY(0)", duration: 0.6, delay: 0.75, ease: "power3.out" })

    // On a hard load of home, wait for the hero intro to finish; everywhere else slide straight in
    if (pathname !== "/" || hasNavigated || heroIntroDone) {
      slideIn()
      return
    }
    window.addEventListener("hero-intro-done", slideIn, { once: true })
    return () => window.removeEventListener("hero-intro-done", slideIn)
  })

  // Dropdown sheet: slides down with an expo ease and its items stagger in; closing plays it back
  // (items out, then the sheet back up). Switching menus while open only re-staggers the items.
  useGSAP(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const items = sheet.querySelectorAll("[data-panel-item]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = (s) => (reduce ? 0 : s);
    const wasOpen = sheetOpenRef.current;
    sheetOpenRef.current = hasDropdown;

    // Hand the CSS starting position over to GSAP once
    if (!sheet.dataset.gsapReady) {
      gsap.set(sheet, { y: 0, yPercent: -100 });
      sheet.dataset.gsapReady = "true";
    }

    gsap.killTweensOf([sheet, items]);

    if (hasDropdown) {
      // Also when it was already opening: a quick move to the next menu has just stopped that slide
      gsap.to(sheet, { yPercent: 0, duration: d(0.7), ease: "expo.out" });
      gsap.fromTo(items,
        { opacity: 0, y: "0.75rem" },
        { opacity: 1, y: 0, duration: d(0.6), ease: "power3.out", stagger: d(0.05), delay: wasOpen ? 0 : d(0.15) }
      );
    } else if (wasOpen) {
      gsap.to(items, { opacity: 0, y: "-0.5rem", duration: d(0.2), ease: "power2.in", stagger: { each: d(0.02), from: "end" } });
      // Quicker when a page is waiting for it
      const leaving = Boolean(leavingRef.current);
      gsap.to(sheet, { yPercent: -100, duration: d(leaving ? CLOSE_TIME / 1000 : 0.55), ease: "power3.inOut", delay: leaving ? 0 : d(0.12) });
    }
  }, { dependencies: [hasDropdown, panelIndex] })

  return (
    <>
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        className="fixed top-0 left-0 -translate-y-full w-full z-200 flex flex-col"
        onMouseEnter={handleHeaderEnter}
        onMouseLeave={handleHeaderLeave}
        onClickCapture={closeThenOpen}
      >
        {/* ─── Main Navbar ──────────────────────────────────────────────── */}
        <div className={`w-full relative z-210 transition-all duration-300 ${isSheetOpen ? "bg-transparent" : isSolid ? "bg-white shadow-sm" : "bg-transparent"}`}>
          <div className="container">
            <div className="grid grid-cols-12 items-center h-header">
              {/* Logo */}
              <div className="col-span-9 md:col-span-3 flex items-center">
                <CustomLink href="/" className="flex items-center">
                  <Image
                    src="/logo.webp"
                    alt="WalkWater Talent Advisors"
                    width={237}
                    height={44}
                    className="h-10 w-auto object-contain"
                    loading="eager"
                  />
                </CustomLink>
              </div>

              {/* Navigation */}
              <nav className="col-span-6 hidden md:flex space-x-5 justify-center items-center">
                {navItems.map((navItem, index) => {
                  const isActive = activeDropdown === index;
                  // Green marks the open page (or a page inside this menu) and nothing else; hovering only adds the box
                  const isCurrent = navItem.section === section;

                  // Simple link (no dropdown)
                  if (!navItem.items) {
                    return (
                      <CustomLink
                        key={index}
                        href={navItem.href}
                        className={`relative flex items-center p-1 px-2 rounded-md  cursor-pointer border border-transparent transition-colors hover:bg-tint hover:border-line! ${isCurrent ? "text-green" : isSolid ? "text-body" : "text-white hover:text-body"}`}
                        onMouseEnter={closeDropdown}
                      >
                        {navItem.label}
                      </CustomLink>
                    );
                  }

                  return (
                    <div
                      key={index}
                      className={`relative flex items-center p-1 px-2 rounded-md  cursor-pointer border border-transparent transition-colors ${isActive ? "bg-tint border-line!" : ""} ${isCurrent ? "text-green" : isSolid ? "text-body" : "text-white"
                        }`}
                      onMouseEnter={() => openDropdown(index)}
                    >
                      {navItem.label}
                      <RiArrowDownSLine
                        className={`w-4 h-4 opacity-70 transition-transform duration-200 ${isActive ? "rotate-180" : ""
                          }`}
                      />
                    </div>
                  );
                })}
              </nav>

              {/* Contact Button: solid white over the home video, outlined over photo banners, solid blue once the header is white */}
              <div className="col-span-3 hidden md:flex items-center justify-end">
                <Button theme={isSolid ? "solid" : pathname === "/" ? "light" : "transparent"} label="Get In Touch" href="/contact" />
              </div>

              {/* Mobile Menu Toggle */}
              <div className="col-span-3 flex md:hidden items-center justify-end">
                {/* Ringed burger: two lines that fold into a brand-blue cross when the menu is open */}
                <button
                  className={`relative w-11 h-11 rounded-full border-2 focus:outline-none transition-colors duration-300 hover:bg-green hover:border-green hover:text-[#ffffff] ${isMobileMenuOpen
                    ? "border-line text-blue"
                    : isSolid ? "border-line text-blue" : "border-white/60 text-white"
                    }`}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
                  aria-expanded={isMobileMenuOpen}
                >
                  <span
                    className={`absolute left-1/2 top-1/2 w-5 h-0.5 -ml-2.5 -mt-px rounded-full bg-current transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-y-0 rotate-45" : "-translate-y-1 rotate-0"
                      }`}
                  />
                  <span
                    className={`absolute left-1/2 top-1/2 w-5 h-0.5 -ml-2.5 -mt-px rounded-full bg-current transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-y-0 -rotate-45" : "translate-y-1 rotate-0"
                      }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Mobile Menu: white full-screen sheet from the top ────────── */}
        <div
          className={`md:hidden absolute inset-x-0 top-0 h-svh bg-[#ffffff] z-0 flex flex-col transition-transform duration-300 ease-out ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full pointer-events-none"
            }`}
          inert={!isMobileMenuOpen}
        >
          {/* The sheets start at the top of the viewport, so this clears the nav */}
          <div className="shrink-0 h-header" />
          <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 border-t border-mist">
            <div className="flex flex-col space-y-2">
              {navItems.map((navItem, index) => (
                <div key={index} className="border-b border-mist pb-2">
                  {!navItem.items ? (
                    <CustomLink
                      href={navItem.href}
                      className="text-blue font-semibold text-lg py-3 block"
                    >
                      {navItem.label}
                    </CustomLink>
                  ) : (
                    <div>
                      <div
                        className="flex justify-between items-center py-3 cursor-pointer"
                        onClick={() => setExpandedMobileNav(expandedMobileNav === index ? null : index)}
                      >
                        <span className="text-blue font-semibold text-lg">{navItem.label}</span>
                        <RiArrowDownSLine
                          className={`w-5 h-5 text-blue transition-transform ${expandedMobileNav === index ? "rotate-180" : ""
                            }`}
                        />
                      </div>
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${expandedMobileNav === index
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                          }`}
                      >
                        <div className="overflow-hidden">
                          <div className="flex flex-col space-y-1 pb-3 pt-1">
                            {navItem.items.map((item, i) => (
                              <CustomLink
                                key={i}
                                href={item.href}
                                className="flex items-center gap-3 text-slate hover:text-green text-base py-2 transition-colors group"
                              >
                                {item.icon && (
                                  <div className="w-9 h-9 rounded-xl bg-tint border border-line flex items-center justify-center shrink-0 transition-colors">
                                    <Image src={item.icon} width={18} height={18} alt="" />
                                  </div>
                                )}
                                <span className="font-medium">{item.label}</span>
                              </CustomLink>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-6 pb-10">
                <CustomLink
                  href="/contact"
                  className="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-base rounded-md text-white bg-blue"
                >
                  Contact
                </CustomLink>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Dropdown Sheet: one white panel from the top of the viewport, behind logo, nav and submenu ─── */}
        <div
          ref={sheetRef}
          style={{ transform: "translateY(-100%)" }}
          className={`hidden md:block absolute inset-x-0 top-0 z-0 bg-[#ffffff] transition-shadow duration-500 ${hasDropdown ? "shadow-lg" : "pointer-events-none"}`}
          aria-hidden={!hasDropdown}
        >
          <div className="h-header" />
          <div className="border-t border-mist">
            <div className="container pt-3 pb-8">
              {panelNav && panelNav.items && <DropdownPanel key={panelIndex} navItem={panelNav} />}
            </div>
          </div>
        </div>
      </header>

      {/* ─── Backdrop Overlay ────────────────────────────────────── */}
      <div
        className={`fixed backdrop-blur-xs inset-0 bg-navy/40 z-199 transition-all top-0 duration-400 ${hasDropdown ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        onClick={() => setActiveDropdown(null)}
      />
    </>
  );
};

export default Header;
