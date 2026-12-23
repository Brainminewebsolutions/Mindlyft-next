"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { ACADEMY_DROPDOWN_ITEMS, NAV_ITEMS } from "@/content/homepageData";
import { COURSE_DROPDOWN_GROUPS } from "@/content/coursesRegistry";
import { WORKSHOPS_LIST } from "@/content/workshopsData";

const WORKSHOP_DROPDOWN_SLUGS = [
  "agentic-ai-llms-and-generative-ai-systems-program",
  "data-analytics-with-ai",
  "data-science-with-ai",
  "cloud-computing-with-ai",
];

const WORKSHOP_DROPDOWN_ITEMS = WORKSHOP_DROPDOWN_SLUGS.map((slug) => {
  const workshop = WORKSHOPS_LIST.find((item) => item.slug === slug);
  if (!workshop) {
    throw new Error(`Missing workshop navigation item: ${slug}`);
  }
  return workshop;
});

function renderHighlightedGroupLabel(label: string, isHomeTop: boolean) {
  const accentClass = isHomeTop
    ? "font-extrabold text-sky-300"
    : "font-extrabold text-[#534C9F]";

  if (label.includes("C\u2011DAC ACTS") || label.includes("C-DAC ACTS")) {
    const prefix = "Courses Offered at MindLyft AI by ";
    return (
      <span>
        {prefix}
        <span className={`${accentClass} whitespace-nowrap`}>
          C&#8209;DAC ACTS
        </span>
      </span>
    );
  }
  if (label.includes("C3iHub, IIT Kanpur")) {
    const prefix = "Courses Offered at MindLyft AI by ";
    return (
      <span>
        {prefix}
        <span className={`${accentClass} whitespace-nowrap`}>
          C3iHub, IIT Kanpur
        </span>
      </span>
    );
  }
  if (label.includes("Signature Courses")) {
    return (
      <span>
        MindLyft AI{" "}
        <span className={`${accentClass} whitespace-nowrap`}>
          Signature Courses
        </span>
      </span>
    );
  }
  return <span>{label}</span>;
}

interface NavbarProps {
  onOpenSignIn?: () => void;
  accountMenu?: React.ReactNode;
}

