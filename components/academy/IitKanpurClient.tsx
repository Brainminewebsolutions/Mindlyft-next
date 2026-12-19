"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  User,
  Wifi,
  X,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import FAQSection from "@/components/FAQSection";
import HeroBulletList from "@/components/HeroBulletList";
import {
  IIT_BUILT_FOR,
  IIT_COLLABORATION,
  IIT_COUNSELLING_CTA,
  IIT_COURSES_SECTION,
  IIT_ECOSYSTEM,
  IIT_FAQS,
  IIT_HERO,
  IIT_INSTRUCTORS_SECTION,
  IIT_LEARNING_JOURNEY,
  IIT_OUTCOMES,
  IIT_PROGRAMMES_COMPARISON,
  IitInstructor,
} from "@/content/iitKanpurData";

const COLLAB_ICONS = [Award, GraduationCap, BookOpenCheck];
const ECOSYSTEM_ICONS = [Lightbulb, TrendingUp];
const AUDIENCE_ICONS = [ShieldCheck, RefreshCw, Briefcase];
const JOURNEY_ICONS = [Phone, BookOpen, FlaskConical, Award];

const PERSONA_TARGETS = [
  "75-hours-course-for-technical",
  "level-1-beginner-and-intermediate",
  "75-hours-course-for-non-technical",
];

function AnimatedOutcomeValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : "";
  const rawNum = match ? Number.parseFloat(match[2]) : null;
  const hasDecimal = match ? match[2].includes(".") : false;
  const suffix = match ? match[3] : "";
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || rawNum === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = rawNum * eased;
      const formatted = hasDecimal ? val.toFixed(1) : `${Math.round(val)}`;
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hasDecimal, inView, prefix, rawNum, suffix, value]);

  return <span ref={ref}>{display}</span>;
}

