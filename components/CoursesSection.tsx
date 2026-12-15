"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { COURSES } from "@/content/homepageData";

interface CoursesSectionProps {
  onBookCounselling: (courseTitle?: string) => void;
}

const CARD_HEIGHT = 366;
const CARD_GAP = 52;
const STEP_STRIDE = CARD_HEIGHT + CARD_GAP;

export default function CoursesSection({
  onBookCounselling,
}: CoursesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScroll = useRef(false);

  const selectCourse = (idx: number) => {
    setActiveIndex(idx);
    const el = scrollContainerRef.current;
    if (!el) return;
    isProgrammaticScroll.current = true;
    el.scrollTo({
      top: idx * STEP_STRIDE,
      behavior: "smooth",
    });
    window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 550);
  };

  const handleScroll = () => {
    if (isProgrammaticScroll.current) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const idx = Math.min(
      COURSES.length - 1,
      Math.max(0, Math.round(el.scrollTop / STEP_STRIDE))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  };

  // Progress width across the 6-step horizontal timeline (dot 01 at ~3.3% .. dot 06 at ~83.2%)
  const dotPositions = [3.3, 19.3, 35.3, 51.4, 67.4, 83.2];

  return (
    <div id="courses" className="relative pt-14 pb-2">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-0">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center px-2"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
            OUR AI COURSES IN PUNE
          </h2>
          <p className="mt-2.5 text-[19px] sm:text-[24.9px] font-normal text-[#0B0F19]">
            Expert-led course designed to take you from fundamentals to mastery.
          </p>
          <p className="mx-auto mt-3 max-w-[610px] text-[15.5px] sm:text-[18.7px] leading-[1.6] text-[#111827]">
            10 programs spanning foundations to advanced specialisations,
            available in offline, online and hybrid formats.
          </p>

          {/* 3 Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-9">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onBookCounselling()}
              className="h-[52px] min-w-[196px] rounded-[8px] bg-black px-6 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800 cursor-pointer"
            >
              Book Free Counselling
            </motion.button>

            <motion.a
              href="https://wa.me/919975670303"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-[52px] min-w-[186px] items-center justify-center rounded-[8px] border border-[#334155] bg-transparent px-7 text-[14px] font-semibold text-black transition-colors hover:bg-white/70"
            >
              WhatsApp Us
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-[52px] min-w-[214px] items-center justify-center rounded-[8px] border border-[#334155] bg-transparent px-6 text-[14px] font-semibold text-black transition-colors hover:bg-white/70"
            >
              Visit Us in Akurdi, Pune
            </motion.a>
          </div>
        </motion.div>

        {/* 01 - 06 Interactive Progress Timeline */}
        <div className="relative mt-14 mx-auto w-full max-w-[1440px]">
          <div className="relative h-[56px] w-full select-none">
            {/* Background full-width track line */}
            <div className="absolute left-0 right-0 top-[36px] h-[2px] bg-[#94A3B8]/80" />

            {/* Animated Navy Progress Line */}
            <motion.div
              className="absolute left-0 top-[35.5px] h-[3px] bg-[#001484]"
              animate={{
                width: `${
                  activeIndex < COURSES.length - 1
                    ? dotPositions[activeIndex + 1]
                    : 100
                }%`,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
            />

            {/* Step Dots & Labels */}
            {COURSES.map((course, idx) => {
              const leftPct = dotPositions[idx];
              const isActive = idx === activeIndex;
              const isCompleted = idx <= activeIndex;

              return (
                <button
                  key={course.step}
                  type="button"
                  onClick={() => selectCourse(idx)}
                  aria-label={`Select course ${course.step}: ${course.title}`}
                  style={{ left: `${leftPct}%` }}
                  className="group absolute top-0 -translate-x-1/2 flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`mb-2 text-[15px] sm:text-[17px] transition-colors ${
                      isActive
                        ? "font-semibold text-[#001484]"
                        : isCompleted
                          ? "font-medium text-[#0F172A]"
                          : "font-normal text-[#1E293B]"
                    }`}
                  >
                    {course.step}
                  </span>
                  <motion.span
                    animate={{
                      scale: isActive ? 1.15 : 1,
                      backgroundColor: isCompleted ? "#001484" : "#8C8C8C",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className={`block h-[24px] w-[24px] sm:h-[27px] sm:w-[27px] rounded-full shadow-sm transition-shadow ${
                      isActive
                        ? "ring-4 ring-[#001484]/20"
                        : "group-hover:ring-4 group-hover:ring-[#001484]/15"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-Snap / Step-Animated Stacked Course Showcase (Matches PDF clipped second-card peek!) */}
        <div className="mx-auto mt-8 max-w-[964px] px-2 sm:px-4 lg:px-0">
          {/* Desktop Scroll-Snap Frame matching 366px card + 52px gap + 44px peek of next card */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="hidden md:block h-[462px] overflow-y-auto snap-y snap-mandatory no-scrollbar scroll-smooth"
          >
            <div className="flex flex-col gap-[52px] pb-[96px]">
              {COURSES.map((course, idx) => {
                const isNext = idx === activeIndex + 1;
                return (
                  <motion.article
                    key={course.step}
                    onClick={() => {
                      if (idx !== activeIndex) selectCourse(idx);
                    }}
                    initial={false}
                    animate={{
                      opacity: idx === activeIndex ? 1 : 0.94,
                      scale: idx === activeIndex ? 1 : 0.992,
                    }}
                    transition={{ duration: 0.35 }}
                    className={`snap-start group relative flex h-[366px] w-full shrink-0 overflow-hidden rounded-[22px] border border-transparent bg-[#202020] shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-all duration-300 hover:border-[#534C9F]/60 hover:shadow-[0_24px_48px_rgba(83,76,159,0.24)] ${
                      isNext ? "cursor-pointer" : ""
                    }`}
                  >
                    {/* Left Content */}
                    <div className="flex w-[48.5%] flex-col justify-between px-9 py-9 text-white">
                      <div>
                        <h3 className="text-[20px] font-bold leading-[1.34] text-white">
                          {course.title}
                        </h3>
                        <p className="mt-3.5 text-[15.5px] leading-[1.46] text-white/85">
                          {course.description}
                        </p>

                        <ul className="mt-5 space-y-2 text-[15px] text-white/90">
                          <li className="flex items-center gap-2.5">
                            <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
                            <span>{course.date}</span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                            <span>{course.time}</span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <User className="h-4 w-4 text-slate-400 shrink-0" />
                            <span>{course.instructor}</span>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onBookCounselling(course.title);
                          }}
                          className="group/btn inline-flex h-[34px] items-center justify-center gap-1.5 rounded-[6px] border border-[#4C64B8] px-4 text-[10.5px] font-medium text-white transition-all hover:border-[#E7E4F6] hover:bg-[#534C9F]/40 cursor-pointer"
                        >
                          <span>Book a Free Counselling</span>
                          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </button>
                      </div>
                    </div>

                    {/* Right Course Visual */}
                    <div className="relative h-full w-[51.5%] overflow-hidden bg-black">
                      <Image
                        src={course.image}
                        alt={course.imageAlt}
                        fill
                        loading="eager"
                        className="object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Mobile Responsive Active Card */}
          <div className="md:hidden">
            <motion.article
              key={COURSES[activeIndex].step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-[20px] bg-[#202020] text-white shadow-xl"
            >
              <div className="relative h-[220px] w-full">
                <Image
                  src={COURSES[activeIndex].image}
                  alt={COURSES[activeIndex].imageAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-blue-300">
                  Program {COURSES[activeIndex].step} / 06
                </span>
                <h3 className="mt-1 text-lg font-bold">
                  {COURSES[activeIndex].title}
                </h3>
                <p className="mt-2 text-sm text-white/85">
                  {COURSES[activeIndex].description}
                </p>
                <div className="mt-4 space-y-1.5 text-sm text-white/90">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span>{COURSES[activeIndex].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span>{COURSES[activeIndex].time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-400" />
                    <span>{COURSES[activeIndex].instructor}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onBookCounselling(COURSES[activeIndex].title)}
                  className="mt-5 rounded-[6px] border border-[#4C64B8] px-4 py-2 text-xs font-medium text-white hover:bg-[#4C64B8]/30"
                >
                  Book a Free Counselling
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </div>
  );
}
