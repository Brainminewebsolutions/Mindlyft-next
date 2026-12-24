"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/content/homepageData";

const CARD_STRIDE = 586; // 538px card + 48px gap on sm+

export default function TestimonialsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const floatScrollRef = useRef(0);
  const manualPauseUntilRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const inView = useInView(sectionRef, { amount: 0.15 });

  // Sync activeSlide indicator from current scrollLeft
  const syncActiveFromScroll = useCallback((scrollLeft: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    const normalized = ((scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const stepSize = halfWidth / TESTIMONIALS.length;
    const idx = Math.round(normalized / stepSize) % TESTIMONIALS.length;
    setActiveSlide(idx);
  }, []);

  // Continuous smooth auto-scroll with sub-pixel accumulator & seamless loop wrap
  useEffect(() => {
    if (!inView || isHovered || isDragging) return;
    const el = scrollRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    floatScrollRef.current = el.scrollLeft;
    let lastTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      if (now >= manualPauseUntilRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          floatScrollRef.current += 44 * dt;
          if (floatScrollRef.current >= halfWidth) {
            floatScrollRef.current -= halfWidth;
          }
          el.scrollLeft = floatScrollRef.current;
        }
      } else {
        floatScrollRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, isHovered, isDragging]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
      floatScrollRef.current = el.scrollLeft;
    }
    syncActiveFromScroll(el.scrollLeft);
  };

  const scrollToSlide = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const stepSize = halfWidth > 0 ? halfWidth / TESTIMONIALS.length : CARD_STRIDE;
    const targetLeft = idx * stepSize;
    manualPauseUntilRef.current = performance.now() + 2600;
    floatScrollRef.current = targetLeft;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
    setActiveSlide(idx);
  };

  const handleStep = (delta: number) => {
    const nextIdx = (activeSlide + delta + TESTIMONIALS.length) % TESTIMONIALS.length;
    scrollToSlide(nextIdx);
  };

  // Mouse click-and-drag scrolling
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || !dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 5) {
      dragStateRef.current.moved = true;
    }
    let nextLeft = dragStateRef.current.startScrollLeft - dx;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0) {
      if (nextLeft < 0) nextLeft += halfWidth;
      if (nextLeft >= halfWidth) nextLeft -= halfWidth;
    }
    el.scrollLeft = nextLeft;
    floatScrollRef.current = nextLeft;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    manualPauseUntilRef.current = performance.now() + 1800;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    // Allow horizontal trackpad scroll or Shift + vertical wheel on mouse
    if (Math.abs(e.deltaX) > 0) {
      manualPauseUntilRef.current = performance.now() + 2000;
      return;
    }
    if (e.shiftKey && Math.abs(e.deltaY) > 0) {
      e.preventDefault();
      manualPauseUntilRef.current = performance.now() + 2000;
      el.scrollLeft += e.deltaY;
      floatScrollRef.current = el.scrollLeft;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden py-12 sm:py-16 text-white"
      style={{
        background:
          "radial-gradient(50rem 32rem at 50% 20%, rgba(83, 76, 159, 0.28), transparent 70%), linear-gradient(180deg, #171436 0%, #201C4A 50%, #171436 100%)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        endDrag();
      }}
    >
      {/* 3D Dotted Wave Particle Texture Background */}
      <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-screen">
        <Image
          src="/images/testimonials-dots-bg.webp"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Subtle radial edge vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(49,45,99,0.08) 35%, rgba(22,19,51,0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="px-4 text-center"
        >
          <h2
            className="text-[32px] sm:text-[39.5px] font-extrabold tracking-wide bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #F8F7FB 0%, #E7E4F6 45%, #8D85D6 100%)",
            }}
          >
            TESTIMONIALS
          </h2>
          <p className="mt-1.5 text-[20px] sm:text-[24.9px] font-normal text-[#F8F7FB]">
            What our Students Say About Us
          </p>
          <p className="mt-2.5 text-[15px] sm:text-[18.7px] text-[#E7E4F6]/85">
            Real stories from real people who transformed their careers with
            MindLyft AI.
          </p>
        </motion.div>

        {/* Manual Prev / Next Arrow Controls */}
        <div className="mt-4 flex items-center justify-center gap-3 px-4 sm:justify-end sm:px-10">
          <button
            type="button"
            aria-label="Scroll testimonials left"
            onClick={() => handleStep(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E4F6]/30 bg-[#312D63]/75 text-[#F8F7FB] transition-colors hover:border-[#E7E4F6] hover:bg-[#534C9F] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 stroke-[2.2]" />
          </button>
          <button
            type="button"
            aria-label="Scroll testimonials right"
            onClick={() => handleStep(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E4F6]/30 bg-[#312D63]/75 text-[#F8F7FB] transition-colors hover:border-[#E7E4F6] hover:bg-[#534C9F] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 stroke-[2.2]" />
          </button>
        </div>

        {/* Auto + Manual Mouse-Scrollable Horizontal Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          className={`mt-6 overflow-x-auto no-scrollbar select-none pl-4 sm:pl-10 lg:pl-[120px] pr-8 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <div className="flex w-max gap-8 sm:gap-[48px]">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, index) => (
              <article
                key={`${item.id}-${index}`}
                onClick={() => {
                  if (!dragStateRef.current.moved) {
                    scrollToSlide(index % TESTIMONIALS.length);
                  }
                }}
                className="flex w-[320px] sm:w-[538px] shrink-0 flex-col sm:flex-row items-center gap-6 rounded-[20px] border border-[#E7E4F6]/10 bg-[#312D63]/35 p-4 sm:p-5 backdrop-blur-xs transition-colors hover:border-[#534C9F]/60 group"
              >
                {/* Rounded Portrait Card */}
                <div
                  className="relative h-[280px] w-full sm:h-[310px] sm:w-[270px] shrink-0 overflow-hidden rounded-[16px] shadow-xl transition-transform duration-300 group-hover:scale-[1.02]"
                  style={{ background: item.backdrop }}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    draggable={false}
                    loading="eager"
                    className="object-cover object-top scale-[1.08] pointer-events-none transition-transform duration-500 group-hover:scale-[1.12]"
                  />
                </div>

                {/* Quote & Rating Details */}
                <div className="flex flex-col justify-center text-left pr-2">
                  <h3 className="text-[21.9px] font-bold text-[#E7E4F6]">
                    {item.name}
                  </h3>
                  {item.role && (
                    <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-wider text-[#B9B2F3]">
                      {item.role}
                    </p>
                  )}
                  <p className="mt-3 text-[12.5px] leading-[1.64] text-[#F8F7FB]/90">
                    {item.quote}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-[#FFA411]">
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3.5 w-3.5 fill-[#FFA411] text-[#FFA411]"
                        />
                      ))}
                    </div>
                    <span className="text-[12px] font-semibold text-white">
                      {item.rating}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Progress Bar Segments */}
        <div className="mt-7 flex items-center justify-center gap-2 px-4 sm:px-10">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}: ${item.name}`}
                onClick={() => scrollToSlide(idx)}
                className="relative h-[4px] flex-1 max-w-[162px] rounded-full bg-[#403A82]/70 overflow-hidden cursor-pointer transition-opacity hover:opacity-90"
              >
                {isActive && (
                  <motion.span
                    layoutId="testimonial-progress-active"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #534C9F 0%, #E7E4F6 100%)",
                    }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
