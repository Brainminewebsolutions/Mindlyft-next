"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Cpu,
  Download,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import ParticleFieldCanvas from "@/components/ParticleFieldCanvas";
import { HERO_SLIDES } from "@/content/homepageData";

interface HeroSectionProps {
  onBookCounselling: () => void;
  onDownloadSyllabus: () => void;
}

const SLIDE_DURATION_MS = 5200;

const SLIDE_META = [
  {
    shortLabel: "Career Launch",
    tag: "CAREER LAUNCH",
    subBadge: "IIT Kanpur Joint Certification",
  },
  {
    shortLabel: "Kalam Lab",
    tag: "KALAM LAB",
    subBadge: "LLM & Agentic Pipelines",
  },
  {
    shortLabel: "War Room",
    tag: "WAR ROOM",
    subBadge: "Enterprise Hiring Benchmarks",
  },
];

const HERO_PILLARS = [
  { icon: Cpu, label: "10+ AI Programs", tone: "text-sky-300" },
  { icon: Award, label: "IIT Kanpur C3iHub", tone: "text-violet-300" },
  { icon: ShieldCheck, label: "Kalam Lab & Cyber Room", tone: "text-indigo-300" },
];

export default function HeroSection({
  onBookCounselling,
  onDownloadSyllabus,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Smooth spring-driven 3D mouse tilt for the showcase stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[slideIdx];
  const nextIdx = (slideIdx + 1) % HERO_SLIDES.length;
  const nextSlide = HERO_SLIDES[nextIdx];
  const meta = SLIDE_META[slideIdx] ?? SLIDE_META[0];

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsPaused(false);
  };

  const scrollToCourses = () => {
    document.getElementById("courses")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="hero"
      className="relative -mt-[74px] pt-[74px] min-h-[100dvh] flex flex-col justify-between overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(155deg, #050816 0%, #0A0F29 48%, #10153A 100%)",
      }}
    >
      {/* Subtle Masked Architectural Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage:
            "radial-gradient(ellipse 80% 72% at 54% 48%, #000 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 72% at 54% 48%, #000 32%, transparent 100%)",
        }}
      />

      {/* Animated Violet & Sky-Cyan Aurora Mesh Glows (Echoing MindLyft Brain Logo) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 26, -12, 0],
          y: [0, -18, 14, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-20 h-[440px] w-[520px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.28) 0%, rgba(79, 70, 229, 0.08) 65%, transparent 100%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -28, 14, 0],
          y: [0, 20, -16, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[12%] -right-24 h-[480px] w-[560px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(59, 130, 246, 0.12) 55%, transparent 100%)",
        }}
      />

      {/* Interactive 3D Dual-Hemisphere Neural Sphere Canvas */}
      <ParticleFieldCanvas />

      {/* Main Split Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1360px] px-4 sm:px-8 py-4 lg:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 lg:gap-10">
          {/* Left Column: Editorial Headline, Gradient Motion, CTAs & Pillars */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Frosted Live Authority Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="group relative inline-flex max-w-full items-center gap-2 sm:gap-2.5 overflow-hidden rounded-full border border-white/15 bg-white/[0.06] px-3.5 sm:px-4 py-1.5 text-[11.5px] sm:text-[13px] font-medium tracking-wide text-slate-200 backdrop-blur-md shadow-[0_8px_28px_rgba(3,7,24,0.45)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-300" />
              <span className="truncate">Akurdi, Pune • Hands-On AI &amp; IIT Kanpur C3iHub</span>
            </motion.div>

            {/* Kinetic Animated Slide Headline & Copy */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + "-copy"}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(3px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3.5 sm:mt-5"
              >
                <h1 className="max-w-[740px] text-[28px] sm:text-[43px] lg:text-[46px] xl:text-[56px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
                  <span className="block">{current.headlineTop}</span>
                  <span
                    className="hero-gradient-text mt-1.5 block bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(105deg, #FFFFFF 0%, #C4B5FD 32%, #60A5FA 66%, #38BDF8 100%)",
                    }}
                  >
                    {current.headlineBottom}
                  </span>
                </h1>

                <p className="mt-4 max-w-[590px] text-[14.5px] sm:text-[16.5px] xl:text-[17.5px] leading-[1.6] text-slate-300/95 font-normal">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* High-Contrast Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              {/* Primary High-Contrast White Pill with Violet-Cyan Aura */}
              <div className="relative group">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[2px] rounded-full opacity-75 blur-[6px] transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(90deg, #8B5CF6 0%, #4F46E5 50%, #38BDF8 100%)",
                  }}
                />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.025, y: -1.5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onBookCounselling}
                  className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-6 sm:px-7 py-3 sm:py-3.5 text-[15px] sm:text-[16px] font-semibold text-[#080C24] shadow-[0_12px_28px_rgba(6,10,30,0.45)] transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-indigo-200/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <Calendar className="relative h-4 w-4 sm:h-[18px] sm:w-[18px] stroke-[2.2] text-[#4F46E5]" />
                  <span className="relative">Book a Free Counselling</span>
                </motion.button>
              </div>

              {/* Secondary Dark Frosted Glass Pill */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.025, y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={onDownloadSyllabus}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-5 sm:px-6 py-3 sm:py-3.5 text-[15px] sm:text-[16px] font-medium text-white backdrop-blur-md transition-all hover:border-sky-400/55 hover:bg-white/[0.12] hover:shadow-[0_0_24px_rgba(56,189,248,0.2)] cursor-pointer"
              >
                <Download className="h-4 w-4 sm:h-[18px] sm:w-[18px] stroke-[2] text-sky-300 transition-transform duration-200 group-hover:translate-y-[1.5px]" />
                <span>Download Syllabus</span>
              </motion.button>
            </motion.div>

            {/* Clean Credibility Pillar Chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              {HERO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-1.5 text-[12.5px] font-medium text-slate-200 backdrop-blur-sm"
                  >
                    <Icon className={`h-3.5 w-3.5 ${pillar.tone}`} />
                    <span>{pillar.label}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Mouse-Tilt Neural Showcase Deck */}
          <div
            ref={stageRef}
            className="lg:col-span-6 xl:col-span-5 relative flex items-center justify-center"
            style={{ perspective: 1200 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[440px]"
            >
              {/* Layered Next-Slide Peek Card Behind Active Frame */}
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Switch to next slide: ${nextSlide.imageAlt}`}
                className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 rotate-[2.75deg] scale-[0.95] overflow-hidden rounded-[24px] border border-sky-400/25 bg-[#0D1333] opacity-55 shadow-2xl transition-all duration-300 hover:translate-x-5 hover:opacity-80 cursor-pointer"
              >
                <Image
                  src={nextSlide.image}
                  alt=""
                  fill
                  loading="eager"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#070B1E]/65" />
              </button>

              {/* Main Holographic Gradient Rim Frame */}
              <div
                className="relative rounded-[24px] p-[1.5px] shadow-[0_28px_72px_rgba(3,6,22,0.85)]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(167, 139, 250, 0.72) 0%, rgba(79, 70, 229, 0.32) 48%, rgba(56, 189, 248, 0.75) 100%)",
                }}
              >
                <div className="relative h-[225px] sm:h-[310px] xl:h-[355px] w-full overflow-hidden rounded-[22.5px] bg-[#0B1029]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id + "-card"}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        preload
                        fetchPriority="high"
                        loading="eager"
                        className="object-cover object-center"
                      />
                      {/* Cinematic Dark Left & Bottom Vignette */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(7,10,28,0.45) 0%, rgba(7,10,28,0.08) 38%, rgba(6,9,24,0.92) 100%), linear-gradient(90deg, rgba(6,9,24,0.42) 0%, transparent 28%)",
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Animated Holographic Scan Beam Across Card */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ["-120%", "220%"] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      repeatDelay: 2.8,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-sky-300/15 to-transparent"
                  />

                  {/* Top Frosted HUD Bar */}
                  <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#070B1E]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>
                        0{slideIdx + 1} / 0{HERO_SLIDES.length} • {meta.tag}
                      </span>
                    </span>

                    {/* Live Animated Neural Pulse Bars */}
                    <div
                      aria-hidden="true"
                      className="flex h-6 items-end gap-1 rounded-full border border-white/15 bg-[#070B1E]/65 px-2.5 py-1.5 backdrop-blur-md"
                    >
                      {[0, 1, 2, 3].map((bar) => (
                        <motion.span
                          key={bar}
                          animate={{
                            scaleY: [0.35, 1, 0.45, 0.9, 0.35],
                          }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            delay: bar * 0.18,
                            ease: "easeInOut",
                          }}
                          className={`w-[2.5px] origin-bottom rounded-full ${
                            bar % 2 === 0 ? "bg-violet-400" : "bg-sky-400"
                          }`}
                          style={{ height: "12px" }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Bottom Frosted Glass Caption Overlay */}
                  <div className="absolute inset-x-3 bottom-3 z-10 rounded-[16px] border border-white/15 bg-[#070B1E]/75 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                        {meta.subBadge}
                      </span>
                      <span className="text-[11px] font-medium text-violet-300">
                        Live Cohort
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] sm:text-[15px] font-semibold text-white leading-snug">
                      {current.imageAlt}
                    </p>
                  </div>
                </div>
              </div>

              {/* Single Counter-Phase Floating Telemetry Chip */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="hidden sm:inline-flex absolute -bottom-4 -left-5 z-20 items-center gap-2.5 rounded-2xl border border-white/20 bg-[#0A102B]/90 px-3.5 py-2.5 text-[12.5px] font-semibold text-white backdrop-blur-xl shadow-[0_12px_32px_rgba(3,6,20,0.65)]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-sky-400/30 border border-sky-400/30 text-sky-300">
                  <Cpu className="h-3.5 w-3.5" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] font-medium text-slate-300">
                    Akurdi Campus &amp; Live
                  </div>
                  <div className="text-[12.5px] font-semibold text-white">
                    Mentor-Led AI Labs
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slide Deck Rail & Scroll Cue */}
      <div
        className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 pb-4 sm:pb-5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          {/* Slide Selector Pills with Violet-to-Cyan Progress */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === slideIdx;
              const pillLabel = SLIDE_META[idx]?.shortLabel ?? `0${idx + 1}`;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.headlineTop}`}
                  className={`relative overflow-hidden flex items-center gap-2 rounded-full border px-2.5 py-1 transition-all cursor-pointer ${
                    isActive
                      ? "border-sky-400/60 bg-white/[0.1] text-white shadow-[0_4px_18px_rgba(56,189,248,0.2)]"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <span className="relative h-5 w-5 overflow-hidden rounded-full border border-white/25 shrink-0">
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </span>
                  <span className="relative z-10 text-[12px] font-semibold tracking-wide pr-0.5">
                    0{idx + 1} · {pillLabel}
                  </span>
                  {isActive && !isPaused && (
                    <motion.span
                      key={`progress-${slideIdx}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      className="absolute inset-0 origin-left pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(139, 92, 246, 0.34) 0%, rgba(56, 189, 248, 0.28) 100%)",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Scroll Down Cue */}
          <button
            type="button"
            onClick={scrollToCourses}
            className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-slate-300 transition-colors hover:text-white cursor-pointer"
          >
            <span>Scroll to explore programs</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/[0.05] text-sky-300"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              aria-label="Previous hero slide"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handlePrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:border-sky-400/70 hover:bg-white/[0.14] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2]" />
            </motion.button>
            <motion.button
              type="button"
              aria-label="Next hero slide"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleNext}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:border-sky-400/70 hover:bg-white/[0.14] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Luminous Violet-to-Cyan Bottom Accent Edge */}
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
