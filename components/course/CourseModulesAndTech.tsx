"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";
import {
  CurriculumModule,
  MODULES_GROUP_ONE,
  MODULES_GROUP_TWO,
  TECH_STACK_ITEMS,
} from "@/content/coursePageData";

interface CourseModulesAndTechProps {
  onDownloadSyllabus: () => void;
}

function ModuleAccordionList({
  modules,
  openId,
  onToggle,
}: {
  modules: CurriculumModule[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="divide-y divide-[#9CA3AF]/60 border-t border-b border-[#9CA3AF]/60">
      {modules.map((mod) => {
        const isOpen = openId === mod.id;
        return (
          <div key={mod.id} className="py-5">
            <button
              type="button"
              onClick={() => onToggle(mod.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div>
                <h3 className="text-[17px] sm:text-[18.5px] font-bold text-[#0F172A]">
                  {mod.title}
                </h3>
                <p className="mt-1 text-[15px] sm:text-[16px] font-medium text-[#1E293B]">
                  {mod.hours}
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform duration-200 hover:scale-105">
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
                  <p className="pt-2.5 pr-12 text-[15px] sm:text-[16px] leading-[1.5] text-[#111827]">
                    {mod.summary}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function CourseModulesAndTech({
  onDownloadSyllabus,
}: CourseModulesAndTechProps) {
  const [openOne, setOpenOne] = useState<string | null>("python-foundations");
  const [openTwo, setOpenTwo] = useState<string | null>("langchain");

  const toggleOne = (id: string) =>
    setOpenOne((prev) => (prev === id ? null : id));
  const toggleTwo = (id: string) =>
    setOpenTwo((prev) => (prev === id ? null : id));

  return (
    <>
      {/* 120 hours, from first prompt to production (Curriculum Zigzag) */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
              120 hours, from first prompt to production
            </h2>
            <p className="mx-auto mt-3 max-w-[660px] text-[15.5px] sm:text-[16px] leading-[1.55] text-[#111827]">
              Eight modules and a capstone. Each module mixes concept sessions,
              live coding and a graded build. Draft module hours are subject to
              faculty confirmation.
            </p>
          </div>

          {/* Group 1: Photo Left + Modules 1-4 Right */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 relative pb-6">
              <div className="relative h-[300px] sm:h-[400px] w-full overflow-hidden rounded-[20px] shadow-sm">
                <Image
                  src="/images/course-module-1.jpg"
                  alt="LangChain and LangGraph agent workflow on laptop"
                  fill
                  loading="eager"
                  className="object-cover"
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
            </div>

            <div className="lg:col-span-6">
              <ModuleAccordionList
                modules={MODULES_GROUP_ONE}
                openId={openOne}
                onToggle={toggleOne}
              />
            </div>
          </div>

          {/* Group 2: Modules 5-9 Left + Photo Right */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ModuleAccordionList
                modules={MODULES_GROUP_TWO}
                openId={openTwo}
                onToggle={toggleTwo}
              />
            </div>

            <div className="lg:col-span-6 relative pb-6 order-1 lg:order-2">
              <div className="relative h-[300px] sm:h-[410px] w-full overflow-hidden rounded-[20px] shadow-sm">
                <Image
                  src="/images/course-module-2.jpg"
                  alt="Python, Data Science and AI/ML developer workstation"
                  fill
                  loading="eager"
                  className="object-cover"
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
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Infinite Auto-Slider Marquee */}
      <section
        className="overflow-hidden py-14 sm:py-16"
        style={{
          background:
            "linear-gradient(180deg, #ECE8FF 0%, #F4F1FF 65%, #FFFFFF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0F172A]"
          >
            Tools &amp; Technologies Covered
          </motion.h2>

          <div className="marquee-wrapper mt-10 space-y-5 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee gap-4 sm:gap-5">
              {[
                ...TECH_STACK_ITEMS.slice(0, 6),
                ...TECH_STACK_ITEMS.slice(0, 6),
                ...TECH_STACK_ITEMS.slice(0, 6),
              ].map((tech, idx) => (
                <div
                  key={`t1-${tech.name}-${idx}`}
                  className="group flex h-[68px] w-[185px] sm:w-[210px] shrink-0 items-center justify-center gap-2.5 rounded-[10px] border border-transparent bg-white px-4 shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/30 hover:shadow-[0_14px_28px_rgba(83,76,159,0.14)]"
                >
                  <div
                    className={`relative shrink-0 transition-transform duration-300 group-hover:scale-110 ${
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
                </div>
              ))}
            </div>

            <div className="animate-marquee-reverse gap-4 sm:gap-5">
              {[
                ...TECH_STACK_ITEMS.slice(6),
                ...TECH_STACK_ITEMS.slice(6),
                ...TECH_STACK_ITEMS.slice(6),
              ].map((tech, idx) => (
                <div
                  key={`t2-${tech.name}-${idx}`}
                  className="group flex h-[68px] w-[185px] sm:w-[210px] shrink-0 items-center justify-center gap-2.5 rounded-[10px] border border-transparent bg-white px-4 shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/30 hover:shadow-[0_14px_28px_rgba(83,76,159,0.14)]"
                >
                  <div
                    className={`relative shrink-0 transition-transform duration-300 group-hover:scale-110 ${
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
