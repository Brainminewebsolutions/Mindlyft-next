"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CHAIRMAN_SLIDES,
  TEAM_BY_CATEGORY,
  TEAM_CATEGORIES,
  TeamCategoryKey,
} from "@/content/aboutData";

export default function AboutChairmanAndTeam() {
  const [chairmanIdx, setChairmanIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<TeamCategoryKey>(
    "FOUNDER & CO-FOUNDER"
  );

  const slide = CHAIRMAN_SLIDES[chairmanIdx];
  const teamMembers = TEAM_BY_CATEGORY[activeTab];

  const handlePrevChairman = () =>
    setChairmanIdx(
      (prev) => (prev - 1 + CHAIRMAN_SLIDES.length) % CHAIRMAN_SLIDES.length
    );
  const handleNextChairman = () =>
    setChairmanIdx((prev) => (prev + 1) % CHAIRMAN_SLIDES.length);

  return (
    <>
      {/* Meet Our Honorary Chairman */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20">
        {/* Soft Lavender Glow around Card Overlay */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/4 -translate-y-1/3 rounded-full opacity-70 blur-[95px]"
          style={{ backgroundColor: "#BDB8FF" }}
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
            Meet Our Honorary Chairman
          </h2>

          <div className="mt-10 sm:mt-14 flex items-center justify-between gap-4 sm:gap-8">
            <button
              type="button"
              aria-label="Previous chairman profile"
              onClick={handlePrevChairman}
              className="hidden sm:flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-slate-900 bg-white text-slate-900 transition-colors hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2.2]" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={chairmanIdx}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18 }}
                className="mx-auto flex w-full max-w-[1060px] flex-col lg:flex-row items-center lg:items-end justify-center"
              >
                {/* Left Portrait Card */}
                <div className="relative h-[340px] sm:h-[410px] w-full max-w-[395px] shrink-0 overflow-hidden rounded-[22px] shadow-[0_14px_34px_rgba(15,23,42,0.14)] bg-[#282b36]">
                  <Image
                    src={slide.image}
                    alt={slide.name}
                    fill
                    loading="eager"
                    className="object-cover object-top"
                  />
                </div>

                {/* Overlapping White Details Card */}
                <div className="relative z-10 -mt-10 lg:mt-0 lg:-ml-14 lg:mb-10 w-[94%] lg:w-[665px] rounded-[22px] border border-[#F1F0FF] bg-white p-6 sm:p-10 shadow-[0_18px_46px_rgba(109,96,224,0.12)]">
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0F172A]">
                    {slide.name}
                  </h3>
                  <p className="mt-2 text-[15px] sm:text-[16px] font-medium text-[#1E293B]">
                    {slide.role}
                  </p>
                  <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#1E293B]">
                    {slide.bio}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              aria-label="Next chairman profile"
              onClick={handleNextChairman}
              className="hidden sm:flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-slate-900 bg-white text-slate-900 transition-colors hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="mt-5 flex sm:hidden justify-center gap-4">
            <button
              type="button"
              aria-label="Previous chairman profile"
              onClick={handlePrevChairman}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900 text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next chairman profile"
              onClick={handleNextChairman}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900 text-slate-900"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Learn from the experts. Build real-world skills. (Team Section) */}
      <section id="team" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
              Learn from the experts. Build real-world skills.
            </h2>
            <p className="mx-auto mt-3 max-w-[1060px] text-[16px] sm:text-[19px] text-[#0F172A]">
              Our faculty brings together academic excellence and industry
              experience to help learners turn knowledge into practical skills.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 3 Portrait Cards */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-5"
                >
                  {teamMembers.map((member) => (
                    <article
                      key={member.name}
                      className="group relative h-[350px] sm:h-[365px] overflow-hidden rounded-[18px] shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
                      style={{ background: member.bgStyle }}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        loading="eager"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Bottom Dark Legibility Fade */}
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0) 48%, rgba(0,0,0,0.88) 100%)",
                        }}
                      />
                      <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                        <h3 className="text-[16px] font-bold leading-snug">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.35] text-white/90">
                          {member.role}
                        </p>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Category Tab List */}
            <div className="lg:col-span-4 flex flex-col items-start gap-4 sm:gap-6 lg:pl-4">
              {TEAM_CATEGORIES.map((category) => {
                const isActive = activeTab === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveTab(category)}
                    className={`text-left text-[17.5px] sm:text-[22px] xl:text-[25px] sm:whitespace-nowrap font-bold tracking-tight transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "text-[#000000]"
                        : "text-[#8B8B8B] hover:text-[#475569]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
