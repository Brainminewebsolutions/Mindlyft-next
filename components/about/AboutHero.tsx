"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  MapPin,
  Play,
} from "lucide-react";
import { ABOUT_HERO } from "@/content/aboutData";

interface AboutHeroProps {
  onBookCounselling: () => void;
}

const SECTION_ANCHORS = [
  { label: "Our Story", id: "our-story" },
  { label: "Vision & Values", id: "vision-values" },
  { label: "What We Do", id: "what-we-do" },
  { label: "Leadership", id: "leadership" },
  { label: "Faculty", id: "team" },
  { label: "Visit Campus", id: "campus" },
];

const CAMPUS_FRAMES = [
  {
    id: "robot",
    src: "/images/about/campus-robot.jpg",
    alt: "MindLyft AI humanoid robotics unit at the Akurdi Innovation Centre",
    tag: "01 · Robotics Lab",
    caption: "Humanoid AI & Applied Robotics Floor",
    coords: "FLOOR 02 · ROBOTICS LAB",
  },
  {
    id: "corridor",
    src: "/images/about/campus-corridor.jpg",
    alt: "MindLyft AI glass classrooms and 2046 innovation corridor in Pune",
    tag: "02 · Akurdi Campus",
    caption: "2046 Innovation Corridor · Pimpri-Chinchwad",
    coords: "18.6492° N · 73.7707° E",
  },
  {
    id: "vr",
    src: "/images/about/campus-vr.jpg",
    alt: "Founder Pooja Ahire and faculty testing immersive XR technology at MindLyft",
    tag: "03 · XR & Mentorship",
    caption: "In-Person Faculty & Spatial AI Sessions",
    coords: "STUDIO 03 · SPATIAL AI",
  },
];

