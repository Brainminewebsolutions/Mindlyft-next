"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { MENTORS } from "@/content/homepageData";

export default function MentorsSection() {
  // Default to Tushar Sharma (index 2) centered initially
  const [centerIndex, setCenterIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });

  const count = MENTORS.length;

  useEffect(() => {
    if (isPaused || !inView) return;
    const timer = setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % count);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, inView, count]);

  const handlePrev = () =>
    setCenterIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setCenterIndex((prev) => (prev + 1) % count);

  // Arrange the 5 mentors in slots [-2, -1, 0, +1, +2] around centerIndex
  const slots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (centerIndex + offset + count) % count;
    return { offset, idx, mentor: MENTORS[idx] };
  });

  return (
    <section
      ref={sectionRef}
      id="mentors"
      className="relative overflow-hidden bg-[#F8F7FB] py-12 sm:py-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top-left & Bottom-right Soft Lavender-Indigo Glows */}
      <div
        className="pointer-events-none absolute -left-28 -top-24 h-[460px] w-[460px] rounded-full opacity-90 blur-[105px]"
        style={{ backgroundColor: "#E7E4F6" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full opacity-30 blur-[110px]"
        style={{ backgroundColor: "#534C9F" }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-extrabold tracking-tight text-[#312D63]">
            Meet our Expert Mentors
          </h2>
          <p className="mx-auto mt-3.5 max-w-[1030px] text-[15.5px] sm:text-[18.7px] leading-[1.6] text-[#403A82]">
            Learn directly from experienced industry professionals who bring
            real-world knowledge, practical insights and personalized guidance
            to every learning journey.
          </p>
        </motion.div>

        {/* Desktop 5-Card Spotlight Carousel */}
        <div className="mt-9 hidden lg:flex items-center justify-center gap-4 xl:gap-6">
          <motion.button
            type="button"
            aria-label="Previous mentor"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={handlePrev}
            className="mr-2 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#312D63] bg-white/90 text-[#312D63] transition-colors hover:bg-[#312D63] hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 stroke-[2.2]" />
          </motion.button>

          <div className="flex items-center justify-center gap-4 xl:gap-[24px]">
            {slots.map(({ offset, idx, mentor }) => {
              const isCenter = offset === 0;
              return (
                <motion.article
                  key={`${offset}-${mentor.id}`}
                  onClick={() => setCenterIndex(idx)}
                  initial={{ opacity: 0.65, scale: isCenter ? 0.94 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={!isCenter ? { y: -4, scale: 1.03 } : undefined}
                  className={`relative overflow-hidden cursor-pointer ${
                    isCenter
                      ? "h-[364px] w-[262px] rounded-[22px] border border-[#E7E4F6]/35 shadow-[0_22px_52px_rgba(49,45,99,0.36)]"
                      : "h-[266px] w-[196px] xl:w-[207px] rounded-[18px] bg-[#E7E4F6] border border-[#534C9F]/20 shadow-md"
                  }`}
                  style={
                    isCenter
                      ? {
                          background:
                            "linear-gradient(180deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
                        }
                      : undefined
                  }
                >
                  {/* Mentor Cutout Portrait */}
                  <div
                    className={`relative h-full w-full ${
                      isCenter ? "pt-6" : "pt-5"
                    }`}
                  >
                    <Image
                      src={mentor.image}
                      alt={mentor.name}
                      fill
                      loading="eager"
                      className={`object-contain object-bottom ${
                        isCenter ? "px-1 pt-8" : "px-2 pt-5"
                      }`}
                    />
                  </div>

                  {/* Featured Center Card Overlay Details */}
                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end px-3 pb-4 pt-20 text-center text-white"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(49,45,99,0) 0%, rgba(30,27,68,0.82) 50%, rgba(22,19,51,0.95) 100%)",
                      }}
                    >
                      <h3 className="text-[20px] font-bold leading-snug text-white">
                        {mentor.name}
                      </h3>
                      <p className="mt-0.5 text-[14.5px] font-normal text-[#E7E4F6]">
                        {mentor.role}
                      </p>

                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E7E4F6]/30 bg-[#534C9F]/45 px-3 py-1 text-[13px] font-medium text-white backdrop-blur-sm">
                        <Briefcase className="h-3.5 w-3.5 text-[#E7E4F6]" />
                        <span>{mentor.experience}</span>
                      </div>

                      <div className="mt-2.5 text-[13.5px] leading-tight text-[#E7E4F6]/90">
                        <p>Guided</p>
                        <p className="font-bold text-white">{mentor.guided}</p>
                      </div>
                    </motion.div>
                  )}
                </motion.article>
              );
            })}
          </div>

          <motion.button
            type="button"
            aria-label="Next mentor"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleNext}
            className="ml-2 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#312D63] bg-white/90 text-[#312D63] transition-colors hover:bg-[#312D63] hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 stroke-[2.2]" />
          </motion.button>
        </div>

        {/* Tablet & Mobile Carousel */}
        <div className="mt-10 flex flex-col items-center lg:hidden">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous mentor"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#312D63] text-[#312D63]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <motion.article
              key={MENTORS[centerIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-[350px] w-[262px] overflow-hidden rounded-[22px] shadow-2xl"
              style={{
                background:
                  "linear-gradient(180deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
              }}
            >
              <Image
                src={MENTORS[centerIndex].image}
                alt={MENTORS[centerIndex].name}
                fill
                className="object-contain object-bottom px-1 pt-8"
              />
              <div
                className="absolute inset-x-0 bottom-0 flex flex-col items-center px-3 pb-4 pt-20 text-center text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(49,45,99,0) 0%, rgba(22,19,51,0.92) 65%)",
                }}
              >
                <h3 className="text-[20px] font-bold">
                  {MENTORS[centerIndex].name}
                </h3>
                <p className="text-sm text-[#E7E4F6]">
                  {MENTORS[centerIndex].role}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E7E4F6]/30 bg-[#534C9F]/45 px-3 py-1 text-xs">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{MENTORS[centerIndex].experience}</span>
                </div>
                <p className="mt-2 text-xs text-[#E7E4F6]/90">
                  Guided{" "}
                  <strong className="text-white">
                    {MENTORS[centerIndex].guided}
                  </strong>
                </p>
              </div>
            </motion.article>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next mentor"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#312D63] text-[#312D63]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auto-scroll Indicator Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {MENTORS.map((m, idx) => {
            const isActive = idx === centerIndex;
            return (
              <button
                key={m.id}
                type="button"
                aria-label={`Focus mentor ${m.name}`}
                onClick={() => setCenterIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-7 bg-[#534C9F]"
                    : "w-2.5 bg-[#534C9F]/30 hover:bg-[#403A82]/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
