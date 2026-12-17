"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { AI_IT_SOLUTIONS_CONTENT } from "@/content/solutionsAndInnovationData";

const SERVICE_ICONS = [
  BrainCircuit,
  Database,
  Code2,
  Workflow,
  ShieldCheck,
];

export default function AiItSolutionsClient() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 170,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 170,
    damping: 22,
  });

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

  const activeService =
    AI_IT_SOLUTIONS_CONTENT.servicesSection.services[activeServiceIdx];
  const ActiveIcon = SERVICE_ICONS[activeServiceIdx % SERVICE_ICONS.length];

  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* 1. Cosmic Indigo Solutions Hero with Circuit Grid + 3D Visual Card */}
          <section
            className="relative overflow-hidden py-10 sm:py-14 lg:py-16 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 50%, #171436 100%)",
            }}
          >
            {/* Isometric Circuit Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(99, 102, 241, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.2) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                maskImage:
                  "radial-gradient(ellipse 75% 75% at 65% 45%, black 25%, transparent 100%)",
              }}
            />

            {/* Sweeping Kinetic Vertical Beam */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-20%", "120%"] }}
              transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-y-0 left-0 w-40 -skew-x-12 bg-gradient-to-r from-transparent via-sky-400/12 to-transparent blur-xl"
            />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Editorial Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-6 text-center lg:text-left"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                    <Cpu className="h-3.5 w-3.5 text-sky-300" />
                    <span>{AI_IT_SOLUTIONS_CONTENT.hero.badge}</span>
                  </span>

                  <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.09] tracking-[-0.025em] text-white">
                    {AI_IT_SOLUTIONS_CONTENT.hero.headlineStart}{" "}
                    <span
                      className="hero-gradient-text bg-clip-text text-transparent font-[family-name:var(--font-lora)] italic font-semibold"
                      style={{
                        backgroundImage:
                          "linear-gradient(110deg, #A78BFA 0%, #818CF8 35%, #38BDF8 70%, #E0E7FF 100%)",
                      }}
                    >
                      {AI_IT_SOLUTIONS_CONTENT.hero.headlineHighlight}
                    </span>{" "}
                    {AI_IT_SOLUTIONS_CONTENT.hero.headlineEnd}
                  </h1>

                  <p className="mt-4 mx-auto lg:mx-0 max-w-[560px] text-[16px] sm:text-[18px] leading-[1.65] text-[#E7E4F6]/88">
                    {AI_IT_SOLUTIONS_CONTENT.hero.subtitle}
                  </p>

                  {/* Quick Service Jump Pills */}
                  <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                    {AI_IT_SOLUTIONS_CONTENT.servicesSection.services.map(
                      (srv, idx) => (
                        <a
                          key={srv.srno}
                          href="#capabilities"
                          onClick={() => setActiveServiceIdx(idx)}
                          className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[12px] font-semibold text-[#E7E4F6] transition-all hover:border-sky-300/60 hover:bg-white/[0.14] hover:text-white"
                        >
                          {srv.srno} · {srv.title.split("&")[0].trim()}
                        </a>
                      )
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                    <Link
                      href="/contact"
                      className="inline-flex h-[48px] items-center gap-2 rounded-full px-7 text-[14.5px] font-bold text-white shadow-[0_12px_28px_rgba(83,76,159,0.5)] transition-all hover:brightness-110"
                      style={{
                        background:
                          "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                      }}
                    >
                      <span>Discuss a Solution</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openCounselling("AI & IT Solutions Inquiry")}
                      className="inline-flex h-[48px] items-center rounded-full border border-white/25 bg-white/[0.08] px-6 text-[14.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/[0.16] cursor-pointer"
                    >
                      Request Consultation
                    </button>
                  </div>
                </motion.div>

                {/* Right 3D Interactive Visual Stage */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="lg:col-span-6"
                  style={{ perspective: 1100 }}
                >
                  <motion.div
                    ref={stageRef}
                    onMouseMove={handleStageMove}
                    onMouseLeave={handleStageLeave}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative overflow-hidden rounded-[28px] border border-white/18 bg-white/[0.06] p-3 backdrop-blur-xl shadow-[0_26px_70px_rgba(3,6,22,0.75)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#0A0F29]">
                      <Image
                        src={AI_IT_SOLUTIONS_CONTENT.hero.image}
                        alt={AI_IT_SOLUTIONS_CONTENT.hero.imageAlt}
                        fill
                        priority
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(10,15,41,0.12) 40%, rgba(10,15,41,0.88) 100%)",
                        }}
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0F29]/80 px-3.5 py-1.5 text-[12px] font-semibold text-sky-200 backdrop-blur-md">
                          <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                          5 Core Practice Areas
                        </span>
                        <span className="rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-extrabold text-[#312D63]">
                          Enterprise Ready
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. Services & Capabilities — Hover/Click Interactive Workbench + All-5 Matrix */}
          <section
            id="capabilities"
            className="scroll-mt-20 bg-white py-10 sm:py-14"
          >
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center max-w-[780px] mx-auto">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {AI_IT_SOLUTIONS_CONTENT.servicesSection.badge}
                </span>
                <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {AI_IT_SOLUTIONS_CONTENT.servicesSection.headingStart}{" "}
                  <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                    {AI_IT_SOLUTIONS_CONTENT.servicesSection.headingHighlight}
                  </span>{" "}
                  {AI_IT_SOLUTIONS_CONTENT.servicesSection.headingEnd}
                </h2>
                <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#312D63]/78">
                  {AI_IT_SOLUTIONS_CONTENT.servicesSection.subtitle}
                </p>
              </div>

              {/* Interactive Workbench: Left 5-Tab Rail | Right Live Showcase */}
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Service Selector Rail (opens on hover or click) */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {AI_IT_SOLUTIONS_CONTENT.servicesSection.services.map(
                    (srv, idx) => {
                      const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                      const isActive = idx === activeServiceIdx;
                      return (
                        <motion.button
                          key={srv.srno}
                          type="button"
                          onMouseEnter={() => setActiveServiceIdx(idx)}
                          onClick={() => setActiveServiceIdx(idx)}
                          whileHover={{ x: 4 }}
                          className={`group flex items-center gap-4 rounded-[20px] border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                            isActive
                              ? "border-[#534C9F] bg-[#312D63] text-white shadow-[0_16px_38px_rgba(49,45,99,0.22)]"
                              : "border-[#534C9F]/18 bg-[#F8F7FB] text-[#312D63] hover:border-[#534C9F]/50 hover:bg-white"
                          }`}
                        >
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                              isActive
                                ? "bg-white/15 text-sky-300"
                                : "bg-[#E7E4F6] text-[#403A82]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className={`text-[11px] font-extrabold uppercase tracking-[0.16em] ${
                                isActive ? "text-sky-300" : "text-[#534C9F]"
                              }`}
                            >
                              {srv.srno}
                            </span>
                            <h3 className="text-[16px] sm:text-[17px] font-bold truncate">
                              {srv.title}
                            </h3>
                            <p
                              className={`mt-0.5 text-[12.5px] truncate ${
                                isActive
                                  ? "text-[#E7E4F6]/80"
                                  : "text-[#312D63]/65"
                              }`}
                            >
                              {srv.subtitle}
                            </p>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              isActive
                                ? "text-sky-300 translate-x-1"
                                : "text-[#312D63]/35"
                            }`}
                          />
                        </motion.button>
                      );
                    }
                  )}
                </div>

                {/* Right Live Service Dossier */}
                <div className="lg:col-span-7 flex">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.srno}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex w-full flex-col overflow-hidden rounded-[28px] border border-[#534C9F]/20 bg-[#F8F7FB] shadow-[0_18px_46px_rgba(49,45,99,0.1)]"
                    >
                      <div className="relative h-[240px] sm:h-[270px] w-full overflow-hidden bg-[#0A0F29]">
                        <Image
                          src={activeService.image}
                          alt={activeService.title}
                          fill
                          className="object-cover"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(10,15,41,0.1) 35%, rgba(10,15,41,0.85) 100%)",
                          }}
                        />
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[14px] font-extrabold text-[#312D63] shadow">
                            {activeService.srno}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                          <div>
                            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-white">
                              {activeService.title}
                            </h3>
                            <p className="text-[13.5px] text-sky-200">
                              {activeService.subtitle}
                            </p>
                          </div>
                          <span className="hidden sm:flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-sky-300 backdrop-blur-md">
                            <ActiveIcon className="h-5 w-5" />
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 bg-white">
                        <div>
                          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#534C9F]">
                            Key Capabilities
                          </p>
                          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeService.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 rounded-[14px] border border-[#E7E4F6] bg-[#F8F7FB] px-3.5 py-3 text-[14px] font-semibold text-[#312D63]"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#534C9F]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E4F6] pt-5">
                          <div className="flex flex-wrap gap-2">
                            {activeService.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#534C9F]/20 bg-[#EFEBF9] px-3 py-1 text-[11.5px] font-bold text-[#403A82]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#534C9F] hover:text-[#312D63]"
                          >
                            <span>Enquire Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Corporate Team Upskilling Showcase */}
          <section
            className="py-10 sm:py-14"
            style={{
              background:
                "linear-gradient(180deg, #EFEBF9 0%, #F8F7FB 100%)",
            }}
          >
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="overflow-hidden rounded-[30px] border border-[#534C9F]/25 bg-white shadow-[0_22px_54px_rgba(49,45,99,0.1)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 p-7 sm:p-11">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                      {AI_IT_SOLUTIONS_CONTENT.upskillSection.badge}
                    </span>

                    <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                      {AI_IT_SOLUTIONS_CONTENT.upskillSection.headingStart}{" "}
                      <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                        {
                          AI_IT_SOLUTIONS_CONTENT.upskillSection
                            .headingHighlight
                        }
                      </span>{" "}
                      {AI_IT_SOLUTIONS_CONTENT.upskillSection.headingEnd}
                    </h2>

                    <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#312D63]/80">
                      {AI_IT_SOLUTIONS_CONTENT.upskillSection.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3.5">
                      <Link
                        href="/courses"
                        className="inline-flex h-[48px] items-center gap-2 rounded-full px-7 text-[14.5px] font-bold text-white shadow-md transition-all hover:brightness-110"
                        style={{
                          background:
                            "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                        }}
                      >
                        <span>Explore All Courses</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex h-[48px] items-center rounded-full border border-[#534C9F]/25 bg-[#F8F7FB] px-6 text-[14.5px] font-bold text-[#312D63] transition-colors hover:bg-[#EFEBF9]"
                      >
                        Corporate Training Inquiry
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-4 sm:p-6">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#0A0F29] shadow-lg">
                      <Image
                        src={AI_IT_SOLUTIONS_CONTENT.upskillSection.image}
                        alt={AI_IT_SOLUTIONS_CONTENT.upskillSection.imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(10,15,41,0) 55%, rgba(10,15,41,0.82) 100%)",
                        }}
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-white/95 px-3.5 py-1 text-[12px] font-extrabold text-[#312D63]">
                          5 Specialized Categories
                        </span>
                        <span className="rounded-full bg-[#534C9F] px-3.5 py-1 text-[12px] font-bold text-white">
                          30+ Industry Courses
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
