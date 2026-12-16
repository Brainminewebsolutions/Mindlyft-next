"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/content/homepageData";

interface NavbarProps {
  onOpenSignIn: () => void;
}

export default function Navbar({ onOpenSignIn }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [anchorOverride, setAnchorOverride] = useState<{
    path: string;
    label: string;
  } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeTop = pathname === "/" && !pastHero;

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
      const y = window.scrollY;
      setScrolled(y > 24);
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
  }, [pathname]);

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

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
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
            src={isHomeTop ? "/images/logo-footer.png" : "/images/logo-header.png"}
            alt="MindLyft AI"
            width={178}
            height={46}
            preload
            loading="eager"
            className="h-[34px] sm:h-[44px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-[28px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeLabel === item.label;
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

        {/* Right Sign in CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSignIn}
            className={`group inline-flex h-[40px] sm:h-[46px] items-center gap-2 sm:gap-3 whitespace-nowrap rounded-[10px] pl-3.5 pr-1.5 sm:pl-5 sm:pr-2 text-[14px] sm:text-[16px] font-medium text-white shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer ${
              isHomeTop
                ? "bg-white/[0.08] hover:bg-white/[0.16] border border-white/25 hover:border-sky-400/55 backdrop-blur-md"
                : "bg-[#312D63] hover:bg-[#403A82]"
            }`}
          >
            <span>Sign in</span>
            <span
              className={`flex h-[28px] w-[28px] sm:h-[32px] sm:w-[32px] shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${
                isHomeTop
                  ? "bg-white text-[#080C24]"
                  : "bg-[#F8F7FB] text-[#312D63]"
              }`}
            >
              <ArrowUpRight className="h-[15px] w-[15px] sm:h-[18px] sm:w-[18px] stroke-[2.2] transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]" />
            </span>
          </button>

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
              {NAV_ITEMS.map((item) => (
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
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
