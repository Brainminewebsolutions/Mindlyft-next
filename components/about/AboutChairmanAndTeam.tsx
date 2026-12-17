"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Play,
  Quote,
  Sparkles,
  X,
} from "lucide-react";
import AutoManualRail, {
  AutoManualRailHandle,
} from "@/components/about/AutoManualRail";
import {
  CAMPUS_VISIT,
  LEADERSHIP_SPOTLIGHT,
  TEAM_BY_CATEGORY,
  TEAM_CATEGORIES,
  TEAM_INTRO,
  TeamCategoryKey,
  TeamMember,
  UPSKILL_TEAM,
} from "@/content/aboutData";

interface AboutChairmanAndTeamProps {
  onBookCounselling: () => void;
}

export default function AboutChairmanAndTeam({
  onBookCounselling,
}: AboutChairmanAndTeamProps) {
  const [activeTab, setActiveTab] = useState<TeamCategoryKey>("All");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const facultyRailRef = useRef<AutoManualRailHandle | null>(null);
  const upskillRailRef = useRef<AutoManualRailHandle | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMember]);

  const members = TEAM_BY_CATEGORY[activeTab];
  const shouldLoopFaculty = members.length >= 4;

  return (
    <>
      {/* Bespoke Executive Leadership Theater & Dual-Tone Manifesto */}
      <section
        id="leadership"
        className="relative overflow-hidden py-12 sm:py-16 text-white"
        style={{
          background:
            "radial-gradient(56rem 36rem at 25% 40%, rgba(83, 76, 159, 0.34), transparent 72%), linear-gradient(180deg, #171436 0%, #24204E 55%, #312D63 100%)",
        }}
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-sky-200">
                <Award className="h-3.5 w-3.5" />
                <span>{LEADERSHIP_SPOTLIGHT.chairman.eyebrow}</span>
              </span>
              <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#F8F7FB]">
                Guided by Visionaries &amp;{" "}
                <span className="font-[family-name:var(--font-lora)] italic font-semibold text-sky-200">
                  Built for Impact
                </span>
              </h2>
            </div>

            <p className="max-w-[520px] text-[15px] sm:text-[16.5px] leading-[1.6] text-[#E7E4F6]/85">
              Academic rigour, grassroots innovation, and real-world engineering
              guidance shaping MindLyft AI&apos;s classrooms and solutions.
            </p>
          </div>

          {/* Asymmetric 12-Col Executive Layout: Left Cinema Theater + Right Contrasting Manifestos */}
          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Column (5 Cols): Intro Video Cinema + Leadership Badges */}
            <div
              id="intro-video"
              className="group lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/18 bg-[#0A0F29]/90 p-6 sm:p-7 shadow-[0_26px_70px_rgba(5,8,22,0.65)] transition-colors duration-300 hover:border-sky-300/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/15 px-3.5 py-1 text-[11.5px] font-semibold text-sky-200">
                    <Play className="h-3 w-3 fill-current" />
                    <span>Company Film</span>
                  </span>
                  <span className="text-[11.5px] font-medium text-[#E7E4F6]/65">
                    Pune · MindLyft AI
                  </span>
                </div>

                <h3 className="mt-4 text-[21px] sm:text-[24px] font-bold leading-snug text-white">
                  {LEADERSHIP_SPOTLIGHT.introVideo.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.58] text-[#E7E4F6]/80">
                  {LEADERSHIP_SPOTLIGHT.introVideo.description}
                </p>

                <div className="mt-5 overflow-hidden rounded-[18px] border border-[#534C9F]/45 bg-black shadow-2xl transition-colors group-hover:border-sky-300/50">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  >
                    <source
                      src={LEADERSHIP_SPOTLIGHT.introVideo.src}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-5 border-t border-white/12">
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3.5 rounded-[16px] border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-sky-300/40 hover:bg-white/[0.08]"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-sky-300/40">
                    <Image
                      src={LEADERSHIP_SPOTLIGHT.chairman.image}
                      alt={LEADERSHIP_SPOTLIGHT.chairman.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-bold text-white truncate">
                      {LEADERSHIP_SPOTLIGHT.chairman.name}
                    </div>
                    <div className="text-[11.5px] text-sky-200 truncate">
                      {LEADERSHIP_SPOTLIGHT.chairman.role} · Kalam Centre
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3.5 rounded-[16px] border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-violet-300/40 hover:bg-white/[0.08]"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-violet-300/40">
                    <Image
                      src={LEADERSHIP_SPOTLIGHT.founderMessage.image}
                      alt={LEADERSHIP_SPOTLIGHT.founderMessage.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-bold text-white truncate">
                      {LEADERSHIP_SPOTLIGHT.founderMessage.name}
                    </div>
                    <div className="text-[11.5px] text-violet-200 truncate">
                      {LEADERSHIP_SPOTLIGHT.founderMessage.role} · MindLyft AI
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column (7 Cols): Contrasting Dual Executive Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Top Card: Light Editorial Founder's Letter (#F8F7FB contrast card) */}
              <article
                className="group relative overflow-hidden rounded-[28px] border border-[#E7E4F6] bg-[#F8F7FB] p-6 sm:p-8 text-[#312D63] shadow-[0_22px_54px_rgba(10,15,41,0.4)] transition-shadow duration-300 hover:shadow-[0_28px_64px_rgba(83,76,159,0.38)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#534C9F]/15">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-[18px] border-2 border-[#534C9F]/30 shadow-md">
                      <Image
                        src={LEADERSHIP_SPOTLIGHT.founderMessage.image}
                        alt={LEADERSHIP_SPOTLIGHT.founderMessage.name}
                        fill
                        loading="eager"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#534C9F]">
                        <Sparkles className="h-3 w-3" />
                        <span>
                          {LEADERSHIP_SPOTLIGHT.founderMessage.eyebrow}
                        </span>
                      </span>
                      <h3 className="mt-1 text-[21px] sm:text-[23px] font-extrabold text-[#312D63]">
                        {LEADERSHIP_SPOTLIGHT.founderMessage.name}
                      </h3>
                      <p className="text-[13px] font-semibold text-[#403A82]">
                        {LEADERSHIP_SPOTLIGHT.founderMessage.role}
                      </p>
                    </div>
                  </div>

                  <Quote className="hidden sm:block h-9 w-9 shrink-0 text-[#534C9F]/25 transition-colors duration-300 group-hover:text-[#534C9F]/50" />
                </div>

                <div className="mt-5 space-y-3 text-[14.5px] sm:text-[15px] leading-[1.66] text-[#312D63]/90">
                  <p className="font-[family-name:var(--font-lora)] text-[16.5px] sm:text-[17.5px] italic font-medium text-[#312D63]">
                    {LEADERSHIP_SPOTLIGHT.founderMessage.paragraphs[0]}
                  </p>
                  <p>{LEADERSHIP_SPOTLIGHT.founderMessage.paragraphs[1]}</p>
                  <p>{LEADERSHIP_SPOTLIGHT.founderMessage.paragraphs[2]}</p>
                </div>
              </article>

              {/* Bottom Card: Honorary Chairman Dark Indigo Glass Dossier */}
              <article
                className="group relative overflow-hidden rounded-[28px] border border-white/18 bg-white/[0.07] p-6 sm:p-8 backdrop-blur-md shadow-[0_20px_50px_rgba(10,15,41,0.45)] transition-colors duration-300 hover:border-sky-300/40 hover:bg-white/[0.1]"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="relative h-[160px] w-full sm:h-[180px] sm:w-[155px] shrink-0 overflow-hidden rounded-[20px] border border-[#E7E4F6]/30 bg-[#1D1A42] shadow-lg">
                    <Image
                      src={LEADERSHIP_SPOTLIGHT.chairman.image}
                      alt={LEADERSHIP_SPOTLIGHT.chairman.name}
                      fill
                      loading="eager"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex rounded-full border border-sky-300/30 bg-sky-400/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200">
                        {LEADERSHIP_SPOTLIGHT.chairman.heading}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#E7E4F6]/70">
                        IIM Ahmedabad · Kalam Centre
                      </span>
                    </div>

                    <h3 className="mt-3 text-[21px] sm:text-[24px] font-extrabold text-white">
                      {LEADERSHIP_SPOTLIGHT.chairman.name}
                    </h3>
                    <p className="text-[13.5px] font-semibold text-sky-200">
                      {LEADERSHIP_SPOTLIGHT.chairman.role}
                    </p>

                    <p className="mt-3.5 font-[family-name:var(--font-lora)] text-[15px] sm:text-[15.8px] italic leading-[1.64] text-[#E7E4F6]/92">
                      &ldquo;{LEADERSHIP_SPOTLIGHT.chairman.bio}&rdquo;
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team & Faculty: Auto + Manual Carousels */}
      <section
        id="team"
        className="relative overflow-hidden py-12 sm:py-16"
        style={{
          background:
            "linear-gradient(180deg, #F8F7FB 0%, #EFEBF9 55%, #F8F7FB 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
              {TEAM_INTRO.eyebrow}
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold tracking-tight text-[#312D63]">
              {TEAM_INTRO.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-[920px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#312D63]/80">
              {TEAM_INTRO.description}
            </p>
          </div>

          {/* Interactive Filter Pills + Slider Controls */}
          <div className="mt-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
              {TEAM_CATEGORIES.map((category) => {
                const isActive = activeTab === category;
                const countInCat = TEAM_BY_CATEGORY[category].length;
                return (
                  <motion.button
                    key={category}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveTab(category)}
                    className={`relative rounded-full px-4 sm:px-5 py-2 text-[13px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "border border-[#534C9F]/20 bg-white text-[#312D63] hover:border-[#534C9F]/55"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-team-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full shadow-md"
                        style={{
                          background:
                            "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {category} ({countInCat})
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-2 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Scroll faculty slider left"
                onClick={() => facultyRailRef.current?.scrollBy(-340)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] shadow-xs transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Scroll faculty slider right"
                onClick={() => facultyRailRef.current?.scrollBy(340)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] shadow-xs transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Faculty & Leadership Auto + Manual Slider */}
          <div className="relative mt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <AutoManualRail
                  ref={facultyRailRef}
                  loop={shouldLoopFaculty}
                  speed={38}
                  direction="left"
                  paused={Boolean(selectedMember)}
                  ariaLabel={`${activeTab} faculty and leadership slider`}
                  trackClassName="flex items-stretch gap-5"
                  className="py-3"
                >
                  {members.map((member) => (
                    <article
                      key={member.name}
                      onClick={() => member.bio && setSelectedMember(member)}
                      className={`group relative w-[280px] sm:w-[310px] shrink-0 flex flex-col overflow-hidden rounded-[22px] border border-[#534C9F]/20 bg-white shadow-[0_12px_32px_rgba(49,45,99,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#534C9F]/60 hover:shadow-[0_20px_42px_rgba(83,76,159,0.16)] ${
                        member.bio ? "cursor-pointer" : ""
                      }`}
                    >
                      <div className="relative h-[290px] w-full overflow-hidden bg-[#24204E]">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          loading="eager"
                          draggable={false}
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(23,20,54,0) 48%, rgba(23,20,54,0.92) 100%)",
                          }}
                        />
                        {member.badge && (
                          <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-[#171436]/80 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                            {member.badge}
                          </span>
                        )}
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h3 className="text-[18px] font-bold leading-snug">
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-[12.5px] leading-snug text-[#E7E4F6]/90 line-clamp-2">
                            {member.role}
                          </p>
                        </div>
                      </div>

                      {member.bio ? (
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <p className="text-[13.5px] leading-[1.58] text-[#312D63]/80 line-clamp-3">
                            {member.bio}
                          </p>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#534C9F] transition-colors group-hover:text-[#312D63]">
                            <span>Read full profile</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                          </span>
                        </div>
                      ) : (
                        <div className="p-5">
                          <p className="text-[13px] font-medium text-[#403A82]">
                            {member.role}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </AutoManualRail>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Meet Our Expert Upskill Team (Auto + Manual Continuous Carousel) */}
          <div className="mt-16 sm:mt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#534C9F]">
                  {UPSKILL_TEAM.eyebrow}
                </span>
                <h3 className="mt-1.5 text-[26px] sm:text-[36px] font-extrabold tracking-tight text-[#312D63]">
                  AI &amp; C3iHub IIT Kanpur Mentors
                </h3>
                <p className="mt-1.5 max-w-[680px] text-[14.5px] sm:text-[16px] text-[#312D63]/80">
                  {UPSKILL_TEAM.subheading}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Scroll upskill mentors left"
                  onClick={() => upskillRailRef.current?.scrollBy(-340)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] shadow-sm transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Scroll upskill mentors right"
                  onClick={() => upskillRailRef.current?.scrollBy(340)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] shadow-sm transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="relative mt-7">
              <AutoManualRail
                ref={upskillRailRef}
                loop
                speed={42}
                direction="left"
                paused={Boolean(selectedMember)}
                ariaLabel="Expert Upskill and C3iHub mentors slider"
                trackClassName="flex items-stretch gap-5"
                className="py-3"
              >
                {UPSKILL_TEAM.members.map((mentor) => (
                  <article
                    key={mentor.name}
                    onClick={() => setSelectedMember(mentor)}
                    className="group shrink-0 w-[275px] sm:w-[305px] flex flex-col overflow-hidden rounded-[22px] border border-[#534C9F]/20 bg-white shadow-[0_12px_30px_rgba(49,45,99,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#534C9F]/60 hover:shadow-[0_20px_42px_rgba(83,76,159,0.16)] cursor-pointer"
                  >
                    <div className="relative h-[285px] w-full overflow-hidden bg-[#24204E]">
                      <Image
                        src={mentor.image}
                        alt={mentor.name}
                        fill
                        loading="eager"
                        draggable={false}
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(23,20,54,0) 48%, rgba(23,20,54,0.92) 100%)",
                        }}
                      />
                      {mentor.badge && (
                        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-[#171436]/80 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                          {mentor.badge}
                        </span>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h4 className="text-[17.5px] font-bold leading-snug">
                          {mentor.name}
                        </h4>
                        <p className="mt-0.5 text-[12px] text-[#E7E4F6]/90 line-clamp-1">
                          {mentor.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <p className="text-[13px] leading-[1.55] text-[#312D63]/80 line-clamp-3">
                        {mentor.bio}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#534C9F] transition-colors group-hover:text-[#312D63]">
                        <span>View mentor profile</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </article>
                ))}
              </AutoManualRail>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Campus in Akurdi, Pune */}
      <section id="campus" className="bg-[#F8F7FB] pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-[26px] border border-[#534C9F]/20 bg-white shadow-[0_18px_46px_rgba(49,45,99,0.1)] transition-shadow duration-300 hover:shadow-[0_24px_56px_rgba(83,76,159,0.18)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                    {CAMPUS_VISIT.eyebrow}
                  </span>
                  <h2 className="mt-4 text-[28px] sm:text-[36px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                    {CAMPUS_VISIT.heading}
                  </h2>
                  <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.65] text-[#312D63]/80">
                    {CAMPUS_VISIT.description}
                  </p>

                  <div className="mt-6 space-y-3 text-[14px] text-[#312D63]">
                    <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#534C9F]" />
                      <span>{CAMPUS_VISIT.address}</span>
                    </div>
                    <div className="flex items-center gap-3 transition-transform duration-200 hover:translate-x-1">
                      <Mail className="h-4 w-4 shrink-0 text-[#534C9F]" />
                      <a
                        href={`mailto:${CAMPUS_VISIT.email}`}
                        className="font-medium hover:text-[#534C9F]"
                      >
                        {CAMPUS_VISIT.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 transition-transform duration-200 hover:translate-x-1">
                      <Phone className="h-4 w-4 shrink-0 text-[#534C9F]" />
                      <a
                        href="tel:+919975670303"
                        className="font-medium hover:text-[#534C9F]"
                      >
                        {CAMPUS_VISIT.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onBookCounselling}
                    className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[10px] px-6 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(83,76,159,0.28)] transition-all hover:shadow-[0_16px_34px_rgba(83,76,159,0.45)] hover:brightness-110 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                    }}
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{CAMPUS_VISIT.ctaLabel}</span>
                  </motion.button>

                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/courses"
                      className="inline-flex h-[48px] items-center justify-center rounded-[10px] border border-[#403A82]/35 bg-[#F8F7FB] px-6 text-[14px] font-semibold text-[#312D63] transition-colors hover:bg-[#EFEBF9]"
                    >
                      Explore All Courses
                    </Link>
                  </motion.div>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[320px] lg:min-h-full bg-[#EFEBF9]">
                <iframe
                  src={CAMPUS_VISIT.mapSrc}
                  title="MindLyft AI campus location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] sm:min-h-[380px] w-full border-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Member Profile Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="member-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[680px] overflow-hidden rounded-[24px] border border-[#534C9F]/30 bg-white shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close profile modal"
                onClick={() => setSelectedMember(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F7FB] text-[#312D63] hover:bg-[#E7E4F6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 relative min-h-[260px] bg-[#24204E]">
                  <Image
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7">
                  {selectedMember.badge && (
                    <span className="inline-flex rounded-full bg-[#EFEBF9] px-3 py-1 text-[11.5px] font-semibold text-[#403A82]">
                      {selectedMember.badge}
                    </span>
                  )}
                  <h3
                    id="member-modal-title"
                    className="mt-3 text-[22px] font-extrabold text-[#312D63]"
                  >
                    {selectedMember.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#534C9F]">
                    {selectedMember.role}
                  </p>
                  <p className="mt-4 max-h-[260px] overflow-y-auto pr-1 text-[14.5px] leading-[1.65] text-[#312D63]/85">
                    {selectedMember.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
