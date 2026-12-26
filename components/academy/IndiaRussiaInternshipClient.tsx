"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Globe2,
  Lightbulb,
  Mail,
  Phone,
  Target,
  TrendingUp,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionModal, { type ModalKind } from "@/components/ActionModal";
import {
  INTERNSHIP_CHIPS,
  INTERNSHIP_PARTNERS,
  INTERNSHIP_STRUCTURE_ROWS,
} from "@/content/indiaRussiaInternshipData";

const WHY_PILLARS = [
  { icon: Briefcase, label: "Bridging academia and industry" },
  { icon: Target, label: "Direct industry-oriented learning" },
  { icon: Globe2, label: "International work environments" },
  { icon: Lightbulb, label: "Solving real-world industry challenges" },
  { icon: TrendingUp, label: "Developing industry-ready skills", featured: true },
];

const BENEFIT_ITEMS = [
  { icon: CheckCircle2, label: INTERNSHIP_CHIPS[0] },
  { icon: Globe2, label: INTERNSHIP_CHIPS[1] },
  { icon: Wrench, label: INTERNSHIP_CHIPS[2] },
  { icon: ClipboardCheck, label: INTERNSHIP_CHIPS[3] },
  { icon: TrendingUp, label: INTERNSHIP_CHIPS[4], featured: true },
];

const PROCESS_STEPS = [
  { num: "01", label: "Company-designed internship" },
  { num: "02", label: "Industry-driven assignments" },
  { num: "03", label: "Direct industry engagement" },
  { num: "04", label: "International collaboration" },
];

const PHILOSOPHY_CIRCLES = [
  { title: "Learn.", sub: "Live training", solid: false },
  { title: "Apply.", sub: "Internship", solid: false },
  { title: "Solve.", sub: "Real challenges", solid: true },
];

