"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { ProgramSyllabusModule } from "@/content/agenticAiCourseData";
import type { CourseProgramData } from "@/content/programsData";

interface ProgramCurriculumAndTechProps {
  program: CourseProgramData;
  onDownloadSyllabus: () => void;
}

function SyllabusAccordionGroup({
  modules,
  openId,
  onToggle,
}: {
  modules: ProgramSyllabusModule[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="divide-y divide-[#9CA3AF]/60 border-t border-b border-[#9CA3AF]/60">
      {modules.map((mod) => {
        const isOpen = openId === mod.id;
        return (
          <div
            key={mod.id}
            className="group rounded-[12px] px-2 -mx-2 py-5 transition-colors hover:bg-[#F8FAFF]/90"
          >
            <button
              type="button"
              onClick={() => onToggle(mod.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center rounded-md bg-[#EEF2FF] px-2.5 py-0.5 text-[12.5px] font-bold text-[#003385] transition-colors group-hover:bg-[#534C9F] group-hover:text-white">
                    {mod.number}
                  </span>
                  <h3 className="text-[17px] sm:text-[18.5px] font-bold text-[#0F172A] transition-colors group-hover:text-[#003385]">
                    {mod.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[14.5px] sm:text-[15.5px] font-medium text-[#1E293B]">
                  {mod.lessonsLabel}
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition-all duration-200 group-hover:bg-[#534C9F] group-hover:scale-105">
                {isOpen ? (
                  <ArrowUp className="h-4 w-4 stroke-[2.4]" />
                ) : (
                  <ArrowDown className="h-4 w-4 stroke-[2.4]" />
                )}
              </span>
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
                  <p className="pt-3 pr-4 text-[15px] sm:text-[15.5px] leading-[1.55] text-[#111827]">
                    {mod.description}
                  </p>
                  {mod.units.length > 0 && (
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 rounded-[12px] bg-[#F8FAFF] p-4 border border-[#E5E9F6]">
                      {mod.units.map((unit, idx) => {
                        const title =
                          typeof unit === "string" ? unit : unit.title;
                        return (
                          <li
                            key={`${mod.id}-${idx}`}
                            className="flex items-start gap-2 text-[14px] text-[#1E293B]"
                          >
                            <span className="font-semibold text-[#6D60E0] shrink-0">
                              {idx + 1}.
                            </span>
                            <span>
                              <strong>{title}</strong>
                              {typeof unit !== "string" &&
                                unit.topics.length > 0 && (
                                  <span className="mt-1 block font-normal">
                                    {unit.topics.join(" · ")}
                                  </span>
                                )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function ProgramCurriculumAndTech({
  program,
  onDownloadSyllabus,
}: ProgramCurriculumAndTechProps) {
  const modules = program.syllabusModules ?? [];
  const techStack = program.techStack ?? [];

  const splitIdx = Math.ceil(modules.length / 2);
  const groupOne = modules.slice(0, splitIdx);
  const groupTwo = modules.slice(splitIdx);

  const [openModuleId, setOpenModuleId] = useState<string | null>(
    modules[0]?.id ?? null
  );
  const toggleModule = (id: string) =>
    setOpenModuleId((current) => (current === id ? null : id));

  if (modules.length === 0 && techStack.length === 0) {
    return null;
  }

  return (
    <>
      {modules.length > 0 && (
        <section id="syllabus" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                Curriculum
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                Course syllabus
              </h2>
              {program.syllabusSubtitle && (
                <p className="mx-auto mt-3 max-w-[680px] text-[15.5px] sm:text-[16px] leading-[1.55] text-[#111827]">
                  {program.syllabusSubtitle}
                </p>
              )}
            </div>

            {/* Group 1: Photo Left + First Half Right */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 relative pb-6 group"
              >
                <div className="relative h-[300px] sm:h-[400px] w-full overflow-hidden rounded-[20px] shadow-sm">
                  <Image
                    src="/images/course-module-1.jpg"
                    alt={`${program.title} curriculum`}
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-0 lg:right-4 bg-white p-1.5 rounded-[14px]">
                  <button
                    type="button"
                    onClick={onDownloadSyllabus}
                    className="inline-flex items-center gap-3 rounded-[11px] border border-[#0F172A] bg-white px-5 py-3 text-[14.5px] font-semibold text-[#0F172A] shadow-sm transition hover:bg-slate-50 cursor-pointer"
                  >
                    <span>Get the Detailed Syllabus ( PDF )</span>
                    <ArrowDown className="h-4 w-4 stroke-[2]" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <SyllabusAccordionGroup
                  modules={groupOne}
                  openId={openModuleId}
                  onToggle={toggleModule}
                />
              </motion.div>
            </div>

            {/* Group 2: Second Half Left + Photo Right */}
            {groupTwo.length > 0 && (
              <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <motion.div
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 order-2 lg:order-1"
                >
                  <SyllabusAccordionGroup
                    modules={groupTwo}
                    openId={openModuleId}
                    onToggle={toggleModule}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 relative pb-6 order-1 lg:order-2 group"
                >
                  <div className="relative h-[300px] sm:h-[410px] w-full overflow-hidden rounded-[20px] shadow-sm">
                    <Image
                      src="/images/course-module-2.jpg"
                      alt={`${program.title} practical labs`}
                      fill
                      loading="eager"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-0 lg:left-4 bg-white p-1.5 rounded-[14px]">
                    <button
                      type="button"
                      onClick={onDownloadSyllabus}
                      className="inline-flex items-center gap-3 rounded-[11px] border border-[#0F172A] bg-white px-5 py-3 text-[14.5px] font-semibold text-[#0F172A] shadow-sm transition hover:bg-slate-50 cursor-pointer"
                    >
                      <span>Get the Detailed Syllabus ( PDF )</span>
                      <ArrowDown className="h-4 w-4 stroke-[2]" />
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </section>
      )}

      {techStack.length > 0 && (
        <section
          className="py-14 sm:py-16"
          style={{
            background:
              "linear-gradient(180deg, #ECE8FF 0%, #F4F1FF 65%, #FFFFFF 100%)",
          }}
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
              Tools &amp; Technologies Covered
            </h2>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
              {techStack.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                  whileHover={{ y: -5, scale: 1.04 }}
                  className="group flex h-[68px] items-center justify-center gap-2.5 rounded-[10px] border border-transparent bg-white px-4 shadow-[0_6px_18px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-[#534C9F]/30 hover:shadow-[0_14px_28px_rgba(83,76,159,0.14)]"
                >
                  <div
                    className={`relative shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      tech.hideLabel ? "h-8 w-28" : "h-8 w-8"
                    }`}
                  >
                    <Image
                      src={tech.icon}
                      alt={tech.name}
                      fill
                      loading="eager"
                      className="object-contain"
                    />
                  </div>
                  {!tech.hideLabel && (
                    <span className="text-[15.5px] font-semibold text-[#0F172A] whitespace-nowrap">
                      {tech.name}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