export default function AboutHero({ onBookCounselling }: AboutHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeFrame, setActiveFrame] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth spring-driven pointer coordinates for architectural spotlight & parallax planes
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  const spotX = useTransform(smoothX, [0, 1], ["12%", "88%"]);
  const spotY = useTransform(smoothY, [0, 1], ["12%", "88%"]);
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotX} ${spotY}, rgba(99, 102, 241, 0.2), rgba(56, 189, 248, 0.08) 44%, transparent 74%)`;

  const rotateX = useSpring(useTransform(smoothY, [0, 1], [3.5, -3.5]), {
    stiffness: 150,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(smoothX, [0, 1], [-4.5, 4.5]), {
    stiffness: 150,
    damping: 24,
  });

  // Scroll-linked physical depth between editorial left column & campus stage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageScrollY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % CAMPUS_FRAMES.length);
    }, 4600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const activeCampus = CAMPUS_FRAMES[activeFrame] ?? CAMPUS_FRAMES[0];

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden min-h-[calc(100svh-74px)] flex flex-col justify-between pt-5 pb-4 sm:pt-7 sm:pb-5 lg:pt-8 lg:pb-5 text-white"
      style={{
        background:
          "linear-gradient(155deg, #050816 0%, #0A0F29 48%, #10153A 100%)",
      }}
    >
      {/* Masked Architectural Coordinate Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 84% 78% at 54% 48%, #000 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 78% at 54% 48%, #000 32%, transparent 100%)",
        }}
      />

      {/* Interactive Pointer Spotlight Field */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlightBg }}
      />

      {/* Main Centered Editorial Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] py-2 lg:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div style={{ y: copyScrollY }} className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.18em] text-sky-300/95">
              <span className="h-[1px] w-8 bg-sky-300/75" aria-hidden="true" />
              <span>{ABOUT_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 text-[34px] sm:text-[42px] lg:text-[46px] xl:text-[52px] 2xl:text-[56px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F8F7FB]">
              <span className="block">{ABOUT_HERO.headlineTop}</span>
              <span
                className="hero-gradient-text mt-1 block bg-clip-text pb-1 text-transparent font-[family-name:var(--font-lora)] font-semibold italic"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #A78BFA 0%, #818CF8 28%, #38BDF8 56%, #E0E7FF 80%, #9E86F7 100%)",
                }}
              >
                {ABOUT_HERO.headlineGradient}
              </span>
            </h1>

            <p className="mt-3 max-w-[640px] text-[15px] sm:text-[16.5px] xl:text-[18px] font-medium leading-[1.52] text-sky-100/92">
              {ABOUT_HERO.subtitle}
            </p>

            {/* Clean Architectural Rule & Manifesto Copy */}
            <div className="relative mt-4 pl-4 sm:pl-5 max-w-[650px]">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 bottom-1 w-[2px] rounded-full bg-gradient-to-b from-sky-300 via-[#534C9F] to-violet-400/35"
              />
              <div className="space-y-2 text-[13.5px] sm:text-[14px] xl:text-[14.8px] leading-[1.58] text-[#E7E4F6]/88">
                {ABOUT_HERO.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Executive Editorial CTAs */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookCounselling}
                className="group inline-flex h-[44px] sm:h-[46px] items-center justify-center gap-2 rounded-full px-5 sm:px-6 text-[13.5px] sm:text-[14px] font-semibold text-white shadow-[0_14px_32px_rgba(83,76,159,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                style={{
                  background:
                    "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                }}
              >
                <Calendar className="h-4 w-4 text-sky-200 transition-transform duration-300 group-hover:scale-110" />
                <span>Book a Free Counselling</span>
              </button>

              <button
                type="button"
                onClick={() => jumpTo("intro-video")}
                className="group inline-flex h-[44px] sm:h-[46px] items-center justify-center gap-2 rounded-full border border-white/22 bg-white/[0.06] px-4.5 sm:px-5 text-[13.5px] sm:text-[14px] font-semibold text-[#F8F7FB] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/[0.12] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current text-sky-300 transition-transform duration-300 group-hover:scale-110" />
                <span>Watch Intro Video</span>
              </button>

              <Link
                href="/courses"
                className="group inline-flex h-[44px] sm:h-[46px] items-center gap-1.5 px-2 text-[13.5px] sm:text-[14px] font-semibold text-[#E7E4F6]/90 transition-colors hover:text-white"
              >
                <span>Explore Courses</span>
                <ArrowUpRight className="h-4 w-4 text-violet-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Full-Scale Interactive Akurdi Campus Showcase */}
          <motion.div
            style={{ y: stageScrollY, perspective: 1400 }}
            className="lg:col-span-6 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative mx-auto max-w-[640px] lg:max-w-none"
            >
              {/* Precision Dark Stage Frame */}
              <div className="relative rounded-[26px] border border-white/18 bg-[#0D1333]/88 p-3 sm:p-3.5 shadow-[0_32px_84px_rgba(3,6,22,0.8)] backdrop-blur-md">
                {/* Main Featured Spotlight Window + Thumbnail Strip */}
                <div className="relative h-[280px] sm:h-[340px] lg:h-[clamp(290px,43svh,420px)] w-full overflow-hidden rounded-[18px] border border-white/14 bg-[#070B1E]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={activeCampus.id}
                      initial={{
                        clipPath: "inset(0% 0% 100% 0%)",
                        scale: 1.07,
                      }}
                      animate={{
                        clipPath: "inset(0% 0% 0% 0%)",
                        scale: 1,
                      }}
                      exit={{ opacity: 0.35, scale: 0.98 }}
                      transition={{
                        clipPath: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
                        scale: { duration: 4.5, ease: "easeOut" },
                        opacity: { duration: 0.35 },
                      }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeCampus.src}
                        alt={activeCampus.alt}
                        fill
                        preload
                        loading="eager"
                        className={`object-cover ${
                          activeCampus.id === "corridor"
                            ? "object-center"
                            : "object-top"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#06091E]/90 via-[#06091E]/15 to-transparent"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top Telemetry Badge */}
                  <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B1E]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-200 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>{activeCampus.tag}</span>
                    </span>
                    <span className="hidden sm:inline-flex rounded-full border border-white/15 bg-[#070B1E]/70 px-3 py-1 text-[10.5px] font-medium tracking-wider text-slate-300 backdrop-blur-md">
                      {activeCampus.coords}
                    </span>
                  </div>

                  {/* Interactive Campus Caption Overlay */}
                  <div className="absolute inset-x-3.5 bottom-3.5 z-20 rounded-[14px] border border-white/15 bg-[#070B1E]/78 px-4 py-3 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <MapPin className="h-4 w-4 shrink-0 text-sky-300" />
                        <span className="truncate text-[13.5px] sm:text-[14.5px] font-semibold text-white">
                          {activeCampus.caption}
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-violet-200">
                        0{activeFrame + 1} / 0{CAMPUS_FRAMES.length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Interactive 3-Frame Thumbnail Selector Grid */}
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {CAMPUS_FRAMES.map((frame, idx) => {
                    const isSelected = activeFrame === idx;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setActiveFrame(idx)}
                        onMouseEnter={() => setActiveFrame(idx)}
                        className={`group relative overflow-hidden rounded-[12px] border text-left transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "border-sky-300/80 shadow-[0_6px_20px_rgba(56,189,248,0.2)]"
                            : "border-white/12 opacity-75 hover:border-white/35 hover:opacity-100"
                        }`}
                      >
                        <div className="relative h-[66px] sm:h-[78px] w-full overflow-hidden bg-[#070B1E]">
                          <Image
                            src={frame.src}
                            alt={frame.alt}
                            fill
                            loading="eager"
                            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                              frame.id === "corridor"
                                ? "object-center"
                                : "object-top"
                            }`}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#06091E]/85 via-[#06091E]/25 to-transparent"
                          />
                          <span className="absolute bottom-1.5 left-2 right-2 truncate text-[10.5px] sm:text-[11px] font-semibold text-white">
                            {frame.tag}
                          </span>
                          {isSelected && !isPaused && (
                            <motion.span
                              key={`about-frame-bar-${activeFrame}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 4.6, ease: "linear" }}
                              className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-violet-400 to-sky-300"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Navigation Dock */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          <nav
            aria-label="About page sections"
            className="no-scrollbar flex max-w-full items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0"
          >
            {SECTION_ANCHORS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="shrink-0 rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-[#E7E4F6]/90 transition-colors hover:border-sky-300/55 hover:bg-[#534C9F]/40 hover:text-white cursor-pointer"
              >
                <span className="mr-1.5 text-[10.5px] text-sky-300/85">
                  0{idx + 1}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => jumpTo("impact-metrics")}
            className="group hidden md:inline-flex items-center gap-2.5 text-[13px] font-medium text-[#E7E4F6]/85 transition-colors hover:text-white cursor-pointer"
          >
            <span>Scroll to explore our journey</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-sky-300 transition-transform duration-300 group-hover:translate-y-0.5">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Subtle Bottom Horizon Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.55) 35%, rgba(56, 189, 248, 0.6) 65%, transparent 100%)",
        }}
      />
    </section>
  );
}