export default function IndiaRussiaInternshipClient() {
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(
    undefined
  );

  const openEnquiry = () => {
    setModalContext("India × Russia International Internship Programme");
    setModalKind("counselling");
  };

  const openBrochure = () => {
    setModalContext("India × Russia International Internship Programme");
    setModalKind("syllabus");
  };

  const openSignIn = () => {
    setModalContext(undefined);
    setModalKind("signin");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FB] text-[#312D63] overflow-x-clip">
      <Navbar onOpenSignIn={openSignIn} />

      <main>
        {/* 1. Hero */}
        <section
          className="relative overflow-hidden py-16 sm:py-24 text-white"
          style={{
            background:
              "linear-gradient(155deg, #0D0B26 0%, #1B174A 52%, #29236B 100%)",
          }}
        >
          {/* Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#534C9F]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#D9D5FF] backdrop-blur-sm">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
                  <span>INDIA × RUSSIA · INTERNATIONAL INTERNSHIP PROGRAMME</span>
                </div>

                <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                  Bridging Borders.{" "}
                  <span className="text-[#B9B2F3]">Building Global Careers.</span>
                </h1>
                <p className="mt-4 max-w-[600px] text-[16px] sm:text-[18px] leading-[1.65] text-white/85">
                  Work with Russian industry partners, in collaboration with Kalam
                  Centre.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={openEnquiry}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#161333] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E7E4F6] hover:shadow-xl cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={openBrochure}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Brochure</span>
                  </button>
                </div>
              </motion.div>

              {/* Right Kalam Centre MoU Card (matching PDF & screenshot) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="group relative overflow-hidden rounded-[22px] border-t-4 border-t-[#534C9F] bg-white p-7 sm:p-8 text-[#312D63] shadow-[0_24px_60px_rgba(8,6,26,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_rgba(8,6,26,0.5)]">
                  <div className="relative h-16 w-48">
                    <Image
                      src="/images/kalam-centre-logo.png"
                      alt="Kalam Centre"
                      fill
                      sizes="192px"
                      className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#312D63]/85">
                    MindLyft AI collaborates with{" "}
                    <strong className="font-extrabold text-[#312D63]">
                      Kalam Centre
                    </strong>
                    , which holds the MoU with these partners in{" "}
                    <strong className="font-extrabold tracking-wide text-[#312D63]">
                      RUSSIA.
                    </strong>
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-[#EAE7F8] pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#534C9F]">
                    <span className="h-2 w-2 rounded-full bg-[#534C9F]" />
                    <span>Live Online · 2 Months · 60 Hours</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Why International Internships */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="text-center"
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                WHY INTERNATIONAL INTERNSHIPS?
              </p>
              <h2 className="mt-3 text-[28px] sm:text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]">
                What You Learn in the Classroom Is Just the Beginning.
              </h2>
              <p className="mx-auto mt-4 max-w-[700px] text-[15.5px] sm:text-[17px] leading-[1.7] text-[#312D63]/80">
                Academic knowledge alone isn&apos;t enough for today&apos;s
                industries. Students need practical experience, real-world
                problem-solving skills and global industry exposure.
              </p>
            </motion.div>

            {/* Academia -> Bridging the Gap -> Industry */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#D6D2F0] bg-[#F8F7FB] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/45 hover:shadow-md">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                  ACADEMIA
                </p>
                <p className="mt-2 text-xl font-bold text-[#312D63]">Theory</p>
              </div>

              <div className="rounded-2xl border border-[#534C9F] bg-gradient-to-r from-[#534C9F] to-[#312D63] p-6 text-center text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#D9D5FF]">
                  BRIDGING THE GAP
                </p>
                <p className="mt-2 text-xl font-bold text-white">
                  MindLyft AI × Kalam Centre
                </p>
              </div>

              <div className="rounded-2xl border border-[#161333] bg-[#161333] p-6 text-center text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#B9B2F3]">
                  INDUSTRY
                </p>
                <p className="mt-2 text-xl font-bold text-white">
                  Real-World Impact
                </p>
              </div>
            </div>

            {/* 5 Pillars from PDF Page 2 */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WHY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`group rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                      item.featured
                        ? "border-[#24204E] bg-[#24204E] text-white"
                        : "border-[#E7E4F6] bg-white text-[#312D63] hover:border-[#534C9F]/45"
                    }`}
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110 ${
                        item.featured
                          ? "border-white/25 bg-white/15 text-white"
                          : "border-[#D6D2F0] bg-[#F8F7FB] text-[#534C9F]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p
                      className={`mt-4 text-[14px] font-semibold leading-snug ${
                        item.featured ? "text-white" : "text-[#312D63]"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Core Philosophy Banner (Learn. Apply. Solve.) */}
            <div
              className="mt-8 grid grid-cols-1 items-center gap-6 rounded-[24px] p-6 sm:p-8 text-white lg:grid-cols-12"
              style={{
                background:
                  "linear-gradient(135deg, #24204E 0%, #312D63 55%, #534C9F 100%)",
              }}
            >
              <div className="lg:col-span-5 text-left">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B9B2F3]">
                  CORE PHILOSOPHY
                </p>
                <p className="mt-2 text-[17px] sm:text-[19px] font-medium leading-relaxed text-white/95">
                  Knowledge becomes capability when it is put to work.
                </p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap items-center justify-center lg:justify-end gap-3 sm:gap-4">
                {PHILOSOPHY_CIRCLES.map((circle) => (
                  <div
                    key={circle.title}
                    className={`flex h-28 w-28 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border text-center transition-all duration-300 hover:scale-105 ${
                      circle.solid
                        ? "border-white bg-white text-[#312D63] shadow-xl"
                        : "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
                    }`}
                  >
                    <span className="text-base sm:text-lg font-extrabold">
                      {circle.title}
                    </span>
                    <span
                      className={`mt-0.5 text-[11px] font-medium ${
                        circle.solid ? "text-[#534C9F]" : "text-white/80"
                      }`}
                    >
                      {circle.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Programme Structure */}
        <section
          className="relative overflow-hidden py-14 sm:py-20 text-white"
          style={{
            background:
              "linear-gradient(155deg, #161333 0%, #24204E 55%, #312D63 100%)",
          }}
        >
          <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#B9B2F3]">
                  PROGRAMME STRUCTURE
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
                  2 Months. 60 Hours. Real-World Learning.
                </h2>
              </div>
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border border-white/25 bg-white/10 text-center shadow-lg">
                <span className="text-2xl font-extrabold leading-none">2</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#D9D5FF]">
                  MONTHS
                </span>
              </div>
            </div>

            {/* White Structure Card with 60 Total Hours Donut + Breakdown */}
            <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-[24px] bg-white p-6 sm:p-8 text-[#312D63] shadow-2xl lg:grid-cols-12">
              <div className="lg:col-span-4 flex items-center justify-center">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeWidth="12"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#312D63"
                      strokeWidth="12"
                      strokeDasharray="115 289"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#534C9F"
                      strokeWidth="12"
                      strokeDasharray="115 289"
                      strokeDashoffset="-121"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-4xl font-extrabold text-[#312D63] leading-none">
                      60
                    </span>
                    <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                      TOTAL HOURS
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ul className="divide-y divide-[#EAE7F8]">
                  {INTERNSHIP_STRUCTURE_ROWS.map((row) => (
                    <li
                      key={row.label}
                      className={`flex items-center justify-between py-3.5 text-[15px] sm:text-[16px] ${
                        row.isTotal
                          ? "font-extrabold text-[#312D63]"
                          : "font-medium text-[#312D63]/85"
                      }`}
                    >
                      <span>{row.label}</span>
                      <span
                        className={
                          row.isTotal
                            ? "font-extrabold text-[#534C9F]"
                            : "font-bold text-[#312D63]"
                        }
                      >
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Learning Model Equation */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center backdrop-blur-sm">
              <span className="text-sm sm:text-[15px] font-semibold text-white">
                1 Hour Training + 1 Hour Internship = 1 Session
              </span>
              <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#312D63]">
                Learn, then apply
              </span>
            </div>

            {/* 5 Student Benefits */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {BENEFIT_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 ${
                      item.featured
                        ? "border-white bg-white text-[#312D63] shadow-lg"
                        : "border-white/15 bg-white/[0.07] text-white hover:bg-white/[0.12]"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        item.featured ? "text-[#534C9F]" : "text-[#B9B2F3]"
                      }`}
                    />
                    <p className="mt-2.5 text-[13.5px] font-semibold leading-snug">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. International Industry Partners */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  INTERNATIONAL INDUSTRY PARTNERS
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]">
                  Global Partners. Real Industry Experience.
                </h2>
              </div>

              {/* Kalam Centre MoU Callout Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#D6D2F0] border-t-4 border-t-[#534C9F] bg-[#F8F7FB] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="relative h-16 w-48">
                    <Image
                      src="/images/kalam-centre-logo.png"
                      alt="Kalam Centre"
                      fill
                      sizes="192px"
                      className="object-contain object-left"
                    />
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#312D63]/85">
                    MindLyft AI collaborates with{" "}
                    <strong className="font-extrabold text-[#312D63]">
                      Kalam Centre
                    </strong>
                    , which holds the MoU with these partners in{" "}
                    <strong className="font-extrabold text-[#312D63]">
                      RUSSIA.
                    </strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Center Circular Kalam Centre MoU Badge */}
              <div className="pointer-events-none hidden sm:flex absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 h-32 w-32 items-center justify-center rounded-full bg-white p-2 shadow-[0_14px_36px_rgba(49,45,99,0.16)] border-4 border-[#F8F7FB]">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#B9B2F3] bg-white px-2 text-center">
                  <div className="relative h-10 w-20">
                    <Image
                      src="/images/kalam-centre-logo.png"
                      alt="Kalam Centre"
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                  <span className="mt-1 text-[11px] font-extrabold tracking-wide text-[#312D63]">
                    MoU
                  </span>
                </div>
              </div>

              {INTERNSHIP_PARTNERS.map((partner, idx) => {
                const isRightCol = idx % 2 === 1;
                return (
                  <article
                    key={partner.id}
                    className={`group flex flex-col justify-between rounded-[22px] border border-[#EAE7F8] bg-white p-6 sm:p-8 shadow-[0_12px_34px_rgba(49,45,99,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#534C9F]/45 hover:shadow-[0_20px_48px_rgba(49,45,99,0.12)] ${
                      isRightCol ? "sm:items-end sm:text-right" : "items-start text-left"
                    }`}
                  >
                    <div className="w-full">
                      <div
                        className={`flex h-20 items-center ${
                          isRightCol ? "justify-start sm:justify-end" : "justify-start"
                        }`}
                      >
                        {partner.secondaryLogo ? (
                          <div className="flex items-center gap-3">
                            <div className="relative h-16 w-16 shrink-0 transition-transform duration-300 group-hover:scale-105">
                              <Image
                                src={partner.logo}
                                alt={partner.name}
                                fill
                                sizes="64px"
                                className="object-contain"
                              />
                            </div>
                            <div className="relative h-16 w-44 shrink-0 transition-transform duration-300 group-hover:scale-105">
                              <Image
                                src={partner.secondaryLogo}
                                alt={partner.subtitle}
                                fill
                                sizes="176px"
                                className="object-contain object-left"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="relative h-14 w-56 transition-transform duration-300 group-hover:scale-105">
                            <Image
                              src={partner.logo}
                              alt={partner.name}
                              fill
                              sizes="224px"
                              className={`object-contain ${
                                isRightCol ? "object-left sm:object-right" : "object-left"
                              } ${partner.darkBg ? "brightness-0" : ""}`}
                            />
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                        {partner.name}
                      </h3>

                      {partner.id === "viniti-tc164" && (
                        <p className="mt-2 max-w-[440px] text-[13.5px] leading-relaxed text-[#312D63]/75">
                          Russian Institute for Scientific and Technical Information of the
                          Russian Academy of Sciences
                        </p>
                      )}
                    </div>

                    <div
                      className={`mt-5 flex flex-wrap gap-2 ${
                        isRightCol ? "sm:justify-end" : "justify-start"
                      }`}
                    >
                      {partner.sector.split("·").map((tag, tIdx) => {
                        const cleanTag = tag.trim();
                        const isAccent = partner.id === "viniti-tc164" && tIdx === 1;
                        return (
                          <span
                            key={cleanTag}
                            className={`inline-flex rounded-full px-3.5 py-1 text-xs font-semibold ${
                              isAccent
                                ? "bg-[#534C9F] text-white"
                                : "bg-[#EFEBF9] text-[#534C9F]"
                            }`}
                          >
                            {cleanTag}
                          </span>
                        );
                      })}
                      {partner.id !== "viniti-tc164" && (
                        <span className="inline-flex rounded-full bg-[#EFEBF9] px-3.5 py-1 text-xs font-semibold text-[#534C9F]">
                          {partner.subtitle}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 4-Step Process Strip from PDF Page 4 */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex items-center gap-3 rounded-xl bg-[#312D63] px-5 py-4 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#534C9F]"
                >
                  <span className="text-lg font-extrabold text-[#B9B2F3]">
                    {step.num}
                  </span>
                  <span className="text-[13.5px] font-semibold leading-snug">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Contact */}
        <section
          className="py-14 sm:py-20 text-white text-center"
          style={{
            background:
              "linear-gradient(155deg, #161333 0%, #24204E 55%, #312D63 100%)",
          }}
        >
          <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-[28px] sm:text-[38px] font-extrabold leading-tight text-white">
              Beyond Education. Towards Global Opportunities.
            </h2>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-[15px] text-white/90">
              <a
                href="mailto:education@mindlyftai.com"
                className="inline-flex items-center gap-2 hover:text-[#B9B2F3] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>education@mindlyftai.com</span>
              </a>
              <a
                href="tel:+919970480303"
                className="inline-flex items-center gap-2 hover:text-[#B9B2F3] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+91 99704 80303</span>
              </a>
            </div>
            <div className="mt-7">
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#161333] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E7E4F6] hover:shadow-xl cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#534C9F]" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenSignIn={openSignIn} />

      <ActionModal
        kind={modalKind}
        contextLabel={modalContext}
        onClose={() => setModalKind(null)}
      />
    </div>
  );
}
