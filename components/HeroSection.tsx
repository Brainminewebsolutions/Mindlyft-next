"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Download } from "lucide-react";
import { HERO_SLIDES } from "@/content/homepageData";

interface HeroSectionProps {
  onBookCounselling: () => void;
  onDownloadSyllabus: () => void;
}

export default function HeroSection({
  onBookCounselling,
  onDownloadSyllabus,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 14, y: ny * 10 });
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[slideIdx];

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      className="relative bg-white pt-1 pb-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setMouseOffset({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[54px]">
        <div className="relative">
          {/* Subtle Ambient Purple/Lavender Glow */}
          <div
            className="pointer-events-none absolute -inset-3 -z-10 rounded-[28px] opacity-45 blur-2xl"
            style={{
              background:
                "radial-gradient(circle at 22% 30%, rgba(83,76,159,0.28), rgba(231,228,246,0.35) 55%, transparent 80%)",
            }}
          />
          {/* Rounded Hero Card */}
          <div className="relative h-[520px] sm:h-[580px] lg:h-[613px] w-full overflow-hidden rounded-[20px] bg-black shadow-sm">
            {/* Background Carousel Image with Smooth Crossfade & Subtle Zoom */}
            <AnimatePresence initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{
                  opacity: 1,
                  scale: 1.02,
                  x: -mouseOffset.x,
                  y: -mouseOffset.y,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  priority
                  loading="eager"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Left-to-right dark gradient scrim matching Figma PDF */}
            <div
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  "linear-gradient(90deg, #000000 0%, #000000 22%, rgba(0,0,0,0.78) 42%, rgba(0,0,0,0.22) 72%, rgba(0,0,0,0.04) 100%)",
              }}
            />

            {/* Left Foreground Copy & CTA */}
            <div className="relative z-10 flex h-full flex-col justify-start pt-10 sm:justify-center sm:pt-0 px-6 sm:px-10 lg:px-[36px] max-w-[560px]">
              <motion.div
                key={current.id + "-text"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h1 className="text-[26px] sm:text-[32px] font-bold leading-[1.38] tracking-[-0.01em] text-white">
                  {current.headlineTop}
                  <br />
                  {current.headlineBottom}
                </h1>
                <p className="mt-4 max-w-[440px] text-[14.5px] sm:text-[16px] leading-[1.52] text-white/90 font-normal">
                  {current.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
                className="mt-6 sm:mt-8"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBookCounselling}
                  className="inline-flex items-center gap-2.5 sm:gap-3 rounded-[10px] border-[1.5px] border-white/95 bg-black/30 backdrop-blur-[2px] px-4 sm:px-6 py-2.5 sm:py-3.5 text-[15px] sm:text-[20px] font-normal text-white shadow-lg transition-all hover:bg-white hover:text-black hover:shadow-[0_12px_28px_rgba(83,76,159,0.35)] cursor-pointer"
                >
                  <Calendar className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px] stroke-[1.75]" />
                  <span>Book a Free Counselling</span>
                </motion.button>
              </motion.div>
            </div>

            {/* Bottom-right Carousel Prev / Next Arrows */}
            <div className="absolute bottom-[68px] sm:bottom-[86px] right-4 sm:right-[42px] z-20 flex items-center gap-3 sm:gap-4">
              <motion.button
                type="button"
                aria-label="Previous hero slide"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={handlePrev}
                className="flex h-[42px] w-[42px] sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" />
              </motion.button>
              <motion.button
                type="button"
                aria-label="Next hero slide"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleNext}
                className="flex h-[42px] w-[42px] sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-white text-black shadow-lg transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" />
              </motion.button>
            </div>
          </div>

          {/* Overlapping Bottom-Right "Download Syllabus" CTA with Thick White Cutout Border */}
          <motion.button
            type="button"
            onClick={onDownloadSyllabus}
            whileHover={{ y: -2, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className="absolute -bottom-[26px] right-0 z-30 inline-flex h-[76px] sm:h-[82px] items-center justify-center gap-3 rounded-[16px] border-[6px] border-white px-7 sm:px-9 text-[18px] sm:text-[21px] font-medium text-white shadow-[0_12px_28px_rgba(37,99,235,0.28)] cursor-pointer"
            style={{
              background:
                "linear-gradient(90deg, #896BCD 0%, #5863D3 48%, #0556CA 100%)",
            }}
          >
            <span>Download Syllabus</span>
            <Download className="h-5 w-5 sm:h-[22px] sm:w-[22px] stroke-[2]" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