export default function Navbar({ onOpenSignIn, accountMenu }: NavbarProps) {
  void onOpenSignIn;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [hideOnScroll, setHideOnScroll] = useState(false);
  const [anchorOverride, setAnchorOverride] = useState<{
    path: string;
    label: string;
  } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [academyOpen, setAcademyOpen] = useState(false);
  const [mobileAcademyOpen, setMobileAcademyOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [hoveredCourseGroup, setHoveredCourseGroup] = useState<string | null>(null);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileCourseGroup, setMobileCourseGroup] = useState<string | null>(null);
  const [workshopsOpen, setWorkshopsOpen] = useState(false);
  const [mobileWorkshopsOpen, setMobileWorkshopsOpen] = useState(false);
  const academyDropdownRef = useRef<HTMLDivElement>(null);
  const academyCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const academyHoverOpenedAtRef = useRef<number>(0);
  const coursesDropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coursesHoverOpenedAtRef = useRef<number>(0);
  const workshopsDropdownRef = useRef<HTMLDivElement>(null);
  const workshopsCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const workshopsHoverOpenedAtRef = useRef<number>(0);

  const isCourseSubpage = Boolean(
    pathname && pathname.startsWith("/courses/") && pathname !== "/courses"
  );
  const isHomeTop = pathname === "/" && !pastHero;

  const routeActiveLabel = pathname?.startsWith("/student")
    ? ""
    : pathname?.startsWith("/blog")
    ? "Blogs"
    : pathname?.startsWith("/about-us")
    ? "About Us"
    : pathname?.startsWith("/academy") ||
        pathname?.startsWith("/iit-kanpur-cyber-security-course") ||
        pathname?.startsWith("/c-dac-acts-programs")
      ? "Academy"
      : pathname?.startsWith("/courses") ||
          pathname?.startsWith("/course-categories")
        ? "Courses"
        : pathname?.startsWith("/ai-workshops")
          ? "Workshops"
          : pathname?.startsWith("/contact")
            ? "Contact"
            : "Home";

  const activeLabel =
    anchorOverride && anchorOverride.path === pathname
      ? anchorOverride.label
      : routeActiveLabel;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHideOnScroll(isCourseSubpage && y > 140);
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        setPastHero(heroEl.getBoundingClientRect().bottom <= 84);
      } else {
        setPastHero(y > 500);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, isCourseSubpage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        coursesDropdownRef.current &&
        !coursesDropdownRef.current.contains(e.target as Node)
      ) {
        setCoursesOpen(false);
      }
      if (
        academyDropdownRef.current &&
        !academyDropdownRef.current.contains(e.target as Node)
      ) {
        setAcademyOpen(false);
      }
      if (
        workshopsDropdownRef.current &&
        !workshopsDropdownRef.current.contains(e.target as Node)
      ) {
        setWorkshopsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCoursesOpen(false);
        setAcademyOpen(false);
        setWorkshopsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (academyCloseTimerRef.current) clearTimeout(academyCloseTimerRef.current);
      if (workshopsCloseTimerRef.current) {
        clearTimeout(workshopsCloseTimerRef.current);
      }
    };
  }, []);

  const openAcademyMenu = () => {
    if (academyCloseTimerRef.current) clearTimeout(academyCloseTimerRef.current);
    academyHoverOpenedAtRef.current = Date.now();
    setCoursesOpen(false);
    setWorkshopsOpen(false);
    setAcademyOpen(true);
  };

  const scheduleCloseAcademyMenu = () => {
    academyCloseTimerRef.current = setTimeout(() => setAcademyOpen(false), 180);
  };

  const openCoursesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    coursesHoverOpenedAtRef.current = Date.now();
    setAcademyOpen(false);
    setWorkshopsOpen(false);
    setCoursesOpen(true);
  };

  const scheduleCloseCoursesMenu = () => {
    closeTimerRef.current = setTimeout(() => setCoursesOpen(false), 180);
  };

  const openWorkshopsMenu = () => {
    if (workshopsCloseTimerRef.current) {
      clearTimeout(workshopsCloseTimerRef.current);
    }
    workshopsHoverOpenedAtRef.current = Date.now();
    setAcademyOpen(false);
    setCoursesOpen(false);
    setWorkshopsOpen(true);
  };

  const scheduleCloseWorkshopsMenu = () => {
    workshopsCloseTimerRef.current = setTimeout(
      () => setWorkshopsOpen(false),
      180
    );
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    href: string
  ) => {
    setMobileOpen(false);
    if (href === "#contact") {
      e.preventDefault();
      setAnchorOverride({ path: pathname || "/", label });
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      setAnchorOverride({ path: "/", label });
      const id = href.slice(2);
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    setAnchorOverride(null);
  };

  const shouldHideHeader =
    hideOnScroll &&
    !mobileOpen &&
    !coursesOpen &&
    !academyOpen &&
    !workshopsOpen;

  return (
    <motion.header
      initial={false}
      animate={{
        y: shouldHideHeader ? "-105%" : 0,
        opacity: shouldHideHeader ? 0 : 1,
      }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        shouldHideHeader ? "pointer-events-none" : ""
      } ${
        isHomeTop
          ? scrolled
            ? "bg-[#070B1E]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(3,5,18,0.5)]"
            : "bg-transparent border-b border-transparent"
          : scrolled
            ? "bg-[#F8F7FB]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(49,45,99,0.08)] border-b border-[#E7E4F6]"
            : "bg-white border-b border-[#E7E4F6]/60"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[50px]">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => {
            setAnchorOverride(null);
            setMobileOpen(false);
          }}
          className="relative flex shrink-0 items-center"
        >
          <Image
            src="/images/mindlyft-emblem.webp"
            alt=""
            aria-hidden="true"
            width={44}
            height={44}
            loading="eager"
            className="h-[34px] w-[34px] object-contain sm:h-[44px] sm:w-[44px]"
          />
          <span
            className={`ml-2 font-[family-name:var(--font-lora)] text-[21px] font-semibold tracking-[-0.03em] sm:text-[24px] ${
              isHomeTop ? "text-white" : "text-[#312D63]"
            }`}
          >
            MindLyft AI
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-[28px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeLabel === item.label;

            if (item.label === "Academy") {
              return (
                <div
                  key={item.label}
                  ref={academyDropdownRef}
                  className="relative"
                  onMouseEnter={openAcademyMenu}
                  onMouseLeave={scheduleCloseAcademyMenu}
                >
                  <div className="relative inline-flex items-center gap-0.5 py-1">
                    <Link
                      href="/academy"
                      onClick={() => {
                        setAnchorOverride(null);
                        setAcademyOpen(false);
                      }}
                      className={`text-[17px] xl:text-[18.5px] transition-colors ${
                        isHomeTop
                          ? isActive
                            ? "font-semibold text-white"
                            : "font-normal text-[#E7E4F6]/90 hover:text-white"
                          : isActive
                            ? "font-semibold text-[#312D63]"
                            : "font-normal text-[#312D63]/80 hover:text-[#534C9F]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Academy submenu"
                      aria-expanded={academyOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        if (
                          academyOpen &&
                          Date.now() - academyHoverOpenedAtRef.current < 400
                        ) {
                          return;
                        }
                        setAcademyOpen((prev) => !prev);
                      }}
                      className={`inline-flex items-center justify-center rounded p-0.5 transition-colors cursor-pointer ${
                        isHomeTop
                          ? isActive
                            ? "text-white"
                            : "text-[#E7E4F6]/90 hover:text-white"
                          : isActive
                            ? "text-[#312D63]"
                            : "text-[#312D63]/80 hover:text-[#534C9F]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          academyOpen
                            ? isHomeTop
                              ? "rotate-180 text-sky-300"
                              : "rotate-180 text-[#534C9F]"
                            : ""
                        }`}
                      />
                    </button>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                          isHomeTop
                            ? "bg-gradient-to-r from-violet-400 to-sky-400"
                            : "bg-[#534C9F]"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </div>

                  <AnimatePresence>
                    {academyOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-3 z-50"
                      >
                        <div
                          className={`w-[330px] rounded-[16px] border p-2 backdrop-blur-xl ${
                            isHomeTop
                              ? "border-white/15 bg-[#0A102A]/95 shadow-[0_22px_56px_rgba(3,6,22,0.85)]"
                              : "border-[#E7E4F6] bg-white shadow-[0_20px_50px_rgba(49,45,99,0.16)]"
                          }`}
                        >
                        <Link
                          href="/academy"
                          role="menuitem"
                          onClick={() => setAcademyOpen(false)}
                          className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                            isHomeTop
                              ? "text-white hover:bg-white/[0.08]"
                              : pathname === "/academy"
                                ? "bg-[#E7E4F6]/65 text-[#312D63]"
                                : "text-[#312D63] hover:bg-[#F8F7FB]"
                          }`}
                        >
                          <span>MindLyft Academy</span>
                          <span
                            className={`text-[11.5px] font-medium ${
                              isHomeTop ? "text-violet-300" : "text-[#534C9F]"
                            }`}
                          >
                            Overview
                          </span>
                        </Link>

                        <div
                          className={`my-1.5 h-[1px] ${
                            isHomeTop ? "bg-white/10" : "bg-[#E7E4F6]"
                          }`}
                        />

                        <div className="space-y-1">
                          {ACADEMY_DROPDOWN_ITEMS.map((entry) => {
                            const isEntryActive = pathname === entry.href;
                            return (
                              <Link
                                key={entry.id}
                                href={entry.href}
                                role="menuitem"
                                onClick={() => setAcademyOpen(false)}
                                className={`block rounded-[10px] px-3.5 py-2.5 transition-colors ${
                                  isHomeTop
                                    ? isEntryActive
                                      ? "bg-white/12 text-sky-300"
                                      : "text-slate-200 hover:bg-white/[0.08] hover:text-white"
                                    : isEntryActive
                                      ? "bg-[#E7E4F6]/65 text-[#403A82]"
                                      : "text-[#312D63]/90 hover:bg-[#F8F7FB] hover:text-[#534C9F]"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[14px] font-semibold leading-snug">
                                    {entry.title}
                                  </span>
                                  <span
                                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                                      isHomeTop
                                        ? "bg-white/10 text-sky-200"
                                        : "bg-[#EFEBF9] text-[#534C9F]"
                                    }`}
                                  >
                                    {entry.tag}
                                  </span>
                                </div>
                                <p
                                  className={`mt-0.5 text-[11.5px] leading-snug ${
                                    isHomeTop
                                      ? "text-slate-400"
                                      : "text-[#312D63]/65"
                                  }`}
                                >
                                  {entry.subtitle}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (item.label === "Workshops") {
              return (
                <div
                  key={item.label}
                  ref={workshopsDropdownRef}
                  className="relative"
                  onMouseEnter={openWorkshopsMenu}
                  onMouseLeave={scheduleCloseWorkshopsMenu}
                >
                  <div className="relative inline-flex items-center gap-0.5 py-1">
                    <Link
                      href="/ai-workshops"
                      onClick={() => {
                        setAnchorOverride(null);
                        setWorkshopsOpen(false);
                      }}
                      className={`text-[17px] xl:text-[18.5px] transition-colors ${
                        isHomeTop
                          ? isActive
                            ? "font-semibold text-white"
                            : "font-normal text-[#E7E4F6]/90 hover:text-white"
                          : isActive
                            ? "font-semibold text-[#312D63]"
                            : "font-normal text-[#312D63]/80 hover:text-[#534C9F]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Workshops submenu"
                      aria-expanded={workshopsOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        if (
                          workshopsOpen &&
                          Date.now() - workshopsHoverOpenedAtRef.current < 400
                        ) {
                          return;
                        }
                        setWorkshopsOpen((prev) => !prev);
                      }}
                      className={`inline-flex items-center justify-center rounded p-0.5 transition-colors cursor-pointer ${
                        isHomeTop
                          ? isActive
                            ? "text-white"
                            : "text-[#E7E4F6]/90 hover:text-white"
                          : isActive
                            ? "text-[#312D63]"
                            : "text-[#312D63]/80 hover:text-[#534C9F]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          workshopsOpen
                            ? isHomeTop
                              ? "rotate-180 text-sky-300"
                              : "rotate-180 text-[#534C9F]"
                            : ""
                        }`}
                      />
                    </button>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                          isHomeTop
                            ? "bg-gradient-to-r from-violet-400 to-sky-400"
                            : "bg-[#534C9F]"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </div>

                  <AnimatePresence>
                    {workshopsOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-3 z-50"
                      >
                        <div
                          className={`w-[340px] rounded-[16px] border p-2 backdrop-blur-xl ${
                            isHomeTop
                              ? "border-white/15 bg-[#0A102A]/95 shadow-[0_22px_56px_rgba(3,6,22,0.85)]"
                              : "border-[#E7E4F6] bg-white shadow-[0_20px_50px_rgba(49,45,99,0.16)]"
                          }`}
                        >
                          <Link
                            href="/ai-workshops"
                            role="menuitem"
                            onClick={() => setWorkshopsOpen(false)}
                            className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                              isHomeTop
                                ? "text-white hover:bg-white/[0.08]"
                                : pathname === "/ai-workshops"
                                  ? "bg-[#E7E4F6]/65 text-[#312D63]"
                                  : "text-[#312D63] hover:bg-[#F8F7FB]"
                            }`}
                          >
                            <span>All Workshops</span>
                            <span
                              className={`text-[11.5px] font-medium ${
                                isHomeTop ? "text-violet-300" : "text-[#534C9F]"
                              }`}
                            >
                              Overview
                            </span>
                          </Link>

                          <div
                            className={`my-1.5 h-[1px] ${
                              isHomeTop ? "bg-white/10" : "bg-[#E7E4F6]"
                            }`}
                          />

                          <div className="max-h-[360px] space-y-0.5 overflow-y-auto pr-1">
                            {WORKSHOP_DROPDOWN_ITEMS.map((workshop) => {
                              const href = `/ai-workshops/${workshop.slug}`;
                              const isWorkshopActive = pathname === href;
                              return (
                                <Link
                                  key={workshop.slug}
                                  href={href}
                                  role="menuitem"
                                  onClick={() => setWorkshopsOpen(false)}
                                  className={`block rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug transition-colors ${
                                    isHomeTop
                                      ? isWorkshopActive
                                        ? "bg-white/12 font-medium text-sky-300"
                                        : "text-slate-200 hover:bg-white/[0.08] hover:text-white"
                                      : isWorkshopActive
                                        ? "bg-[#E7E4F6]/65 font-medium text-[#403A82]"
                                        : "text-[#312D63]/85 hover:bg-[#F8F7FB] hover:text-[#534C9F]"
                                  }`}
                                >
                                  {workshop.title}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (item.label === "Courses") {
              return (
                <div
                  key={item.label}
                  ref={coursesDropdownRef}
                  className="relative"
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={scheduleCloseCoursesMenu}
                >
                  <div
                    className={`relative inline-flex items-center gap-1 text-[17px] xl:text-[18.5px] transition-colors py-1 ${
                      isHomeTop
                        ? isActive
                          ? "font-semibold text-white"
                          : "font-normal text-[#E7E4F6]/90 hover:text-white"
                        : isActive
                          ? "font-semibold text-[#312D63]"
                          : "font-normal text-[#312D63]/80 hover:text-[#534C9F]"
                    }`}
                  >
                    <Link
                      href="/courses"
                      onClick={() => setCoursesOpen(false)}
                      className="relative py-1"
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                            isHomeTop
                              ? "bg-gradient-to-r from-violet-400 to-sky-400"
                              : "bg-[#534C9F]"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Courses submenu"
                      aria-expanded={coursesOpen}
                      aria-haspopup="menu"
                      onClick={() => setCoursesOpen((prev) => !prev)}
                      className="inline-flex cursor-pointer items-center py-1"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          coursesOpen
                            ? isHomeTop
                              ? "rotate-180 text-sky-300"
                              : "rotate-180 text-[#534C9F]"
                            : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {coursesOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className={`absolute left-0 top-full mt-3 w-[385px] rounded-[16px] border p-2 z-50 backdrop-blur-xl ${
                          isHomeTop
                            ? "border-white/15 bg-[#0A102A]/95 shadow-[0_22px_56px_rgba(3,6,22,0.85)]"
                            : "border-[#E7E4F6] bg-white shadow-[0_20px_50px_rgba(49,45,99,0.16)]"
                        }`}
                      >
                        <Link
                          href="/courses"
                          role="menuitem"
                          onClick={() => {
                            setCoursesOpen(false);
                            setHoveredCourseGroup(null);
                          }}
                          className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                            isHomeTop
                              ? "text-white hover:bg-white/[0.08]"
                              : pathname === "/courses"
                                ? "bg-[#E7E4F6]/65 text-[#312D63]"
                                : "text-[#312D63] hover:bg-[#F8F7FB]"
                          }`}
                        >
                          <span>All Courses</span>
                          <span
                            className={`text-[11.5px] font-medium ${
                              isHomeTop ? "text-violet-300" : "text-[#534C9F]"
                            }`}
                          >
                            Overview
                          </span>
                        </Link>

                        <div
                          className={`my-1.5 h-[1px] ${
                            isHomeTop ? "bg-white/10" : "bg-[#E7E4F6]"
                          }`}
                        />

                        <div className="space-y-1">
                          {COURSE_DROPDOWN_GROUPS.map((group) => {
                            const isGroupOpen = hoveredCourseGroup === group.id;
                            const isGroupActive = group.items.some(
                              (item) => pathname === item.href
                            );
                            let lastSubGroup: string | undefined;

                            return (
                              <div key={group.id} className="relative">
                                <button
                                  type="button"
                                  aria-expanded={isGroupOpen}
                                  onClick={() =>
                                    setHoveredCourseGroup((prev) =>
                                      prev === group.id ? null : group.id
                                    )
                                  }
                                  className={`flex w-full items-center justify-between gap-2.5 rounded-[10px] px-3.5 py-2.5 text-left text-[13.5px] font-medium leading-snug transition-colors ${
                                    isHomeTop
                                      ? isGroupOpen || isGroupActive
                                        ? "bg-white/12 text-white"
                                        : "text-slate-200 hover:bg-white/[0.08] hover:text-white"
                                      : isGroupOpen || isGroupActive
                                        ? "bg-[#E7E4F6]/70 text-[#312D63]"
                                        : "text-[#312D63] hover:bg-[#F8F7FB]"
                                  }`}
                                >
                                  <span>
                                    {renderHighlightedGroupLabel(
                                      group.label,
                                      isHomeTop
                                    )}
                                  </span>
                                  <ChevronRight
                                    className={`h-4 w-4 shrink-0 transition-transform ${
                                      isGroupOpen ? "translate-x-0.5 text-[#534C9F]" : "opacity-75"
                                    }`}
                                  />
                                </button>

                                <AnimatePresence>
                                  {isGroupOpen && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -6, scale: 0.98 }}
                                      animate={{ opacity: 1, x: 0, scale: 1 }}
                                      exit={{ opacity: 0, x: -4, scale: 0.98 }}
                                      transition={{ duration: 0.15, ease: "easeOut" }}
                                      className="absolute left-full top-0 z-50 pl-2"
                                    >
                                      <div
                                        className={`w-[360px] rounded-[16px] border p-2.5 backdrop-blur-xl ${
                                          isHomeTop
                                            ? "border-white/15 bg-[#0A102A]/95 shadow-[0_22px_56px_rgba(3,6,22,0.85)]"
                                            : "border-[#E7E4F6] bg-white shadow-[0_20px_50px_rgba(49,45,99,0.16)]"
                                        }`}
                                      >
                                        <div
                                          className={`px-3 pt-1 pb-2 text-[11px] font-bold uppercase tracking-[0.09em] border-b mb-1.5 ${
                                            isHomeTop
                                              ? "border-white/10 text-sky-300"
                                              : "border-[#E7E4F6] text-[#534C9F]"
                                          }`}
                                        >
                                          {group.label}
                                        </div>

                                        <div className="space-y-0.5">
                                          {group.items.map((course) => {
                                            const isCourseActive =
                                              pathname === course.href;
                                            const showSubHeader =
                                              course.subGroup &&
                                              course.subGroup !== lastSubGroup;
                                            if (course.subGroup)
                                              lastSubGroup = course.subGroup;

                                            return (
                                              <React.Fragment key={course.slug}>
                                                {showSubHeader && (
                                                  <div
                                                    className={`px-3 pt-2 pb-0.5 text-[10.5px] font-bold uppercase tracking-[0.07em] ${
                                                      isHomeTop
                                                        ? "text-slate-400"
                                                        : "text-[#312D63]/55"
                                                    }`}
                                                  >
                                                    {course.subGroup}
                                                  </div>
                                                )}
                                                <Link
                                                  href={course.href}
                                                  role="menuitem"
                                                  onClick={() => {
                                                    setCoursesOpen(false);
                                                    setHoveredCourseGroup(null);
                                                  }}
                                                  className={`block rounded-[10px] px-3 py-2 text-[13.5px] leading-snug transition-colors ${
                                                    isHomeTop
                                                      ? isCourseActive
                                                        ? "bg-white/12 font-medium text-sky-300"
                                                        : "text-slate-200 hover:bg-white/[0.08] hover:text-white"
                                                      : isCourseActive
                                                        ? "bg-[#E7E4F6]/65 font-medium text-[#403A82]"
                                                        : "text-[#312D63]/85 hover:bg-[#F8F7FB] hover:text-[#534C9F]"
                                                  }`}
                                                >
                                                  {course.title}
                                                </Link>
                                              </React.Fragment>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (item.label === "Workshops") {
              return (
                <div key={item.label} className="rounded-lg">
                  <div
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base transition-colors ${
                      isHomeTop
                        ? activeLabel === item.label
                          ? "bg-white/[0.12] font-semibold text-white"
                          : "text-slate-200 hover:bg-white/[0.08]"
                        : activeLabel === item.label
                          ? "bg-[#E7E4F6] font-semibold text-[#312D63]"
                          : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                    }`}
                  >
                    <Link
                      href="/ai-workshops"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1"
                    >
                      Workshops
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Workshops submenu"
                      aria-expanded={mobileWorkshopsOpen}
                      onClick={() => setMobileWorkshopsOpen((v) => !v)}
                      className="p-1"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileWorkshopsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {mobileWorkshopsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3"
                      >
                        <div
                          className={`my-1 max-h-[320px] space-y-1 overflow-y-auto border-l-2 pl-3 ${
                            isHomeTop ? "border-white/15" : "border-[#E7E4F6]"
                          }`}
                        >
                          {WORKSHOP_DROPDOWN_ITEMS.map((workshop) => {
                            const href = `/ai-workshops/${workshop.slug}`;
                            const isWorkshopActive = pathname === href;
                            return (
                              <Link
                                key={workshop.slug}
                                href={href}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileWorkshopsOpen(false);
                                }}
                                className={`block rounded-lg px-3 py-2 text-[14px] leading-snug ${
                                  isHomeTop
                                    ? isWorkshopActive
                                      ? "bg-white/12 font-medium text-sky-300"
                                      : "text-slate-200 hover:bg-white/[0.08]"
                                    : isWorkshopActive
                                      ? "bg-[#E7E4F6] font-medium text-[#403A82]"
                                      : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                                }`}
                              >
                                {workshop.title}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.label, item.href)}
                className={`relative text-[17px] xl:text-[18.5px] transition-colors py-1 ${
                  isHomeTop
                    ? isActive
                      ? "font-semibold text-white"
                      : "font-normal text-[#E7E4F6]/90 hover:text-white"
                    : isActive
                      ? "font-semibold text-[#312D63]"
                      : "font-normal text-[#312D63]/80 hover:text-[#534C9F]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                      isHomeTop
                        ? "bg-gradient-to-r from-violet-400 to-sky-400"
                        : "bg-[#534C9F]"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right account action + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {accountMenu ?? (
            <Link
              href="/login"
              onClick={() => {
                setAnchorOverride(null);
                setMobileOpen(false);
              }}
              className={`group hidden min-[360px]:inline-flex h-[40px] sm:h-[46px] items-center gap-2 sm:gap-3 whitespace-nowrap rounded-[10px] pl-3.5 pr-1.5 sm:pl-5 sm:pr-2 text-[14px] sm:text-[16px] font-medium text-white shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer ${
                isHomeTop
                  ? "bg-white/[0.08] hover:bg-white/[0.16] border border-white/25 hover:border-sky-400/55 backdrop-blur-md"
                  : "bg-[#312D63] hover:bg-[#403A82]"
              }`}
            >
              <span>Sign In</span>
              <span
                className={`flex h-[28px] w-[28px] sm:h-[32px] sm:w-[32px] shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${
                  isHomeTop
                    ? "bg-white text-[#080C24]"
                    : "bg-[#F8F7FB] text-[#312D63]"
                }`}
              >
                <ArrowUpRight className="h-[15px] w-[15px] sm:h-[18px] sm:w-[18px] stroke-[2.2] transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
              </span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={`inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
              isHomeTop
                ? "border-white/20 bg-white/[0.06] text-white hover:bg-white/[0.14]"
                : "border-[#E7E4F6] text-[#312D63] hover:bg-[#E7E4F6]/40"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className={`overflow-hidden border-t lg:hidden ${
              isHomeTop
                ? "border-white/10 bg-[#070B1E]/95 backdrop-blur-xl"
                : "border-[#E7E4F6] bg-[#F8F7FB]"
            }`}
          >
            <div className="flex flex-col space-y-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                if (item.label === "Academy") {
                  return (
                    <div key={item.label} className="rounded-lg">
                      <div
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base transition-colors ${
                          isHomeTop
                            ? activeLabel === item.label
                              ? "bg-white/[0.12] font-semibold text-white"
                              : "text-slate-200 hover:bg-white/[0.08]"
                            : activeLabel === item.label
                              ? "bg-[#E7E4F6] font-semibold text-[#312D63]"
                              : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                        }`}
                      >
                        <Link
                          href="/academy"
                          onClick={() => setMobileOpen(false)}
                          className="flex-1"
                        >
                          Academy
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle Academy submenu"
                          aria-expanded={mobileAcademyOpen}
                          onClick={() => setMobileAcademyOpen((v) => !v)}
                          className="p-1"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileAcademyOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileAcademyOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3"
                          >
                            <div
                              className={`my-1 space-y-1 border-l-2 pl-3 ${
                                isHomeTop ? "border-white/15" : "border-[#E7E4F6]"
                              }`}
                            >
                              <Link
                                href="/academy"
                                onClick={() => setMobileOpen(false)}
                                className={`block rounded-lg px-3 py-2 text-[14.5px] font-semibold ${
                                  isHomeTop
                                    ? "text-white hover:bg-white/[0.08]"
                                    : pathname === "/academy"
                                      ? "bg-[#E7E4F6] text-[#312D63]"
                                      : "text-[#312D63] hover:bg-[#E7E4F6]/50"
                                }`}
                              >
                                MindLyft Academy
                              </Link>
                              {ACADEMY_DROPDOWN_ITEMS.map((entry) => (
                                <Link
                                  key={entry.id}
                                  href={entry.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-[14px] leading-snug ${
                                    isHomeTop
                                      ? pathname === entry.href
                                        ? "bg-white/12 font-medium text-sky-300"
                                        : "text-slate-200 hover:bg-white/[0.08]"
                                      : pathname === entry.href
                                        ? "bg-[#E7E4F6] font-medium text-[#403A82]"
                                        : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                                  }`}
                                >
                                  <span>{entry.title}</span>
                                  <span
                                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                      isHomeTop
                                        ? "bg-white/10 text-sky-200"
                                        : "bg-[#EFEBF9] text-[#534C9F]"
                                    }`}
                                  >
                                    {entry.tag}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (item.label === "Courses") {
                  return (
                    <div key={item.label}>
                      <div className="flex items-center rounded-lg">
                        <Link
                          href="/courses"
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 rounded-lg px-3 py-2.5 text-base transition-colors ${
                            isHomeTop
                              ? activeLabel === item.label
                                ? "bg-white/[0.12] font-semibold text-white"
                                : "text-slate-200 hover:bg-white/[0.08]"
                              : activeLabel === item.label
                                ? "bg-[#E7E4F6] font-semibold text-[#312D63]"
                                : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                          }`}
                        >
                          <span>Courses</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileCoursesOpen((v) => !v)}
                          aria-label="Toggle Courses submenu"
                          aria-expanded={mobileCoursesOpen}
                          className={`rounded-lg px-3 py-2.5 text-base transition-colors ${
                            isHomeTop ? "text-slate-200" : "text-[#312D63]/85"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileCoursesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileCoursesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3"
                          >
                            <div
                              className={`my-1 space-y-1 border-l-2 pl-3 ${
                                isHomeTop ? "border-white/15" : "border-[#E7E4F6]"
                              }`}
                            >
                              <Link
                                href="/courses"
                                onClick={() => setMobileOpen(false)}
                                className={`block rounded-lg px-3 py-2 text-[14.5px] font-semibold ${
                                  isHomeTop
                                    ? "text-white hover:bg-white/[0.08]"
                                    : pathname === "/courses"
                                      ? "bg-[#E7E4F6] text-[#312D63]"
                                      : "text-[#312D63] hover:bg-[#E7E4F6]/50"
                                }`}
                              >
                                All Courses
                              </Link>
                              {COURSE_DROPDOWN_GROUPS.map((group) => {
                                const isExpanded = mobileCourseGroup === group.id;
                                let lastSubGroup: string | undefined;
                                return (
                                  <div key={group.id} className="pt-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setMobileCourseGroup((prev) =>
                                          prev === group.id ? null : group.id
                                        )
                                      }
                                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-semibold ${
                                        isHomeTop
                                          ? isExpanded
                                            ? "bg-white/10 text-sky-300"
                                            : "text-slate-200 hover:bg-white/[0.08]"
                                          : isExpanded
                                            ? "bg-[#E7E4F6]/70 text-[#403A82]"
                                            : "text-[#312D63] hover:bg-[#E7E4F6]/50"
                                      }`}
                                    >
                                      <span>
                                        {renderHighlightedGroupLabel(
                                          group.label,
                                          isHomeTop
                                        )}
                                      </span>
                                      <ChevronDown
                                        className={`h-4 w-4 shrink-0 transition-transform ${
                                          isExpanded ? "rotate-180" : ""
                                        }`}
                                      />
                                    </button>
                                    {isExpanded && (
                                      <div className="mt-1 space-y-1 pl-2.5">
                                        {group.items.map((course) => {
                                          const showSubHeader =
                                            course.subGroup &&
                                            course.subGroup !== lastSubGroup;
                                          if (course.subGroup)
                                            lastSubGroup = course.subGroup;
                                          return (
                                            <React.Fragment key={course.slug}>
                                              {showSubHeader && (
                                                <div
                                                  className={`px-3 pt-1 text-[10.5px] font-bold uppercase ${
                                                    isHomeTop
                                                      ? "text-slate-400"
                                                      : "text-[#312D63]/60"
                                                  }`}
                                                >
                                                  {course.subGroup}
                                                </div>
                                              )}
                                              <Link
                                                href={course.href}
                                                onClick={() => setMobileOpen(false)}
                                                className={`block rounded-lg px-3 py-2 text-[13px] leading-snug ${
                                                  isHomeTop
                                                    ? pathname === course.href
                                                      ? "bg-white/12 font-medium text-sky-300"
                                                      : "text-slate-200 hover:bg-white/[0.08]"
                                                    : pathname === course.href
                                                      ? "bg-[#E7E4F6] font-medium text-[#403A82]"
                                                      : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                                                }`}
                                              >
                                                {course.title}
                                              </Link>
                                            </React.Fragment>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.label, item.href)}
                    className={`rounded-lg px-3 py-2.5 text-base transition-colors ${
                      isHomeTop
                        ? activeLabel === item.label
                          ? "bg-white/[0.12] font-semibold text-white"
                          : "text-slate-200 hover:bg-white/[0.08]"
                        : activeLabel === item.label
                          ? "bg-[#E7E4F6] font-semibold text-[#312D63]"
                          : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href={accountMenu ? "/student/courses" : "/login"}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-base transition-colors ${
                  isHomeTop
                    ? "text-slate-200 hover:bg-white/[0.08]"
                    : "text-[#312D63]/85 hover:bg-[#E7E4F6]/50"
                }`}
              >
                {accountMenu ? "My learning dashboard" : "Sign In"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