export default function IitKanpurClient() {
  const [modeFilter, setModeFilter] = useState<
    "All" | "Flagship Programme" | "Capsule Programmes"
  >("All");
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<
    "All" | "Flagship Programme" | "Capsule Programmes"
  >("All");
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [hoveredJourneyIdx, setHoveredJourneyIdx] = useState<number | null>(null);
  const [selectedInstructor, setSelectedInstructor] =
    useState<IitInstructor | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    if (!selectedInstructor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedInstructor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedInstructor]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const filteredComparisonRows = IIT_PROGRAMMES_COMPARISON.rows.filter((r) => {
    if (modeFilter === "All") return true;
    return r.category === modeFilter;
  });

  const filteredSkillCourses =
    skillCategoryFilter === "All"
      ? IIT_COURSES_SECTION.courses
      : IIT_COURSES_SECTION.courses.filter(
          (course) => course.category === skillCategoryFilter
        );

  const scrollToCourse = (slug: string) => {
    document.getElementById(`iit-course-${slug}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const featuredOutcome = IIT_OUTCOMES.metrics[0];
  const secondaryOutcomes = IIT_OUTCOMES.metrics.slice(1);

  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* 1. Cyber Briefing Split Hero (includes integrated overview narrative) */}
          <section
            className="relative overflow-hidden py-10 sm:py-14 lg:py-16 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 52%, #171436 100%)",
            }}
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-screen">
              <Image
                src={IIT_HERO.bgImage}
                alt=""
                fill
                priority
                className="object-cover object-center"
              />
            </div>

            {/* Hexagonal Cyber Lattice + Radar Sweep & Encrypted Stream Lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
            >
              <defs>
                <pattern
                  id="iit-hex-grid"
                  width="56"
                  height="96"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 64 L56 80 L56 96 M28 64 L0 80 L0 96"
                    fill="none"
                    stroke="rgba(129, 140, 248, 0.55)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#iit-hex-grid)" />
            </svg>

            {/* Rotating Cyber Defense Radar Sweep */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full opacity-45"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(56,189,248,0.28) 0deg, rgba(83,76,159,0.14) 55deg, transparent 130deg, transparent 360deg)",
                maskImage:
                  "radial-gradient(circle, black 35%, transparent 72%)",
              }}
            />

            {/* Vertical Encrypted Data Ribbons */}
            {[14, 34, 68, 86].map((leftPct, idx) => (
              <motion.span
                key={leftPct}
                aria-hidden="true"
                animate={{ y: ["-25%", "115%"], opacity: [0, 0.65, 0] }}
                transition={{
                  duration: 6 + idx * 1.4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: idx * 1.1,
                }}
                style={{ left: `${leftPct}%` }}
                className="pointer-events-none absolute top-0 h-28 w-[1.5px] bg-gradient-to-b from-transparent via-sky-300/70 to-transparent"
              />
            ))}

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Briefing Copy + Narrative */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="lg:col-span-7"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-white/[0.07] px-4 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.15em] text-sky-200 backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                    <span>Joint Certification · C3iHub, IIT Kanpur</span>
                  </div>

                  <h1 className="mt-5 text-[28px] sm:text-[40px] lg:text-[46px] xl:text-[52px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#F8F7FB]">
                    <span>{IIT_HERO.headlineMain}</span>{" "}
                    <span
                      className="hero-gradient-text mt-1 inline-block bg-clip-text text-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(110deg, #A78BFA 0%, #818CF8 28%, #38BDF8 56%, #E0E7FF 82%, #9E86F7 100%)",
                      }}
                    >
                      {IIT_HERO.headlineAccent}
                    </span>
                  </h1>

                  <HeroBulletList
                    className="mt-4 max-w-[590px] text-[14.5px] font-normal leading-[1.6] text-sky-200 sm:text-[15.5px] xl:text-[16px]"
                    items={[IIT_HERO.leadStatement, ...IIT_HERO.paragraphs]}
                  />

                  <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
                    <Link
                      href={IIT_HERO.ctaHref}
                      className="cta-gradient inline-flex h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold shadow-[0_12px_28px_rgba(83,76,159,0.5)] transition-all hover:-translate-y-0.5"
                    >
                      <CalendarCheck className="h-4 w-4 text-sky-200" />
                      <span>{IIT_HERO.ctaLabel}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        openCounselling("IIT Kanpur C3iHub Cyber Security")
                      }
                      className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/[0.08] px-6 text-[14.5px] font-semibold text-white backdrop-blur-md transition-colors hover:border-sky-300/60 hover:bg-white/[0.15] cursor-pointer"
                    >
                      Quick Callback
                    </button>

                    <a
                      href="#programmes"
                      className="inline-flex h-[48px] items-center justify-center gap-1.5 px-2 text-[14.5px] font-semibold text-sky-300 hover:text-white transition-colors"
                    >
                      <span>Compare 3 Programmes</span>
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>

                {/* Right Interactive 3D Credential Dossier */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="lg:col-span-5"
                  style={{ perspective: 1100 }}
                >
                  <motion.div
                    ref={stageRef}
                    onMouseMove={handleStageMove}
                    onMouseLeave={handleStageLeave}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative mx-auto max-w-[460px] rounded-[30px] border border-white/18 bg-white/[0.06] p-6 backdrop-blur-xl shadow-[0_26px_70px_rgba(3,6,22,0.75)]"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        Jointly Issued Seal
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
                        Akurdi + Online
                      </span>
                    </div>

                    <div className="mt-5 rounded-[22px] bg-white p-6 text-[#312D63] shadow-xl">
                      <div className="grid grid-cols-11 items-center gap-2">
                        <div className="col-span-5 flex flex-col items-center text-center">
                          <div className="relative h-20 w-20 sm:h-24 sm:w-24">
                            <Image
                              src={IIT_HERO.mindlyftLogo}
                              alt="MindLyft AI"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="mt-2 text-[13px] font-extrabold text-[#312D63]">
                            MindLyftAI
                          </span>
                        </div>

                        <div className="col-span-1 flex justify-center">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFEBF9] text-[#534C9F]">
                            <Handshake className="h-4 w-4" />
                          </div>
                        </div>

                        <div className="col-span-5 flex flex-col items-center text-center">
                          <div className="relative h-20 w-20 sm:h-24 sm:w-24">
                            <Image
                              src={IIT_HERO.c3ihubLogo}
                              alt="C3iHub IIT Kanpur"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="mt-2 text-[13px] font-extrabold text-[#312D63]">
                            C3iHub IIT Kanpur
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      {[
                        { k: "Programmes", v: "3 Structured Cyber Programmes" },
                        { k: "Duration", v: "40 to 100 Hours" },
                        { k: "Faculty", v: "9+ C3iHub Practitioners" },
                      ].map((row) => (
                        <div
                          key={row.k}
                          className="flex items-center justify-between rounded-[14px] border border-white/10 bg-[#0D1333]/85 px-4 py-2.5 text-[13px]"
                        >
                          <span className="text-[#E7E4F6]/70">{row.k}</span>
                          <span className="font-bold text-white">{row.v}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. The Collaboration & Ecosystem — Unified Architectural Showcase */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              {/* Collaboration Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-28">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {IIT_COLLABORATION.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {IIT_COLLABORATION.heading}
                  </h2>
                  <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#312D63]/78">
                    {IIT_COLLABORATION.subtitle}
                  </p>

                  {/* Partner Crest Card */}
                  <div className="mt-7 flex items-center justify-between gap-4 rounded-[22px] border border-[#534C9F]/20 bg-[#F8F7FB] px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0">
                        <Image
                          src={IIT_COLLABORATION.partners[0].image}
                          alt={IIT_COLLABORATION.partners[0].name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <span className="text-[13.5px] font-bold text-[#312D63]">
                        {IIT_COLLABORATION.partners[0].name}
                      </span>
                    </div>
                    <Handshake className="h-5 w-5 text-[#534C9F] shrink-0" />
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0">
                        <Image
                          src={IIT_COLLABORATION.partners[1].image}
                          alt={IIT_COLLABORATION.partners[1].name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <span className="text-[13.5px] font-bold text-[#312D63]">
                        {IIT_COLLABORATION.partners[1].name}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right 3 Numbered Collaboration Pillars */}
                <div className="lg:col-span-7 space-y-4">
                  {IIT_COLLABORATION.cards.map((card, idx) => {
                    const Icon = COLLAB_ICONS[idx % COLLAB_ICONS.length];
                    return (
                      <motion.div
                        key={card.title}
                        initial={{ opacity: 0, x: 18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        whileHover={{ x: 6 }}
                        className="group flex items-start gap-5 rounded-[24px] border border-[#534C9F]/18 bg-[#F8F7FB] p-6 sm:p-7 transition-all hover:border-[#534C9F] hover:bg-white hover:shadow-[0_18px_42px_rgba(83,76,159,0.14)]"
                      >
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md transition-transform group-hover:scale-110"
                          style={{
                            background:
                              "linear-gradient(135deg, #534C9F 0%, #312D63 100%)",
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#534C9F]">
                            0{idx + 1} · Academic Advantage
                          </span>
                          <h3 className="mt-1 text-[19px] font-bold text-[#312D63]">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-[1.65] text-[#312D63]/78">
                            {card.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Integrated Cosmic Ecosystem Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="mt-10 sm:mt-12 overflow-hidden rounded-[30px] p-7 sm:p-10 text-white shadow-[0_26px_64px_rgba(49,45,99,0.24)]"
                style={{
                  background:
                    "linear-gradient(145deg, #070B1E 0%, #171436 55%, #312D63 100%)",
                }}
              >
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
                  <div className="max-w-[660px]">
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      {IIT_ECOSYSTEM.eyebrow}
                    </span>
                    <h2 className="mt-4 text-[28px] sm:text-[38px] font-extrabold leading-tight text-white">
                      {IIT_ECOSYSTEM.headingTop}{" "}
                      <span className="text-sky-300">
                        {IIT_ECOSYSTEM.headingHighlight}
                      </span>
                    </h2>
                  </div>
                  <p className="max-w-[460px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#E7E4F6]/82">
                    {IIT_ECOSYSTEM.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {IIT_ECOSYSTEM.cards.map((card, idx) => {
                    const Icon = ECOSYSTEM_ICONS[idx % ECOSYSTEM_ICONS.length];
                    return (
                      <div
                        key={card.title}
                        className="rounded-[22px] border border-white/12 bg-white/[0.06] p-6 sm:p-7 backdrop-blur-md"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="text-[18.5px] font-bold text-white">
                            {card.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#E7E4F6]/85">
                          {card.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 3. Programmes Interactive Selector & Architectural Comparison Matrix */}
          <section
            id="programmes"
            className="scroll-mt-24 py-10 sm:py-14"
            style={{
              background:
                "linear-gradient(180deg, #EFEBF9 0%, #F8F7FB 100%)",
            }}
          >
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {IIT_PROGRAMMES_COMPARISON.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {IIT_PROGRAMMES_COMPARISON.heading}
                  </h2>
                  <p className="mt-2.5 max-w-[660px] text-[15.5px] sm:text-[17px] text-[#312D63]/80">
                    {IIT_PROGRAMMES_COMPARISON.subtitle}
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="inline-flex self-start rounded-full border border-[#534C9F]/20 bg-white p-1.5 shadow-xs">
                  {(["All", "Flagship Programme", "Capsule Programmes"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setModeFilter(tab);
                        setActiveTrackIdx(0);
                      }}
                      className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                        modeFilter === tab
                          ? "bg-[#312D63] text-white shadow-sm"
                          : "text-[#312D63]/75 hover:text-[#312D63]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Architectural Track Comparison Cards */}
              <div className="space-y-4">
                {filteredComparisonRows.map((row, idx) => {
                  const isFocused = activeTrackIdx === idx;
                  const isFlagship = row.category === "Flagship Programme";
                  return (
                    <motion.div
                      key={row.programme}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      onMouseEnter={() => setActiveTrackIdx(idx)}
                      onClick={() => scrollToCourse(row.targetSlug)}
                      className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-4 rounded-[22px] transition-all cursor-pointer ${
                        isFlagship
                          ? "border-2 border-[#534C9F] bg-gradient-to-r from-white via-[#F6F4FE] to-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(83,76,159,0.18)]"
                          : isFocused
                            ? "border border-[#534C9F] bg-white p-4 sm:p-5 shadow-[0_14px_34px_rgba(83,76,159,0.12)]"
                            : "border border-[#534C9F]/18 bg-white/85 p-4 sm:p-5 hover:bg-white"
                      }`}
                    >
                      <div className="lg:col-span-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] ${
                            isFlagship
                              ? "bg-[#534C9F] text-white shadow-xs"
                              : "bg-[#F0EEFA] text-[#534C9F]"
                          }`}
                        >
                          {row.category}
                        </span>
                        <h3
                          className={`mt-2 font-bold text-[#312D63] ${
                            isFlagship ? "text-[19px] sm:text-[21px]" : "text-[16.5px]"
                          }`}
                        >
                          {row.programme}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {row.audience.map((a) => (
                            <span
                              key={a}
                              className="rounded-full border border-[#534C9F]/20 bg-[#F8F7FB] px-2.5 py-0.5 text-[11px] font-medium text-[#403A82]"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-2">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#534C9F]">
                          Hours
                        </span>
                        <span className="text-[15px] font-bold text-[#312D63]">
                          {row.hours} Hours
                        </span>
                      </div>

                      <div className="lg:col-span-3">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#534C9F]">
                          Format
                        </span>
                        <span className="text-[14px] text-[#312D63]/85">
                          {row.format}
                        </span>
                      </div>

                      <div className="lg:col-span-2">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#534C9F]">
                          Level
                        </span>
                        <span className="text-[14px] text-[#312D63]/85">
                          {row.level}
                        </span>
                      </div>

                      <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-end justify-between gap-2">
                        <span className="text-[18px] font-extrabold text-[#534C9F]">
                          {row.fee}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#312D63]">
                          <span>Inspect</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Explore Our Courses — Horizontal Staggered Editorial Showcase */}
              <div className="mt-12">
                <div className="text-center mb-8 sm:mb-10">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {IIT_COURSES_SECTION.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {IIT_COURSES_SECTION.headingTop}{" "}
                    <span className="text-[#534C9F]">
                      {IIT_COURSES_SECTION.headingHighlight}
                    </span>
                  </h2>
                  <p className="mt-2 text-[15.5px] sm:text-[17px] text-[#312D63]/75">
                    {IIT_COURSES_SECTION.subtitle}
                  </p>
                  <div className="mt-5 inline-flex flex-wrap items-center justify-center rounded-full border border-[#534C9F]/20 bg-white p-1.5 shadow-xs">
                    {(
                      ["All", "Flagship Programme", "Capsule Programmes"] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSkillCategoryFilter(cat)}
                        className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                          skillCategoryFilter === cat
                            ? "bg-[#312D63] text-white shadow-sm"
                            : "text-[#312D63]/75 hover:text-[#312D63]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  {filteredSkillCourses
                    .filter((c) => c.category === "Flagship Programme")
                    .map((course) => {
                      const ModeIcon = course.mode === "Online" ? Wifi : MapPin;
                      return (
                        <motion.article
                          key={course.id}
                          id={`iit-course-${course.slug}`}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: 0.45 }}
                          className="group overflow-hidden rounded-[28px] border-2 border-[#534C9F] bg-white shadow-[0_22px_56px_rgba(83,76,159,0.18)]"
                        >
                          <div className="grid grid-cols-1 lg:grid-cols-12">
                            <div className="relative min-h-[260px] lg:min-h-[340px] lg:col-span-5 overflow-hidden bg-[#171436]">
                              <Image
                                src={course.image}
                                alt={course.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F29]/80 via-[#0A0F29]/20 to-transparent" />
                              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                                <span className="rounded-full bg-[#534C9F] px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-wider text-white shadow">
                                  Flagship Programme · {course.durationHours}h
                                </span>
                                <span className="rounded-full bg-white px-4 py-1 text-[14px] font-extrabold text-[#312D63] shadow">
                                  {course.priceFormatted}
                                </span>
                              </div>
                            </div>

                            <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-9 bg-gradient-to-br from-white via-[#FAF9FE] to-[#F3F0FC]">
                              <div>
                                <span className="mb-2.5 inline-flex rounded-full bg-[#534C9F] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                                  {course.category}
                                </span>
                                <h3 className="text-[24px] sm:text-[28px] font-extrabold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                                  {course.name}
                                </h3>

                                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-[#312D63]/75">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock className="h-4 w-4 text-[#534C9F]" />
                                    {course.durationHours} h
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <Globe className="h-4 w-4 text-[#534C9F]" />
                                    {course.language}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <ModeIcon className="h-4 w-4 text-[#534C9F]" />
                                    {course.mode}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <User className="h-4 w-4 text-[#534C9F]" />
                                    {course.instructor}
                                  </span>
                                </div>

                                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#312D63]/85">
                                  {course.description}
                                </p>

                                {course.highlights.length > 0 && (
                                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {course.highlights.map((hl) => (
                                      <li
                                        key={hl}
                                        className="flex items-start gap-2 text-[13px] font-medium text-[#312D63]/85"
                                      >
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#534C9F]" />
                                        <span>{hl}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D6D2F0] pt-5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#534C9F]">
                                    Who This Is For:
                                  </span>
                                  {course.whoThisIsFor.map((chip) => (
                                    <span
                                      key={chip}
                                      className="rounded-full border border-[#534C9F]/20 bg-white px-3 py-0.5 text-[11.5px] font-semibold text-[#312D63]"
                                    >
                                      {chip}
                                    </span>
                                  ))}
                                </div>

                                <Link
                                  href={course.href}
                                  className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-bold text-white shadow-md transition-all hover:brightness-110"
                                  style={{
                                    background:
                                      "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                                  }}
                                >
                                  <span>View Flagship Program</span>
                                  <ArrowRight className="h-4 w-4" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}

                  {filteredSkillCourses.some((c) => c.category === "Capsule Programmes") && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredSkillCourses
                        .filter((c) => c.category === "Capsule Programmes")
                        .map((course) => {
                          const ModeIcon = course.mode === "Online" ? Wifi : MapPin;
                          return (
                            <motion.article
                              key={course.id}
                              id={`iit-course-${course.slug}`}
                              initial={{ opacity: 0, y: 16 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.15 }}
                              transition={{ duration: 0.4 }}
                              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#534C9F]/20 bg-white shadow-[0_10px_28px_rgba(49,45,99,0.07)] transition-all hover:border-[#534C9F]/50 hover:shadow-[0_18px_40px_rgba(83,76,159,0.13)]"
                            >
                              <div className="relative h-[200px] w-full overflow-hidden bg-[#171436]">
                                <Image
                                  src={course.image}
                                  alt={course.name}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F29]/80 via-[#0A0F29]/20 to-transparent" />
                                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                                  <span className="rounded-full bg-[#0A0F29]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200 backdrop-blur-md">
                                    {course.durationHours} Hours · {course.mode}
                                  </span>
                                  <span className="rounded-full bg-white px-3.5 py-1 text-[13px] font-extrabold text-[#312D63] shadow">
                                    {course.priceFormatted}
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                  <span className="mb-2 inline-flex rounded-full bg-[#F0EEFA] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
                                    Capsule Programme
                                  </span>
                                  <h3 className="text-[19px] sm:text-[21px] font-extrabold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                                    {course.name}
                                  </h3>

                                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] font-semibold text-[#312D63]/75">
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="h-3.5 w-3.5 text-[#534C9F]" />
                                      {course.durationHours} h
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <ModeIcon className="h-3.5 w-3.5 text-[#534C9F]" />
                                      {course.mode}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <User className="h-3.5 w-3.5 text-[#534C9F]" />
                                      {course.instructor}
                                    </span>
                                  </div>

                                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#312D63]/80">
                                    {course.description}
                                  </p>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E4F6] pt-4">
                                  <div className="flex flex-wrap gap-1.5">
                                    {course.whoThisIsFor.map((chip) => (
                                      <span
                                        key={chip}
                                        className="rounded-full border border-[#534C9F]/20 bg-[#F8F7FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#312D63]"
                                      >
                                        {chip}
                                      </span>
                                    ))}
                                  </div>

                                  <Link
                                    href={course.href}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#534C9F] px-5 py-2 text-[13px] font-bold text-white shadow-sm transition-all hover:bg-[#403A82]"
                                  >
                                    <span>View Capsule</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                              </div>
                            </motion.article>
                          );
                        })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Who These Programmes Are For + How The Programme Runs */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center max-w-[740px] mx-auto">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {IIT_BUILT_FOR.eyebrow}
                </span>
                <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {IIT_BUILT_FOR.heading}
                </h2>
                <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#312D63]/78">
                  {IIT_BUILT_FOR.subtitle}
                </p>
              </div>

              <div className="mt-11 grid grid-cols-1 md:grid-cols-3 gap-6">
                {IIT_BUILT_FOR.cards.map((card, idx) => {
                  const Icon = AUDIENCE_ICONS[idx % AUDIENCE_ICONS.length];
                  return (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={{ y: -6 }}
                      className="flex flex-col justify-between rounded-[26px] border border-[#534C9F]/18 bg-[#F8F7FB] p-7 shadow-sm transition-all hover:border-[#534C9F] hover:bg-white hover:shadow-[0_20px_44px_rgba(83,76,159,0.14)]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
                            style={{
                              background:
                                "linear-gradient(135deg, #534C9F 0%, #403A82 100%)",
                            }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#534C9F]/60">
                            Path 0{idx + 1}
                          </span>
                        </div>
                        <h3 className="mt-5 text-[19px] font-bold text-[#312D63]">
                          {card.title}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#312D63]/78">
                          {card.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => scrollToCourse(PERSONA_TARGETS[idx])}
                        className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#534C9F] hover:text-[#312D63] cursor-pointer"
                      >
                        <span>Jump to matching track</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Horizontal Connected 4-Stage Learning Pipeline */}
              <div className="mt-12 rounded-[30px] border border-[#534C9F]/20 bg-[#EFEBF9]/60 p-6 sm:p-9">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div>
                    <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                      {IIT_LEARNING_JOURNEY.eyebrow}
                    </span>
                    <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                      {IIT_LEARNING_JOURNEY.headingTop}{" "}
                      <span className="text-[#534C9F]">
                        {IIT_LEARNING_JOURNEY.headingHighlight}
                      </span>
                    </h2>
                  </div>
                  <p className="max-w-[440px] text-[15px] leading-[1.6] text-[#312D63]/78">
                    {IIT_LEARNING_JOURNEY.subtitle}
                  </p>
                </div>

                <div className="relative mt-8 flex flex-col lg:flex-row gap-4 items-stretch">
                  {IIT_LEARNING_JOURNEY.steps.map((step, idx) => {
                    const Icon = JOURNEY_ICONS[idx % JOURNEY_ICONS.length];
                    const isOpen = hoveredJourneyIdx === idx;
                    return (
                      <motion.div
                        key={step.num}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.08,
                          layout: { type: "spring", stiffness: 260, damping: 26 },
                        }}
                        onMouseEnter={() => setHoveredJourneyIdx(idx)}
                        onMouseLeave={() => setHoveredJourneyIdx(null)}
                        onFocus={() => setHoveredJourneyIdx(idx)}
                        onBlur={() => setHoveredJourneyIdx(null)}
                        onClick={() =>
                          setHoveredJourneyIdx((prev) =>
                            prev === idx ? null : idx
                          )
                        }
                        tabIndex={0}
                        className={`relative flex flex-col justify-between rounded-[22px] border p-6 transition-all duration-300 cursor-pointer focus:outline-none ${
                          isOpen
                            ? "lg:flex-[1.55] -translate-y-1.5 border-[#534C9F] bg-white shadow-[0_22px_48px_rgba(83,76,159,0.2)] ring-2 ring-[#534C9F]/20"
                            : "lg:flex-1 border-[#534C9F]/15 bg-white shadow-sm hover:border-[#534C9F]/45"
                        }`}
                        style={{
                          borderTop: `4px solid ${step.accent}`,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
                              style={{ backgroundColor: step.accent }}
                            >
                              Step {step.num}
                            </span>
                            <div
                              className="flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300"
                              style={{
                                backgroundColor: isOpen
                                  ? step.accent
                                  : `${step.accent}18`,
                                color: isOpen ? "#FFFFFF" : step.accent,
                                transform: isOpen ? "scale(1.08)" : "scale(1)",
                              }}
                            >
                              <Icon className="h-4.5 w-4.5" />
                            </div>
                          </div>
                          <h3 className="mt-4 text-[17.5px] font-bold text-[#312D63]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-[1.6] text-[#312D63]/78">
                            {step.description}
                          </p>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 border-t border-[#E7E4F6] pt-3.5">
                                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                                  <span>Stage {step.num} of 04</span>
                                  <span>{Math.round(((idx + 1) / 4) * 100)}%</span>
                                </div>
                                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEBF9]">
                                  <div
                                    className="h-full rounded-full transition-all duration-300"
                                    style={{
                                      width: `${((idx + 1) / 4) * 100}%`,
                                      backgroundColor: step.accent,
                                    }}
                                  />
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                  <a
                                    href={idx === 0 ? "/contact" : "#programmes"}
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#534C9F] hover:text-[#312D63]"
                                  >
                                    <span>
                                      {idx === 0
                                        ? "Book Free Call"
                                        : "Compare 3 Tracks"}
                                    </span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </a>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Proven Outcomes — Feature Spotlight + 5-Stat Grid */}
          <section className="bg-[#F8F7FB] py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center max-w-[720px] mx-auto">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {IIT_OUTCOMES.eyebrow}
                </span>
                <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {IIT_OUTCOMES.headingTop}{" "}
                  <span className="text-[#534C9F]">
                    {IIT_OUTCOMES.headingHighlight}
                  </span>
                </h2>
                <p className="mt-3 text-[15.5px] sm:text-[17px] text-[#312D63]/78">
                  {IIT_OUTCOMES.subtitle}
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Tall Featured Outcome Pillar */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-4 flex flex-col justify-between rounded-[28px] p-8 sm:p-9 text-white shadow-[0_24px_56px_rgba(49,45,99,0.26)]"
                  style={{
                    background:
                      "linear-gradient(145deg, #0A0F29 0%, #24204E 55%, #534C9F 100%)",
                  }}
                >
                  <div>
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      Alumni Impact
                    </span>
                    <div className="mt-8 text-[64px] sm:text-[74px] font-extrabold leading-none text-sky-300">
                      <AnimatedOutcomeValue value={featuredOutcome.value} />
                    </div>
                    <h3 className="mt-4 text-[22px] font-bold text-white">
                      {featuredOutcome.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.68] text-[#E7E4F6]/88">
                      {featuredOutcome.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-5 text-[12.5px] font-semibold text-sky-200">
                    Tracked 6 months post-completion
                  </div>
                </motion.div>

                {/* Right 5 Outcome Cards */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {secondaryOutcomes.map((metric, idx) => (
                    <motion.div
                      key={metric.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      whileHover={{ y: -4 }}
                      className={`rounded-[22px] border border-[#534C9F]/18 bg-white p-6 shadow-sm transition-all hover:border-[#534C9F]/55 hover:shadow-lg ${
                        idx === secondaryOutcomes.length - 1
                          ? "sm:col-span-2"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 text-[32px] sm:text-[36px] font-extrabold leading-none text-[#534C9F]">
                          <AnimatedOutcomeValue value={metric.value} />
                        </div>
                        <div className="border-l border-[#E7E4F6] pl-4">
                          <h3 className="text-[16.5px] font-bold text-[#312D63]">
                            {metric.title}
                          </h3>
                          <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#312D63]/75">
                            {metric.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 6. Your Instructors — All 9 C3iHub Faculty Visible With Uncropped Portraits & Full Bios */}
          <section
            className="py-10 sm:py-14 text-white"
            style={{
              background:
                "linear-gradient(160deg, #050816 0%, #171436 55%, #312D63 100%)",
            }}
          >
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
              >
                <div className="max-w-[780px]">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                    C3iHub · IIT Kanpur Faculty
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold text-white">
                    {IIT_INSTRUCTORS_SECTION.heading}
                  </h2>
                  <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.65] text-[#E7E4F6]/85">
                    {IIT_INSTRUCTORS_SECTION.subtitle}
                  </p>
                </div>

                <div className="shrink-0 rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-[13px] font-semibold text-sky-200">
                  {IIT_INSTRUCTORS_SECTION.instructors.length} C3iHub Instructors
                </div>
              </motion.div>

              <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {IIT_INSTRUCTORS_SECTION.instructors.map((inst, idx) => (
                  <motion.article
                    key={inst.name}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedInstructor(inst)}
                    className="group flex flex-col overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.06] backdrop-blur-md shadow-xl transition-all hover:border-sky-300/55 hover:bg-white/[0.1] cursor-pointer"
                  >
                    {/* Uncropped Portrait Frame */}
                    <div className="relative h-[250px] w-full overflow-hidden bg-[#0A0F29] border-b border-white/10">
                      <Image
                        src={inst.image}
                        alt=""
                        fill
                        aria-hidden="true"
                        className="object-cover scale-110 opacity-30 blur-2xl"
                      />
                      <div className="relative z-10 h-full w-full p-3">
                        <div className="relative h-full w-full">
                          <Image
                            src={inst.image}
                            alt={inst.alt}
                            fill
                            className="object-contain object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>
                      <span className="absolute top-3.5 right-3.5 z-20 rounded-full border border-white/20 bg-[#0A0F29]/80 px-2.5 py-0.5 text-[11px] font-bold text-sky-200 backdrop-blur-md">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Full Visible Instructor Information */}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex w-fit rounded-full border border-sky-300/30 bg-sky-400/15 px-3 py-1 text-[11px] font-semibold text-sky-200">
                        {inst.roleTag}
                      </span>
                      <h3 className="mt-3 text-[20px] font-extrabold text-white group-hover:text-sky-200 transition-colors">
                        {inst.name}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.68] text-[#E7E4F6]/88">
                        {inst.bio}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Counselling CTA + FAQ */}
          <section className="bg-[#EFEBF9] py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-3xl rounded-[28px] border border-[#534C9F]/25 p-8 sm:p-10 text-white shadow-[0_22px_56px_rgba(49,45,99,0.22)]"
                style={{
                  background:
                    "linear-gradient(145deg, #171436 0%, #312D63 55%, #534C9F 100%)",
                }}
              >
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-sky-200">
                  Counselling
                </span>
                <h2 className="mt-4 text-[26px] sm:text-[34px] font-extrabold leading-tight text-white">
                  {IIT_COUNSELLING_CTA.heading}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#E7E4F6]/90">
                  {IIT_COUNSELLING_CTA.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={IIT_COUNSELLING_CTA.ctaHref}
                    className="cta-gradient inline-flex h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[14.5px] font-bold shadow-lg transition-all"
                  >
                    <CalendarCheck className="h-4 w-4 text-[#534C9F]" />
                    <span>{IIT_COUNSELLING_CTA.ctaLabel}</span>
                  </Link>
                </div>
              </motion.div>
              <FAQSection
                id="faq"
                items={IIT_FAQS}
              />
            </div>
          </section>

          {/* Instructor Profile Modal */}
          <AnimatePresence>
            {selectedInstructor && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedInstructor(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="iit-instructor-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/75 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[660px] overflow-hidden rounded-[24px] border border-[#534C9F]/30 bg-white shadow-2xl"
                >
                  <button
                    type="button"
                    aria-label="Close instructor modal"
                    onClick={() => setSelectedInstructor(null)}
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F7FB] text-[#312D63] hover:bg-[#E7E4F6] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-5 relative min-h-[280px] overflow-hidden bg-[#0A0F29] p-3">
                      <Image
                        src={selectedInstructor.image}
                        alt=""
                        fill
                        aria-hidden="true"
                        className="object-cover scale-110 opacity-30 blur-xl"
                      />
                      <div className="relative z-10 h-full min-h-[256px] w-full">
                        <Image
                          src={selectedInstructor.image}
                          alt={selectedInstructor.alt}
                          fill
                          className="object-contain object-center"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-7 p-6 sm:p-7">
                      <span className="inline-flex rounded-full bg-[#EFEBF9] px-3 py-1 text-[11.5px] font-semibold text-[#403A82]">
                        {selectedInstructor.roleTag}
                      </span>
                      <h3
                        id="iit-instructor-title"
                        className="mt-3 text-[22px] font-extrabold text-[#312D63]"
                      >
                        {selectedInstructor.name}
                      </h3>
                      <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#312D63]/85">
                        {selectedInstructor.bio}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </SiteLayout>
  );
}
