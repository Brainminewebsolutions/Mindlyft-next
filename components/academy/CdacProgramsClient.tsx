"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cpu,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CompaniesSection from "@/components/CompaniesSection";
import {
  CDAC_COLLABORATION,
  CDAC_COURSES_SECTION,
  CDAC_FAQS,
  CDAC_HERO,
  CDAC_JOURNEY_STEPS,
  CDAC_PROGRAMMES_COMPARISON,
} from "@/content/cdacAcademyData";

export default function CdacProgramsClient() {
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const categories = ["All", "Data & Analytics", "Cloud & DevOps", "Agentic AI", "Deep Learning"];
  const filteredCourses =
    categoryFilter === "All"
      ? CDAC_COURSES_SECTION.courses
      : CDAC_COURSES_SECTION.courses.filter((c) => c.category === categoryFilter);

  const scrollToCourse = (slug: string) => {
    const el = document.getElementById(`cdac-course-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <div className="min-h-screen bg-[#F8F7FB] text-[#312D63] overflow-x-clip">
          {/* 1. Hero Section */}
          <section
            className="relative overflow-hidden text-white pt-14 pb-16 sm:pt-16 sm:pb-20"
            style={{
              background:
                "linear-gradient(155deg, #060718 0%, #121033 48%, #221D54 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(196,181,253,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.12) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
                maskImage:
                  "radial-gradient(ellipse at 50% 45%, black 22%, transparent 78%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-white/[0.07] px-4 py-1.5 text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.14em] text-sky-200 backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5 text-sky-300" />
                    <span>{CDAC_HERO.badge}</span>
                  </div>

                  <h1 className="mt-5 text-[30px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#F8F7FB]">
                    <span>{CDAC_HERO.headlineMain}</span>{" "}
                    <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                      {CDAC_HERO.headlineAccent}
                    </span>
                  </h1>

                  <p className="mt-4 max-w-[640px] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#E7E4F6]/85">
                    {CDAC_HERO.subtitle}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => openCounselling("C-DAC ACTS Programs")}
                      className="cta-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-bold shadow-[0_14px_34px_rgba(83,76,159,0.4)] transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Book Free Counselling</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href="#programmes"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-6 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-md transition-all hover:bg-white/15"
                    >
                      <span>Compare 4 Programmes</span>
                      <ArrowDown className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-[26px] border border-white/15 bg-white/[0.06] p-6 sm:p-7 backdrop-blur-xl shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.15em] text-sky-200">
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Academic Partner
                      </span>
                      <span>Pune • Hybrid</span>
                    </div>

                    <div className="mt-4 flex items-center justify-center rounded-2xl bg-white p-5">
                      <div className="relative h-20 w-56">
                        <Image
                          src={CDAC_HERO.image}
                          alt="C-DAC ACTS"
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      {CDAC_HERO.stats.map((row) => (
                        <div
                          key={row.k}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm"
                        >
                          <span className="text-slate-300">{row.k}</span>
                          <span className="font-bold text-white">{row.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Collaboration Pillars */}
          <section className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center max-w-[740px] mx-auto">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.15em] text-[#403A82]">
                  {CDAC_COLLABORATION.eyebrow}
                </span>
                <h2 className="mt-4 text-[28px] sm:text-[38px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {CDAC_COLLABORATION.heading}
                </h2>
                <p className="mt-3 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#312D63]/80">
                  {CDAC_COLLABORATION.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[Layers, Cpu, Award].map((Icon, idx) => {
                  const card = CDAC_COLLABORATION.cards[idx];
                  return (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="rounded-[24px] border border-[#534C9F]/18 bg-[#F8F7FB] p-6 sm:p-7 shadow-sm transition-all hover:border-[#534C9F] hover:bg-white hover:shadow-[0_18px_40px_rgba(83,76,159,0.12)]"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#534C9F] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-[18.5px] font-bold text-[#312D63]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#312D63]/80">
                        {card.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Choose Your Programme Matrix + Explore Courses */}
          <section
            id="programmes"
            className="scroll-mt-24 py-12 sm:py-16"
            style={{
              background: "linear-gradient(180deg, #EFEBF9 0%, #F8F7FB 100%)",
            }}
          >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-[50px]">
              <div className="mb-10">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.15em] text-[#403A82]">
                  {CDAC_PROGRAMMES_COMPARISON.eyebrow}
                </span>
                <h2 className="mt-4 text-[28px] sm:text-[38px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {CDAC_PROGRAMMES_COMPARISON.heading}
                </h2>
                <p className="mt-2 max-w-[660px] text-[15.5px] sm:text-[17px] text-[#312D63]/80">
                  {CDAC_PROGRAMMES_COMPARISON.subtitle}
                </p>
              </div>

              <div className="space-y-3.5">
                {CDAC_PROGRAMMES_COMPARISON.rows.map((row, idx) => {
                  const isFocused = activeRowIdx === idx;
                  return (
                    <div
                      key={row.targetSlug}
                      onMouseEnter={() => setActiveRowIdx(idx)}
                      onClick={() => scrollToCourse(row.targetSlug)}
                      className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-4 rounded-[22px] border p-5 sm:p-6 transition-all cursor-pointer ${
                        isFocused
                          ? "border-[#534C9F] bg-white shadow-[0_18px_44px_rgba(83,76,159,0.15)]"
                          : "border-[#534C9F]/18 bg-white/85 hover:bg-white"
                      }`}
                    >
                      <div className="lg:col-span-4">
                        <span className="inline-flex rounded-full bg-[#F0EEFA] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                          {row.category}
                        </span>
                        <h3 className="mt-1.5 text-[17.5px] font-bold text-[#312D63]">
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

                      <div className="lg:col-span-2">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#534C9F]">
                          Format
                        </span>
                        <span className="text-[14px] text-[#312D63]/85">
                          {row.format}
                        </span>
                      </div>

                      <div className="lg:col-span-3">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#534C9F]">
                          Focus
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
                    </div>
                  );
                })}
              </div>

              {/* Explore Our Courses */}
              <div className="mt-14">
                <div className="text-center mb-8">
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.15em] text-[#403A82]">
                    {CDAC_COURSES_SECTION.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[28px] sm:text-[38px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {CDAC_COURSES_SECTION.headingTop}{" "}
                    <span className="text-[#534C9F]">
                      {CDAC_COURSES_SECTION.headingHighlight}
                    </span>
                  </h2>
                  <p className="mt-2 text-[15.5px] sm:text-[17px] text-[#312D63]/75">
                    {CDAC_COURSES_SECTION.subtitle}
                  </p>

                  <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#534C9F]/20 bg-white p-1.5 shadow-xs">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                          categoryFilter === cat
                            ? "bg-[#312D63] text-white shadow-sm"
                            : "text-[#312D63]/75 hover:text-[#312D63]"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {filteredCourses.map((course, idx) => {
                    const imageFirst = idx % 2 === 0;
                    return (
                      <article
                        key={course.id}
                        id={`cdac-course-${course.slug}`}
                        className="group overflow-hidden rounded-[28px] border border-[#534C9F]/20 bg-white shadow-[0_14px_38px_rgba(49,45,99,0.08)] transition-all hover:border-[#534C9F]/55 hover:shadow-[0_24px_54px_rgba(83,76,159,0.16)]"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12">
                          <div
                            className={`relative min-h-[240px] lg:min-h-[300px] lg:col-span-5 overflow-hidden bg-[#171436] ${
                              imageFirst ? "lg:order-1" : "lg:order-2"
                            }`}
                          >
                            <Image
                              src={course.image}
                              alt={course.name}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F29]/80 via-[#0A0F29]/20 to-transparent" />
                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                              <span className="rounded-full bg-[#0A0F29]/80 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-wider text-sky-200 backdrop-blur-md">
                                {course.durationHours}+ Hours · {course.mode}
                              </span>
                              <span className="rounded-full bg-white px-4 py-1 text-[13.5px] font-extrabold text-[#312D63] shadow">
                                {course.priceFormatted}
                              </span>
                            </div>
                          </div>

                          <div
                            className={`lg:col-span-7 flex flex-col justify-between p-7 sm:p-9 ${
                              imageFirst ? "lg:order-2" : "lg:order-1"
                            }`}
                          >
                            <div>
                              <span className="mb-2 inline-flex rounded-full bg-[#F0EEFA] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
                                {course.category}
                              </span>
                              <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                                {course.name}
                              </h3>

                              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-[#312D63]/75">
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="h-4 w-4 text-[#534C9F]" />
                                  {course.durationHours}+ Hours
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <Globe className="h-4 w-4 text-[#534C9F]" />
                                  {course.language}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-4 w-4 text-[#534C9F]" />
                                  {course.mode}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <User className="h-4 w-4 text-[#534C9F]" />
                                  {course.instructor}
                                </span>
                              </div>

                              <p className="mt-4 text-[14.5px] leading-[1.68] text-[#312D63]/80">
                                {course.description}
                              </p>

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
                            </div>

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E4F6] pt-5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#534C9F]">
                                  Who This Is For:
                                </span>
                                {course.whoThisIsFor.map((chip) => (
                                  <span
                                    key={chip}
                                    className="rounded-full border border-[#534C9F]/20 bg-[#F8F7FB] px-3 py-0.5 text-[11.5px] font-semibold text-[#312D63]"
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
                                <span>View Program</span>
                                <ArrowRight className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Learning Journey */}
          <section className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center max-w-[700px] mx-auto">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.15em] text-[#403A82]">
                  The C&#8209;DAC ACTS Learning Journey
                </span>
                <h2 className="mt-4 text-[28px] sm:text-[38px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  How the programme runs
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {CDAC_JOURNEY_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-[24px] border border-[#534C9F]/18 bg-[#F8F7FB] p-6 shadow-sm"
                  >
                    <span className="inline-flex rounded-full bg-[#312D63] px-3 py-1 text-[11px] font-extrabold tracking-wider text-white">
                      STEP {step.num}
                    </span>
                    <h3 className="mt-4 text-[18px] font-bold text-[#312D63]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#312D63]/78">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <CompaniesSection />
          <TestimonialsSection />
          <FAQSection id="faq" items={CDAC_FAQS} style={{ padding: "56px 24px" }} />
        </div>
      )}
    </SiteLayout>
  );
}
