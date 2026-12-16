"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/content/homepageData";
import { COURSE_DROPDOWN_ITEMS } from "@/content/coursesRegistry";

interface NavbarProps {
  onOpenSignIn?: () => void;
}

export default function Navbar({ onOpenSignIn }: NavbarProps) {
  void onOpenSignIn;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hideOnScroll, setHideOnScroll] = useState(false);
  const [anchorOverride, setAnchorOverride] = useState<{
    path: string;
    label: string;
  } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const coursesDropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isCourseSubpage = Boolean(
    pathname && pathname.startsWith("/courses/") && pathname !== "/courses"
  );

  const routeActiveLabel = pathname?.startsWith("/about-us")
    ? "About Us"
    : pathname?.startsWith("/courses")
      ? "Courses"
      : "Home";

  const activeLabel =
    anchorOverride && anchorOverride.path === pathname
      ? anchorOverride.label
      : routeActiveLabel;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      setHideOnScroll(isCourseSubpage && window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isCourseSubpage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        coursesDropdownRef.current &&
        !coursesDropdownRef.current.contains(e.target as Node)
      ) {
        setCoursesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCoursesOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openCoursesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setCoursesOpen(true);
  };

  const scheduleCloseCoursesMenu = () => {
    closeTimerRef.current = setTimeout(() => setCoursesOpen(false), 140);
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

  const shouldHideHeader = hideOnScroll && !mobileOpen && !coursesOpen;

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{
        y: shouldHideHeader ? "-105%" : 0,
        opacity: shouldHideHeader ? 0 : 1,
      }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        shouldHideHeader ? "pointer-events-none" : ""
      } ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.06)]"
          : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[50px]">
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
            src="/images/logo-header.png"
            alt="MindLyft AI"
            width={178}
            height={46}
            priority
            className="h-[34px] sm:h-[46px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-[28px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeLabel === item.label;
            if (item.label === "Courses") {
              return (
                <div
                  key={item.label}
                  ref={coursesDropdownRef}
                  className="relative"
                  onMouseEnter={openCoursesMenu}
                  onMouseLeave={scheduleCloseCoursesMenu}
                >
                  <button
                    type="button"
                    aria-expanded={coursesOpen}
                    aria-haspopup="menu"
                    onClick={() => setCoursesOpen((prev) => !prev)}
                    className={`relative inline-flex items-center gap-1 text-[17px] xl:text-[18.5px] transition-colors py-1 cursor-pointer ${
                      isActive
                        ? "font-semibold text-black"
                        : "font-normal text-[#1e1e1e] hover:text-[#003385]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        coursesOpen ? "rotate-180 text-[#003385]" : ""
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-black"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {coursesOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute left-0 top-full mt-3 w-[340px] rounded-[16px] border border-[#E5E9F6] bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.14)] z-50"
                      >
                        <Link
                          href="/courses"
                          role="menuitem"
                          onClick={() => setCoursesOpen(false)}
                          className={`flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] font-bold transition-colors ${
                            pathname === "/courses"
                              ? "bg-[#EEF2FF] text-[#003385]"
                              : "text-[#0F172A] hover:bg-slate-50"
                          }`}
                        >
                          <span>All Courses</span>
                          <span className="text-[11.5px] font-medium text-[#6D60E0]">
                            Overview
                          </span>
                        </Link>

                        <div className="my-1.5 h-[1px] bg-slate-100" />

                        <div className="max-h-[360px] space-y-0.5 overflow-y-auto pr-1">
                          {COURSE_DROPDOWN_ITEMS.map((course) => {
                            const isCourseActive = pathname === course.href;
                            if (course.available) {
                              return (
                                <Link
                                  key={course.slug}
                                  href={course.href}
                                  role="menuitem"
                                  onClick={() => setCoursesOpen(false)}
                                  className={`block rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug transition-colors ${
                                    isCourseActive
                                      ? "bg-[#EEF2FF] font-medium text-[#3B5BDB]"
                                      : "text-[#334155] hover:bg-slate-50 hover:text-[#003385]"
                                  }`}
                                >
                                  {course.title}
                                </Link>
                              );
                            }

                            return (
                              <div
                                key={course.slug}
                                className="flex items-center justify-between gap-2 rounded-[10px] px-3.5 py-2.5 text-[14px] leading-snug text-slate-400"
                              >
                                <span>{course.title}</span>
                                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-500">
                                  Soon
                                </span>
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
                className={`relative text-[17px] xl:text-[18.5px] transition-colors py-1 ${
                  isActive
                    ? "font-semibold text-black"
                    : "font-normal text-[#1e1e1e] hover:text-[#003385]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-black"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Contact Us CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="group inline-flex h-[42px] sm:h-[54px] items-center gap-2 sm:gap-3 whitespace-nowrap rounded-[10px] bg-black pl-3.5 pr-1.5 sm:pl-5 sm:pr-2.5 text-[14px] sm:text-[18px] font-medium text-white shadow-sm transition-all duration-200 hover:bg-neutral-900 hover:shadow-md cursor-pointer"
          >
            <span>Contact Us</span>
            <span className="flex h-[28px] w-[28px] sm:h-[34px] sm:w-[34px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] stroke-[2.2] transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50"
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
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                if (item.label === "Courses") {
                  return (
                    <div key={item.label} className="rounded-lg">
                      <button
                        type="button"
                        onClick={() => setMobileCoursesOpen((v) => !v)}
                        aria-expanded={mobileCoursesOpen}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base transition-colors ${
                          activeLabel === item.label
                            ? "bg-slate-100 font-semibold text-black"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span>Courses</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileCoursesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileCoursesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3"
                          >
                            <div className="my-1 space-y-1 border-l-2 border-[#E5E9F6] pl-3">
                              <Link
                                href="/courses"
                                onClick={() => setMobileOpen(false)}
                                className={`block rounded-lg px-3 py-2 text-[14.5px] font-semibold ${
                                  pathname === "/courses"
                                    ? "bg-[#EEF2FF] text-[#003385]"
                                    : "text-slate-800 hover:bg-slate-50"
                                }`}
                              >
                                All Courses
                              </Link>
                              {COURSE_DROPDOWN_ITEMS.map((course) =>
                                course.available ? (
                                  <Link
                                    key={course.slug}
                                    href={course.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block rounded-lg px-3 py-2 text-[14px] leading-snug ${
                                      pathname === course.href
                                        ? "bg-[#EEF2FF] font-medium text-[#3B5BDB]"
                                        : "text-slate-700 hover:bg-slate-50"
                                    }`}
                                  >
                                    {course.title}
                                  </Link>
                                ) : (
                                  <div
                                    key={course.slug}
                                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] leading-snug text-slate-400"
                                  >
                                    <span>{course.title}</span>
                                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                                      Soon
                                    </span>
                                  </div>
                                )
                              )}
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
                      activeLabel === item.label
                        ? "bg-slate-100 font-semibold text-black"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
