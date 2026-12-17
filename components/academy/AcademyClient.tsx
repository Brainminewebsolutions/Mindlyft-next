"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  Lightbulb,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Wrench,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import {
  ACADEMY_CHALLENGE,
  ACADEMY_CTA,
  ACADEMY_DIFFERENCE,
  ACADEMY_FAQS,
  ACADEMY_FIELD_STORIES,
  ACADEMY_HERO,
  ACADEMY_JOURNEY,
  ACADEMY_PILLARS_SECTION,
} from "@/content/academyData";

const PILLAR_ICONS = {
  iit: GraduationCap,
  courses: BookOpen,
  workshops: Wrench,
  webinars: Video,
} as const;

const CHALLENGE_ICONS = [Briefcase, Users, TrendingUp];
const DIFF_ICONS = [Lightbulb, Layers, Award, Users, TrendingUp];
const JOURNEY_ICONS = [Compass, BookOpen, Code2, Award, Rocket];

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? Number.parseInt(match[2], 10) : null;
  const suffix = match ? match[3] : "";
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || target === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(target * eased);
      setDisplay(`${prefix}${n}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefix, suffix, target, value]);

  return <span ref={ref}>{display}</span>;
}

export default function AcademyClient() {
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [pillarPaused, setPillarPaused] = useState(false);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Interactive 3D tilt for bottom CTA orbital robot card
  const ctaCardRef = useRef<HTMLDivElement | null>(null);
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
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 22,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, 80]), {
    stiffness: 140,
    damping: 22,
  });
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.18), transparent 65%)`;

  useEffect(() => {
    if (pillarPaused) return;
    const timer = setInterval(() => {
      setActivePillarIdx(
        (prev) => (prev + 1) % ACADEMY_PILLARS_SECTION.pillars.length
      );
    }, 5200);
    return () => clearInterval(timer);
  }, [pillarPaused]);

  const handleCtaMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ctaCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCtaLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeStory = ACADEMY_FIELD_STORIES.stories[activeStoryIdx];
  const activeStep = ACADEMY_JOURNEY.steps[activeJourneyIdx];
  const ActiveStepIcon =
    JOURNEY_ICONS[activeJourneyIdx % JOURNEY_ICONS.length];

  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* 1. Centered Architectural Cosmic Hero + Telemetry Ribbon */}
          <section
            className="relative overflow-hidden pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 50%, #171436 100%)",
            }}
          >
            {/* Atmospheric Campus Texture + Architectural Perspective Grid & Sweeping Light Beams */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-screen">
              <Image
                src={ACADEMY_HERO.bgImage}
                alt=""
                fill
                priority
                className="object-cover object-center"
              />
            </div>

            {/* Perspective Blueprint Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.22]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(167, 139, 250, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.18) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage:
                  "radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 100%)",
              }}
            />

            {/* Sweeping Diagonal Aurora Light Beams */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-18%", "18%", "-18%"], opacity: [0.22, 0.45, 0.22] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-32 left-[12%] h-[520px] w-[260px] rotate-[24deg] blur-[70px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(167,139,250,0.45) 0%, rgba(56,189,248,0.28) 60%, transparent 100%)",
              }}
            />
            <motion.div
              aria-hidden="true"
              animate={{ x: ["16%", "-16%", "16%"], opacity: [0.18, 0.38, 0.18] }}
              transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-24 right-[14%] h-[500px] w-[220px] -rotate-[22deg] blur-[72px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(56,189,248,0.38) 0%, rgba(83,76,159,0.35) 65%, transparent 100%)",
              }}
            />

            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.09, 1], opacity: [0.42, 0.7, 0.42] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 -top-36 -translate-x-1/2 h-[420px] w-[760px] rounded-full blur-[130px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(83, 76, 159, 0.5) 0%, rgba(56, 189, 248, 0.22) 55%, transparent 100%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="mx-auto max-w-[920px] text-center">
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md"
                >
                  <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                  <span>{ACADEMY_HERO.eyebrow}</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06 }}
                  className="mt-6 text-[36px] sm:text-[54px] lg:text-[64px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#F8F7FB]"
                >
                  <span>{ACADEMY_HERO.headlineTop}</span>{" "}
                  <span
                    className="hero-gradient-text mt-1 block bg-clip-text text-transparent font-[family-name:var(--font-lora)] italic font-semibold"
                    style={{
                      backgroundImage:
                        "linear-gradient(110deg, #A78BFA 0%, #818CF8 28%, #38BDF8 56%, #E0E7FF 80%, #9E86F7 100%)",
                    }}
                  >
                    {ACADEMY_HERO.headlineGradient}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="mt-6 mx-auto max-w-[680px] text-[16px] sm:text-[18.5px] leading-[1.68] text-[#E7E4F6]/88"
                >
                  {ACADEMY_HERO.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22 }}
                  className="mt-9 flex flex-wrap items-center justify-center gap-4"
                >
                  <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href={ACADEMY_HERO.primaryCta.href}
                      className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold text-white shadow-[0_14px_34px_rgba(83,76,159,0.5)] transition-all hover:brightness-110"
                      style={{
                        background:
                          "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                      }}
                    >
                      <span>{ACADEMY_HERO.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href={ACADEMY_HERO.secondaryCta.href}
                      className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-7 text-[15px] font-semibold text-[#F8F7FB] backdrop-blur-md transition-colors hover:border-sky-300/60 hover:bg-white/[0.15]"
                    >
                      <Calendar className="h-4 w-4 text-sky-300" />
                      <span>{ACADEMY_HERO.secondaryCta.label}</span>
                    </Link>
                  </motion.div>

                  <button
                    type="button"
                    onClick={() => openCounselling("MindLyft AI Academy")}
                    className="inline-flex h-[50px] items-center gap-1.5 rounded-full border border-sky-300/25 bg-sky-400/10 px-5 text-[14px] font-semibold text-sky-200 hover:bg-sky-400/20 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Quick Callback</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </div>

              {/* Bottom Horizontal Glass Telemetry Ribbon (replaces 2x2 side box) */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="mt-10 rounded-[24px] border border-white/15 bg-white/[0.05] p-3 sm:p-4 backdrop-blur-xl shadow-[0_24px_60px_rgba(3,6,22,0.65)]"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                  {ACADEMY_HERO.stats.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      whileHover={{ y: -3 }}
                      className="group flex flex-col items-center justify-center px-4 py-4 sm:py-5 text-center transition-colors hover:bg-white/[0.04] rounded-[16px]"
                    >
                      <span className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-sky-300/80">
                        0{idx + 1}
                      </span>
                      <div
                        className="text-[28px] sm:text-[34px] font-extrabold leading-none bg-clip-text text-transparent"
                        style={{
                          backgroundImage:
                            "linear-gradient(110deg, #FFFFFF 0%, #C4B5FD 45%, #38BDF8 100%)",
                        }}
                      >
                        <AnimatedStatValue value={stat.value} />
                      </div>
                      <p className="mt-2 text-[13px] font-medium text-[#E7E4F6]/80">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. The Challenge — Asymmetric Kinetic Metric Bento + Interactive Solution Switcher */}
          <section className="relative bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left: 2x2 Staggered Kinetic Metric Mosaic */}
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ACADEMY_CHALLENGE.metrics.map((metric, idx) => {
                      const isDark = idx === 0 || idx === 3;
                      return (
                        <motion.div
                          key={metric.value}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.45, delay: idx * 0.08 }}
                          whileHover={{ y: -6, scale: 1.02 }}
                          className={`relative overflow-hidden rounded-[24px] p-6 sm:p-7 transition-shadow ${
                            idx % 2 === 1 ? "sm:translate-y-5" : ""
                          } ${
                            isDark
                              ? "text-white shadow-[0_20px_48px_rgba(49,45,99,0.24)]"
                              : "border border-[#534C9F]/20 bg-[#F8F7FB] text-[#312D63] shadow-[0_12px_30px_rgba(49,45,99,0.06)]"
                          }`}
                          style={
                            isDark
                              ? {
                                  background:
                                    "linear-gradient(145deg, #171436 0%, #312D63 60%, #534C9F 100%)",
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                                isDark ? "text-sky-300" : "text-[#534C9F]"
                              }`}
                            >
                              Signal 0{idx + 1}
                            </span>
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isDark ? "bg-sky-400" : "bg-[#534C9F]"
                              }`}
                            />
                          </div>
                          <div
                            className={`mt-4 text-[40px] sm:text-[44px] font-extrabold leading-none ${
                              isDark ? "text-white" : "text-[#312D63]"
                            }`}
                          >
                            <AnimatedStatValue value={metric.value} />
                          </div>
                          <p
                            className={`mt-3 text-[13.5px] leading-[1.6] ${
                              isDark ? "text-[#E7E4F6]/88" : "text-[#312D63]/78"
                            }`}
                          >
                            {metric.description}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Editorial Narrative + Interactive Solution Console */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                      {ACADEMY_CHALLENGE.eyebrow}
                    </span>

                    <h2 className="mt-4 text-[30px] sm:text-[44px] font-extrabold leading-[1.12] tracking-tight text-[#312D63]">
                      {ACADEMY_CHALLENGE.headingTop}{" "}
                      <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                        {ACADEMY_CHALLENGE.headingHighlight}
                      </span>
                    </h2>

                    <div className="mt-5 space-y-3.5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#312D63]/80">
                      {ACADEMY_CHALLENGE.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 rounded-[16px] border border-[#534C9F]/25 bg-[#F8F7FB] px-4 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#534C9F] text-white">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <p className="text-[15px] font-bold text-[#312D63]">
                        {ACADEMY_CHALLENGE.statement}
                      </p>
                    </div>
                  </motion.div>

                  {/* Interactive Tabbed Cards (all 3 titles selectable + visible) */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {ACADEMY_CHALLENGE.cards.map((card, idx) => {
                      const Icon = CHALLENGE_ICONS[idx % CHALLENGE_ICONS.length];
                      const isActive = activeChallengeIdx === idx;
                      return (
                        <motion.button
                          key={card.title}
                          type="button"
                          onMouseEnter={() => setActiveChallengeIdx(idx)}
                          onClick={() => setActiveChallengeIdx(idx)}
                          whileHover={{ y: -4 }}
                          className={`group text-left rounded-[20px] border p-5 transition-all cursor-pointer ${
                            isActive
                              ? "border-[#534C9F] bg-[#312D63] text-white shadow-[0_18px_40px_rgba(49,45,99,0.22)]"
                              : "border-[#534C9F]/15 bg-[#F8F7FB] text-[#312D63] hover:border-[#534C9F]/45 hover:bg-white"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                              isActive
                                ? "bg-white/15 text-sky-300"
                                : "bg-[#E7E4F6] text-[#403A82]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="mt-4 text-[16px] font-bold">
                            {card.title}
                          </h3>
                          <p
                            className={`mt-1.5 text-[13px] leading-[1.58] ${
                              isActive ? "text-[#E7E4F6]/90" : "text-[#312D63]/75"
                            }`}
                          >
                            {card.description}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. What We Offer — Expanding Architectural Accordion Deck */}
          <section
            className="py-10 sm:py-14"
            style={{
              background:
                "linear-gradient(180deg, #EFEBF9 0%, #F8F7FB 65%, #FFFFFF 100%)",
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
                <div className="max-w-[760px]">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {ACADEMY_PILLARS_SECTION.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {ACADEMY_PILLARS_SECTION.headingTop}{" "}
                    <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                      {ACADEMY_PILLARS_SECTION.headingHighlight}
                    </span>
                  </h2>
                </div>
                <p className="max-w-[440px] text-[15px] sm:text-[16px] leading-[1.65] text-[#312D63]/78">
                  {ACADEMY_PILLARS_SECTION.subtitle}
                </p>
              </motion.div>

              {/* Desktop Expanding Horizontal Accordion Deck */}
              <div
                className="mt-12 hidden lg:flex h-[430px] gap-4"
                onMouseEnter={() => setPillarPaused(true)}
                onMouseLeave={() => setPillarPaused(false)}
              >
                {ACADEMY_PILLARS_SECTION.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[pillar.id];
                  const isActive = idx === activePillarIdx;
                  return (
                    <motion.div
                      key={pillar.id}
                      layout
                      onMouseEnter={() => {
                        setActivePillarIdx(idx);
                        setPillarPaused(true);
                      }}
                      onClick={() => {
                        setActivePillarIdx(idx);
                        setPillarPaused(true);
                      }}
                      transition={{
                        layout: { type: "spring", stiffness: 220, damping: 26 },
                      }}
                      className={`relative overflow-hidden rounded-[28px] cursor-pointer transition-colors ${
                        isActive
                          ? "flex-[2.6] text-white shadow-[0_24px_60px_rgba(49,45,99,0.28)]"
                          : "flex-[0.85] border border-[#534C9F]/20 bg-white text-[#312D63] hover:border-[#534C9F]/55 hover:bg-[#EFEBF9]/50"
                      }`}
                      style={
                        isActive
                          ? {
                              background:
                                "linear-gradient(145deg, #0A0F29 0%, #24204E 55%, #534C9F 100%)",
                            }
                          : undefined
                      }
                    >
                      {isActive ? (
                        <div className="relative z-10 flex h-full flex-col justify-between p-9">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl"
                          />
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.18em] text-sky-200">
                                Pillar {pillar.num}
                              </span>
                              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sky-300">
                                <Icon className="h-6 w-6" />
                              </span>
                            </div>

                            <h3 className="mt-6 text-[32px] font-extrabold leading-tight text-white">
                              {pillar.name}
                            </h3>
                            <p className="mt-1 text-[15px] font-medium text-sky-200/90">
                              {pillar.tagline}
                            </p>

                            <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.68] text-white/90">
                              {pillar.description}
                            </p>
                            <p className="mt-3 max-w-[500px] text-[14px] leading-[1.6] text-[#E7E4F6]/75">
                              {pillar.description2}
                            </p>
                          </div>

                          <div className="pt-4">
                            <Link
                              href={pillar.href}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#312D63] shadow-lg transition-transform hover:translate-x-1 hover:bg-[#E7E4F6]"
                            >
                              <span>{pillar.ctaLabel}</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-between p-6 text-center">
                          <span className="text-[13px] font-extrabold tracking-[0.16em] text-[#534C9F]">
                            {pillar.num}
                          </span>
                          <div className="flex flex-col items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFEBF9] text-[#403A82]">
                              <Icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-[18px] font-bold text-[#312D63]">
                              {pillar.name}
                            </h3>
                            <p className="text-[12.5px] text-[#312D63]/65 line-clamp-2">
                              {pillar.tagline}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#534C9F]">
                            <span>Inspect</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile / Tablet Pillar Cards */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 lg:hidden">
                {ACADEMY_PILLARS_SECTION.pillars.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.id];
                  return (
                    <div
                      key={pillar.id}
                      className="rounded-[24px] border border-[#534C9F]/20 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#EFEBF9] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#534C9F]">
                          Pillar {pillar.num}
                        </span>
                        <Icon className="h-5 w-5 text-[#534C9F]" />
                      </div>
                      <h3 className="mt-4 text-[22px] font-extrabold text-[#312D63]">
                        {pillar.name}
                      </h3>
                      <p className="text-[13.5px] font-medium text-[#534C9F]">
                        {pillar.tagline}
                      </p>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#312D63]/80">
                        {pillar.description}
                      </p>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#312D63]/65">
                        {pillar.description2}
                      </p>
                      <Link
                        href={pillar.href}
                        className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[#534C9F]"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. Why MindLyft AI Academy Is Different — Sticky Editorial + Numbered Stack */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Sticky Left Editorial Anchor */}
                <div className="lg:col-span-5 lg:sticky lg:top-28">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {ACADEMY_DIFFERENCE.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-[1.14] tracking-tight text-[#312D63]">
                    {ACADEMY_DIFFERENCE.headingTop}{" "}
                    <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                      {ACADEMY_DIFFERENCE.headingHighlight}
                    </span>
                  </h2>
                  <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#312D63]/78">
                    {ACADEMY_DIFFERENCE.subtitle}
                  </p>

                  <div
                    className="mt-8 rounded-[24px] p-6 text-white shadow-[0_20px_48px_rgba(49,45,99,0.22)]"
                    style={{
                      background:
                        "linear-gradient(145deg, #171436 0%, #312D63 65%, #534C9F 100%)",
                    }}
                  >
                    <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-sky-300">
                      5 Core Pillars
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#E7E4F6]/90">
                      Every cohort integrates curriculum, hybrid mentorship, IIT
                      academic standards, and dedicated placement preparation.
                    </p>
                    <Link
                      href="/courses"
                      className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-sky-300 hover:text-white transition-colors"
                    >
                      <span>View Program Catalog</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Vertical Numbered Stack */}
                <div className="lg:col-span-7 space-y-4">
                  {ACADEMY_DIFFERENCE.items.map((item, idx) => {
                    const Icon = DIFF_ICONS[idx % DIFF_ICONS.length];
                    return (
                      <motion.article
                        key={item.title}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: idx * 0.06 }}
                        whileHover={{ x: 6 }}
                        className="group flex flex-col sm:flex-row sm:items-center gap-5 rounded-[24px] border border-[#534C9F]/18 bg-[#F8F7FB] p-6 sm:p-7 transition-all hover:border-[#534C9F] hover:bg-white hover:shadow-[0_18px_42px_rgba(83,76,159,0.14)]"
                      >
                        <div className="flex items-center gap-4 shrink-0">
                          <span className="text-[28px] font-black text-[#534C9F]/30 group-hover:text-[#534C9F] transition-colors">
                            0{idx + 1}
                          </span>
                          <div
                            className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                            style={{
                              background:
                                "linear-gradient(135deg, #534C9F 0%, #312D63 100%)",
                            }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-[18.5px] font-bold text-[#312D63]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-[14.5px] leading-[1.62] text-[#312D63]/78">
                            {item.description}
                          </p>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Proven In The Field — Editorial Spotlight + Interactive Case Rail */}
          <section
            className="py-10 sm:py-14 text-white"
            style={{
              background:
                "linear-gradient(160deg, #070B1E 0%, #171436 55%, #24204E 100%)",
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
                <div className="max-w-[740px]">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                    {ACADEMY_FIELD_STORIES.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight text-white">
                    {ACADEMY_FIELD_STORIES.headingTop}{" "}
                    <span className="font-[family-name:var(--font-lora)] italic font-semibold text-sky-300">
                      {ACADEMY_FIELD_STORIES.headingHighlight}
                    </span>
                  </h2>
                </div>
                <p className="max-w-[460px] text-[15px] sm:text-[16px] leading-[1.65] text-[#E7E4F6]/80">
                  {ACADEMY_FIELD_STORIES.subtitle}
                </p>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Featured Case Spotlight */}
                <div className="lg:col-span-6 flex">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStory.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28 }}
                      className="relative flex w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/20 bg-white/[0.07] p-8 sm:p-10 backdrop-blur-xl shadow-2xl"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl"
                      />
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-sky-400/15 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.15em] text-sky-300">
                            {activeStory.category}
                          </span>
                          <span className="text-[12px] font-semibold text-[#E7E4F6]/60">
                            Case 0{activeStoryIdx + 1} / 04
                          </span>
                        </div>

                        <h3 className="mt-6 text-[26px] sm:text-[32px] font-extrabold leading-tight text-white">
                          {activeStory.title}
                        </h3>
                        <p className="mt-4 text-[16px] leading-[1.7] text-[#E7E4F6]/90">
                          {activeStory.description}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-white/15 pt-5 flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/15 px-4 py-1.5 text-[13.5px] font-semibold text-emerald-200">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          {activeStory.outcome}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Interactive Story Selector List */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  {ACADEMY_FIELD_STORIES.stories.map((story, idx) => {
                    const isSelected = idx === activeStoryIdx;
                    return (
                      <motion.button
                        key={story.title}
                        type="button"
                        onMouseEnter={() => setActiveStoryIdx(idx)}
                        onClick={() => setActiveStoryIdx(idx)}
                        whileHover={{ x: 4 }}
                        className={`text-left rounded-[20px] border p-5 transition-all cursor-pointer ${
                          isSelected
                            ? "border-sky-300/60 bg-white/[0.14] shadow-lg"
                            : "border-white/12 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                            {story.category}
                          </span>
                          <span className="text-[11.5px] font-semibold text-emerald-300">
                            {story.outcome}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-[17px] font-bold text-white">
                          {story.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.55] text-[#E7E4F6]/75 line-clamp-2">
                          {story.description}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 6. The Learning Journey — Interactive Stepper Console */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {ACADEMY_JOURNEY.eyebrow}
                </span>
                <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {ACADEMY_JOURNEY.headingTop}{" "}
                  <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                    {ACADEMY_JOURNEY.headingHighlight}
                  </span>
                </h2>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Step List */}
                <div className="lg:col-span-7 space-y-3">
                  {ACADEMY_JOURNEY.steps.map((st, idx) => {
                    const Icon = JOURNEY_ICONS[idx % JOURNEY_ICONS.length];
                    const isActive = idx === activeJourneyIdx;
                    return (
                      <motion.button
                        key={st.step}
                        type="button"
                        onMouseEnter={() => setActiveJourneyIdx(idx)}
                        onClick={() => setActiveJourneyIdx(idx)}
                        whileHover={{ x: 4 }}
                        className={`flex w-full items-center gap-4 rounded-[20px] border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                          isActive
                            ? "border-[#534C9F] bg-[#EFEBF9]/80 shadow-[0_14px_34px_rgba(83,76,159,0.14)]"
                            : "border-[#E7E4F6] bg-[#F8F7FB] hover:border-[#534C9F]/45 hover:bg-white"
                        }`}
                      >
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow"
                          style={{ backgroundColor: st.accent }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-[11px] font-extrabold uppercase tracking-[0.15em]"
                              style={{ color: st.accent }}
                            >
                              Step 0{st.step}
                            </span>
                          </div>
                          <h4 className="text-[17px] font-bold text-[#312D63]">
                            {st.title}
                          </h4>
                          <p className="text-[13.5px] text-[#312D63]/75">
                            {st.description}
                          </p>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isActive
                              ? "text-[#534C9F] translate-x-1"
                              : "text-[#312D63]/35"
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </div>

                {/* Right Active Step Interactive Stage */}
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.step}
                      initial={{ opacity: 0, scale: 0.97, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-[28px] border border-[#534C9F]/25 p-8 sm:p-10 text-white shadow-[0_24px_60px_rgba(49,45,99,0.24)]"
                      style={{
                        background:
                          "linear-gradient(145deg, #171436 0%, #312D63 60%, #534C9F 100%)",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                          Stage 0{activeStep.step} of 05
                        </span>
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
                          style={{ backgroundColor: activeStep.accent }}
                        >
                          <ActiveStepIcon className="h-6 w-6" />
                        </div>
                      </div>

                      <h3 className="mt-6 text-[26px] sm:text-[30px] font-extrabold text-white">
                        {activeStep.title}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.68] text-[#E7E4F6]/90">
                        {activeStep.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="mt-8">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-sky-300 to-violet-300"
                            initial={false}
                            animate={{
                              width: `${((activeJourneyIdx + 1) / ACADEMY_JOURNEY.steps.length) * 100}%`,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 220,
                              damping: 26,
                            }}
                          />
                        </div>
                        <div className="mt-3 flex justify-between text-[12px] font-semibold text-[#E7E4F6]/70">
                          <span>Start</span>
                          <span>Career Launch</span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Start Your Journey (3D Tilt Stage) + Split FAQ */}
          <section className="bg-[#EFEBF9] py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px] space-y-12">
              {/* Interactive CTA Card */}
              <div style={{ perspective: 1200 }}>
                <motion.div
                  ref={ctaCardRef}
                  onMouseMove={handleCtaMove}
                  onMouseLeave={handleCtaLeave}
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative overflow-hidden rounded-[32px] border border-[#534C9F]/30 px-7 py-12 sm:px-14 sm:py-16 text-white shadow-[0_28px_70px_rgba(49,45,99,0.28)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #050816 0%, #171436 52%, #403A82 100%)",
                    }}
                  />
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glareBg }}
                    className="pointer-events-none absolute inset-0"
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="lg:col-span-5 flex justify-center"
                    >
                      <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full border border-sky-300/25 bg-white/[0.05] backdrop-blur-md">
                        <Image
                          src={ACADEMY_CTA.image}
                          alt={ACADEMY_CTA.imageAlt}
                          width={300}
                          height={300}
                          className="h-auto w-52 sm:w-64 object-contain drop-shadow-[0_22px_38px_rgba(3,6,22,0.6)]"
                        />
                      </div>
                    </motion.div>

                    <div className="lg:col-span-7 text-center lg:text-left">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                        {ACADEMY_CTA.eyebrow}
                      </span>

                      <h2 className="mt-5 text-[32px] sm:text-[46px] font-extrabold leading-[1.12] tracking-tight text-white">
                        {ACADEMY_CTA.headingStart}{" "}
                        <span className="font-[family-name:var(--font-lora)] italic font-semibold text-sky-300">
                          {ACADEMY_CTA.headingHighlight}
                        </span>{" "}
                        {ACADEMY_CTA.headingEnd}
                      </h2>

                      <p className="mt-4 mx-auto lg:mx-0 max-w-[560px] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#E7E4F6]/88">
                        {ACADEMY_CTA.description}
                      </p>

                      <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                        <Link
                          href={ACADEMY_CTA.ctaHref}
                          className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-bold text-[#312D63] shadow-lg transition-all hover:bg-[#E7E4F6] hover:-translate-y-0.5"
                        >
                          <span>{ACADEMY_CTA.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href="/contact"
                          className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                        >
                          <span>Talk to a Counsellor</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* 2-Column Split FAQ */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
                <div className="lg:col-span-5">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    Frequently Asked Questions
                  </span>
                  <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    Everything you need to know{" "}
                    <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                      before enrolling.
                    </span>
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#312D63]/75">
                    Still unsure which track matches your experience? Book a
                    quick callback with our academic advisors.
                  </p>
                  <button
                    type="button"
                    onClick={() => openCounselling("Academy Enrollment FAQ")}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#312D63] px-6 py-3 text-[14px] font-bold text-white shadow-md transition-colors hover:bg-[#403A82] cursor-pointer"
                  >
                    <span>Book Free Counselling</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  {ACADEMY_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.question}
                        className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-200 ${
                          isOpen
                            ? "border-[#534C9F] shadow-[0_14px_34px_rgba(83,76,159,0.14)]"
                            : "border-[#E7E4F6] hover:border-[#534C9F]/45"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                        >
                          <h3 className="text-[16px] sm:text-[17.5px] font-bold text-[#312D63]">
                            {faq.question}
                          </h3>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#534C9F] transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24 }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-[#F1EEF9] px-6 py-4 text-[14.5px] leading-[1.68] text-[#312D63]/80">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
