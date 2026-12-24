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
  ArrowLeft,
  ArrowRight,
  Calendar,
  Download,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import ParticleFieldCanvas from "@/components/ParticleFieldCanvas";
import PartnerLogos from "@/components/PartnerLogos";
import HeroBulletList from "@/components/HeroBulletList";
import { HERO_SLIDES } from "@/content/homepageData";

interface HeroSectionProps {
  onBookCounselling: () => void;
  onDownloadSyllabus: () => void;
}

const SLIDE_DURATION_MS = 5600;

const SLIDE_META = [
  {
    shortLabel: "Career Launch",
    tag: "CAREER LAUNCH",
    subBadge: "IIT Kanpur Joint Certification",
    coord: "LAB 01 · AKURDI, PUNE",
  },
  {
    shortLabel: "Kalam Lab",
    tag: "KALAM LAB",
    subBadge: "LLM & Agentic Pipelines",
    coord: "LAB 02 · PRODUCTION AI",
  },
  {
    shortLabel: "International Internship",
    tag: "INTERNATIONAL INTERNSHIP",
    subBadge: "Kalam Centre × Russian Partners",
    coord: "LIVE ONLINE · 2 MONTHS",
  },
];

const RING_RADIUS = 11;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function HeroSection({
  onBookCounselling,
  onDownloadSyllabus,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Pointer-driven architectural 3D perspective tilt + specular glare
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 160,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 160,
    damping: 24,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 24,
  });
  const specularGlare = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(186, 230, 253, 0.14), transparent 65%)`;

  // Scroll-linked physical depth between editorial copy & visual deck
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const deckScrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, 20]);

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
  const nextMeta = SLIDE_META[nextIdx] ?? SLIDE_META[0];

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
      ref={sectionRef}
      id="hero"
      className="relative -mt-[74px] pt-[74px] min-h-[100dvh] flex flex-col justify-between overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(155deg, #050816 0%, #0A0F29 48%, #10153A 100%)",
      }}
    >
      {/* Masked Architectural Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 84% 76% at 54% 48%, #000 32%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 76% at 54% 48%, #000 32%, transparent 100%)",
        }}
      />

      {/* Deep Atmospheric Ambient Vignette (Calm, Architectural) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[520px] w-[620px] rounded-full opacity-75 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(109, 40, 217, 0.24) 0%, rgba(79, 70, 229, 0.08) 65%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] -right-24 h-[560px] w-[640px] rounded-full opacity-75 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(59, 130, 246, 0.1) 55%, transparent 100%)",
        }}
      />

      {/* Interactive 3D Dual-Hemisphere Neural Sphere Canvas (Pulses on Slide Switch) */}
      <ParticleFieldCanvas pulseKey={slideIdx} />

      {/* Main Split Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] py-4 sm:py-6 lg:py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-9 lg:gap-10">
          {/* Left Column: Authoritative Editorial Headline, CTAs & Pillars */}
          <motion.div
            style={{ y: copyScrollY }}
            className="lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            {/* Precision Campus Authority Tag */}
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] sm:text-[13px] font-medium tracking-wide text-slate-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-300" />
              <span className="truncate">
                Akurdi, Pune · Hands-On AI &amp; IIT Kanpur C3iHub
              </span>
            </div>

            {/* Kinetic Editorial Masked Headline & Description */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id + "-copy"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-4 sm:mt-5 w-full"
              >
                <h1 className="max-w-[740px] text-[32px] sm:text-[44px] lg:text-[48px] xl:text-[54px] 2xl:text-[60px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                  <span className="block overflow-hidden pb-1">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-60%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="block"
                    >
                      {current.headlineTop}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1.5">
                    <motion.span
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-60%", opacity: 0 }}
                      transition={{
                        duration: 0.54,
                        delay: 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="hero-gradient-text block bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(105deg, #FFFFFF 0%, #C4B5FD 34%, #60A5FA 68%, #38BDF8 100%)",
                      }}
                    >
                      {current.headlineBottom}
                    </motion.span>
                  </span>
                </h1>

                <motion.div
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mx-auto max-w-[590px] lg:mx-0"
                >
                  <HeroBulletList
                    className="mt-3.5 text-[15px] font-normal leading-[1.58] text-slate-300/95 sm:mt-4 sm:text-[16.5px] xl:text-[18px]"
                    items={current.description}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Executive Dual CTAs */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={onBookCounselling}
                className="cta-gradient group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 sm:px-8 sm:py-4 text-[15px] sm:text-[16px] font-semibold shadow-[0_14px_34px_rgba(6,10,30,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Calendar className="h-[18px] w-[18px] stroke-[2.2] text-[#4F46E5] transition-transform duration-300 group-hover:scale-110" />
                <span>Book a Free Counselling</span>
                <ArrowRight className="h-4 w-4 stroke-[2.2] text-[#4F46E5] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onDownloadSyllabus}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/22 bg-white/[0.06] px-6 py-3.5 sm:px-7 sm:py-4 text-[15px] sm:text-[16px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/[0.12] active:translate-y-0 cursor-pointer"
              >
                <Download className="h-[18px] w-[18px] stroke-[2] text-sky-300 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download Syllabus</span>
              </button>
            </div>

            <PartnerLogos
              dark
              className="mt-6 pb-3 justify-center sm:mt-7 lg:justify-start"
            />
          </motion.div>

          {/* Right Column: Kalam Centre Acknowledgement + Full-Scale Architectural Curtain-Wipe Showcase Deck */}
          <motion.div
            ref={stageRef}
            style={{ y: deckScrollY, perspective: 1400 }}
            className="lg:col-span-6 relative flex flex-col items-center lg:items-end justify-center gap-3.5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            <div className="inline-flex max-w-[340px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/[0.1] px-4 py-3 shadow-lg backdrop-blur-md lg:-mt-12 lg:mb-2">
              <span className="text-center text-[11px] sm:text-[11.5px] leading-snug font-medium text-slate-200">
                MindLyft AI collaborates with <strong className="font-bold text-white">Kalam Centre</strong>, which holds the MoU with these partners in <strong className="font-bold text-white">RUSSIA.</strong>
              </span>
              <span className="relative inline-flex h-[68px] w-[190px] sm:h-[76px] sm:w-[210px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white px-3 py-2 shadow-md">
                <Image
                  src="/images/kalam-centre-logo.png"
                  alt="Kalam Centre"
                  fill
                  sizes="(max-width: 639px) 190px, 210px"
                  className="object-contain p-1.5"
                />
              </span>
            </div>

            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="group/deck relative w-full max-w-[640px]"
            >
              {/* Stacked Next-Slide Architectural Card Behind Main Stage */}
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Switch to next slide: ${nextSlide.imageAlt}`}
                className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 rotate-[2.2deg] scale-[0.96] overflow-hidden rounded-[26px] border border-white/15 bg-[#0D1333] opacity-65 shadow-2xl transition-all duration-500 ease-out group-hover/deck:translate-x-6 group-hover/deck:translate-y-5 group-hover/deck:rotate-[3.5deg] group-hover/deck:opacity-85 cursor-pointer"
              >
                <Image
                  src={nextSlide.image}
                  alt=""
                  fill
                  loading="eager"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#070B1E]/60 transition-opacity duration-300 group-hover/deck:bg-[#070B1E]/45" />
                <span className="absolute top-4 right-5 rounded-full border border-white/20 bg-[#070B1E]/75 px-3 py-1 text-[10.5px] font-semibold tracking-wider text-sky-200 backdrop-blur-md">
                  NEXT · {nextMeta.tag}
                </span>
              </button>

              {/* Main Precision Architectural Frame */}
              <div className="relative overflow-hidden rounded-[26px] border border-white/20 bg-[#090E27] shadow-[0_32px_84px_rgba(3,6,22,0.85)]">
                {/* Optical Corner Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 z-20 h-3 w-3 border-t border-l border-sky-300/60 transition-all duration-300 group-hover/deck:h-4 group-hover/deck:w-4"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 z-20 h-3 w-3 border-t border-r border-sky-300/60 transition-all duration-300 group-hover/deck:h-4 group-hover/deck:w-4"
                />

                <div className="relative h-[280px] sm:h-[360px] lg:h-[clamp(350px,49dvh,505px)] w-full overflow-hidden bg-[#0B1029]">
                  {/* Directional Curtain-Wipe Slide Transition + Ken Burns Slow Drift */}
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={current.id + "-stage"}
                      initial={{
                        clipPath: "inset(0% 0% 0% 100%)",
                        scale: 1.07,
                      }}
                      animate={{
                        clipPath: "inset(0% 0% 0% 0%)",
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0.35,
                        scale: 0.98,
                      }}
                      transition={{
                        clipPath: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                        scale: { duration: 5.4, ease: "easeOut" },
                        opacity: { duration: 0.45 },
                      }}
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
                      {/* Cinematic Vignette */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(7,10,28,0.42) 0%, rgba(7,10,28,0.06) 36%, rgba(6,9,24,0.92) 100%), linear-gradient(90deg, rgba(6,9,24,0.35) 0%, transparent 28%)",
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Pointer-Responsive Specular Glass Reflection */}
                  <motion.div
                    aria-hidden="true"
                    style={{ background: specularGlare }}
                    className="pointer-events-none absolute inset-0 z-10"
                  />

                  {/* Top Precision Telemetry Bar + Circular SVG Progress Timer */}
                  <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4 sm:p-5">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#070B1E]/75 px-3.5 py-1.5 text-[11px] sm:text-[11.5px] font-semibold tracking-wider text-slate-100 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>
                        0{slideIdx + 1} / 0{HERO_SLIDES.length} · {meta.tag}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#070B1E]/75 text-white backdrop-blur-md transition-colors hover:border-sky-300/60 cursor-pointer"
                    >
                      <svg
                        className="absolute inset-0 h-full w-full -rotate-90"
                        viewBox="0 0 28 28"
                        aria-hidden="true"
                      >
                        <circle
                          cx="14"
                          cy="14"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="1.75"
                        />
                        {!isPaused && (
                          <motion.circle
                            key={`ring-${slideIdx}`}
                            cx="14"
                            cy="14"
                            r={RING_RADIUS}
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeDasharray={RING_CIRCUMFERENCE}
                            initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{
                              duration: SLIDE_DURATION_MS / 1000,
                              ease: "linear",
                            }}
                          />
                        )}
                      </svg>
                      {isPaused ? (
                        <Play className="h-3 w-3 fill-current text-sky-300" />
                      ) : (
                        <Pause className="h-3 w-3 text-slate-200" />
                      )}
                    </button>
                  </div>

                  {/* Integrated Bottom Architectural Caption Dock */}
                  <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 z-20 rounded-[18px] border border-white/15 bg-[#070B1E]/80 p-4 sm:p-5 backdrop-blur-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                        {meta.subBadge}
                      </span>
                      <span className="text-[11px] font-medium tracking-wider text-violet-200/85">
                        {meta.coord}
                      </span>
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={current.id + "-caption"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="mt-1.5 text-[14.5px] sm:text-[16px] font-semibold text-white leading-snug"
                      >
                        {current.href ? (
                          <Link
                            href={current.href}
                            className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors underline decoration-sky-400/50 underline-offset-4"
                          >
                            <span>{current.imageAlt}</span>
                            <ArrowRight className="h-4 w-4 shrink-0" />
                          </Link>
                        ) : (
                          current.imageAlt
                        )}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Slide Deck Rail & Scroll Cue */}
      <div
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] pb-4 sm:pb-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-4">
          {/* Slide Selector Pills with Shared Layout Highlight */}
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
                  className={`relative overflow-hidden flex items-center gap-2.5 rounded-full border px-3 py-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? "border-sky-400/60 bg-white/[0.1] text-white"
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
                  <span className="relative z-10 text-[12px] sm:text-[12.5px] font-semibold tracking-wide pr-0.5">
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
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(90deg, #8B5CF6 0%, #38BDF8 100%)",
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
            className="group hidden md:inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-300 transition-colors hover:text-white cursor-pointer"
          >
            <span>Scroll to explore programmes</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/[0.05] text-sky-300 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-sky-300/60">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous hero slide"
              onClick={handlePrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-sky-400/70 hover:bg-white/[0.14] active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2]" />
            </button>
            <button
              type="button"
              aria-label="Next hero slide"
              onClick={handleNext}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-sky-400/70 hover:bg-white/[0.14] active:scale-95 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </button>
          </div>
        </div>
      </div>

      {/* Luminous Violet-to-Cyan Bottom Horizon Edge */}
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
