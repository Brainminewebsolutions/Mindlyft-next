"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { User } from "lucide-react";
import { COURSES } from "@/content/homepageData";

interface CoursesSectionProps {
  onBookCounselling: (courseTitle?: string) => void;
  belowStickyContent?: React.ReactNode;
}

const CARD_HEIGHT = 366;
const CARD_GAP = 40;
const STEP_STRIDE = CARD_HEIGHT + CARD_GAP;
const DOT_POSITIONS = [8, 36, 64, 92];

const SCROLL_INPUT = [0.0, 0.14, 0.3, 0.44, 0.6, 0.74, 0.9, 1.0];
const SCROLL_STEP_OUTPUT = [0, 0, 1, 1, 2, 2, 3, 3];
const REST_PROGRESS_AT_STEP = [0.05, 0.36, 0.66, 0.95];

export default function CoursesSection({
  onBookCounselling,
  belowStickyContent,
}: CoursesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobilePaused, setMobilePaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const wasDesktopRef = useRef<boolean | null>(null);
  const mobileSwipeRef = useRef<{
    startX: number;
    startY: number;
    axis: "x" | "y" | null;
    didSwipe: boolean;
  } | null>(null);
  const isRunwayInView = useInView(runwayRef, { amount: 0.15 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const syncViewport = () => {
      const nextIsDesktop = mq.matches;
      if (wasDesktopRef.current === true && !nextIsDesktop) {
        setActiveIndex(0);
        setMobilePaused(false);
      }
      wasDesktopRef.current = nextIsDesktop;
      setIsDesktop(nextIsDesktop);
    };
    syncViewport();
    mq.addEventListener("change", syncViewport);
    return () => mq.removeEventListener("change", syncViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothStep = useTransform(
    scrollYProgress,
    SCROLL_INPUT,
    SCROLL_STEP_OUTPUT,
    { clamp: true }
  );

  const animatedStep = useSpring(smoothStep, {
    stiffness: 110,
    damping: 24,
    mass: 0.7,
  });
  const trackY = useTransform(animatedStep, (val) => -val * STEP_STRIDE);

  const progressWidth = useTransform(
    animatedStep,
    [0, 1, 2, 3],
    [
      `${DOT_POSITIONS[1]}%`,
      `${DOT_POSITIONS[2]}%`,
      `${DOT_POSITIONS[3]}%`,
      "100%",
    ]
  );

  useMotionValueEvent(animatedStep, "change", (latest) => {
    // Only sync scroll-driven stepping on md+ where the sticky runway is active
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    const rounded = Math.min(
      COURSES.length - 1,
      Math.max(0, Math.round(latest))
    );
    setActiveIndex((prev) => (prev !== rounded ? rounded : prev));
  });

  // Mobile auto-cycle starts from 01 once the section enters view, unless paused
  useEffect(() => {
    if (isDesktop || mobilePaused || !isRunwayInView) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COURSES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isDesktop, mobilePaused, isRunwayInView]);

  const selectCourse = (idx: number) => {
    setActiveIndex(idx);
    const runway = runwayRef.current;
    if (!runway || typeof window === "undefined") return;
    if (window.innerWidth >= 768) {
      const rect = runway.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollableDistance = runway.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetProgress = REST_PROGRESS_AT_STEP[idx] ?? 0;
        window.scrollTo({
          top: runwayTop + scrollableDistance * targetProgress,
          behavior: "smooth",
        });
      }
    } else {
      setMobilePaused(true);
    }
  };

  const handleMobilePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    mobileSwipeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      axis: null,
      didSwipe: false,
    };
  };

  const handleMobilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = mobileSwipeRef.current;
    if (!state) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.axis && Math.hypot(dx, dy) > 8) {
      state.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (state.axis === "x") {
        state.didSwipe = true;
      }
    }
  };

  const handleMobilePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = mobileSwipeRef.current;
    mobileSwipeRef.current = null;
    if (!state || state.axis !== "x") return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) >= 40) {
      setMobilePaused(true);
      setActiveIndex((prev) =>
        dx < 0
          ? (prev + 1) % COURSES.length
          : (prev - 1 + COURSES.length) % COURSES.length
      );
    }
  };

  return (
    <section id="courses" className="relative pt-10 pb-0">
      {/* Heading Block scrolls naturally ABOVE the pinned number line */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center px-2"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-extrabold tracking-tight text-[#312D63]">
            OUR AI COURSES IN PUNE
          </h2>
          <p className="mt-2 text-[19px] sm:text-[24.9px] font-normal text-[#403A82]">
            Expert-led course designed to take you from fundamentals to mastery.
          </p>
          <p className="mx-auto mt-2.5 max-w-[610px] text-[15.5px] sm:text-[18.7px] leading-[1.55] text-[#312D63]/85">
            4 signature programs spanning foundations to advanced specialisations,
            available in offline, online and hybrid formats.
          </p>

          {/* 3 Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onBookCounselling()}
              className="cta-gradient h-[48px] min-w-[192px] rounded-[8px] px-6 text-[14px] font-semibold shadow-[0_10px_24px_rgba(83,76,159,0.28)] transition-all hover:brightness-110 cursor-pointer"
            >
              Book Free Counselling
            </motion.button>

            <motion.a
              href="https://wa.me/919960820303"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-[48px] min-w-[180px] items-center justify-center rounded-[8px] border border-[#403A82]/55 bg-[#F8F7FB]/90 px-7 text-[14px] font-semibold text-[#312D63] transition-colors hover:bg-white hover:border-[#534C9F]"
            >
              WhatsApp Us
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-[48px] min-w-[208px] items-center justify-center rounded-[8px] border border-[#403A82]/55 bg-[#F8F7FB]/90 px-6 text-[14px] font-semibold text-[#312D63] transition-colors hover:bg-white hover:border-[#534C9F]"
            >
              Visit Us in Akurdi, Pune
            </motion.a>
          </div>

          <h3 className="mt-10 text-center text-[24px] sm:text-[32px] lg:text-[36px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]">
            MindLyft AI{" "}
            <span className="text-[#534C9F]">Signature Courses</span>
          </h3>
        </motion.div>
      </div>

      {/* Sticky Runway starts AT the 01-06 number line and keeps the next section visible below */}
      <div ref={runwayRef} className="relative mt-4 md:mt-5 md:h-[220vh]">
        <div className="md:sticky md:top-[74px] md:pt-3 md:pb-2">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-1">
            {/* 01 - 07 Interactive Progress Timeline */}
            <div className="relative mx-auto w-full max-w-[1440px]">
              <div className="relative pt-6 pb-1 w-full select-none">
                <div className="relative h-[28px] w-full">
                  {/* Background full-width track line vertically centered on the dots */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#534C9F]/25" />

                  {/* Desktop Continuous Scroll-Driven Progress Line */}
                  <motion.div
                    className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-r-full"
                    style={{
                      width: progressWidth,
                      background:
                        "linear-gradient(90deg, #312D63 0%, #403A82 55%, #534C9F 100%)",
                    }}
                  />

                  {/* Mobile Step Progress Line */}
                  <motion.div
                    className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 h-[3px] bg-[#403A82]"
                    animate={{
                      width: `${
                        activeIndex < COURSES.length - 1
                          ? DOT_POSITIONS[activeIndex + 1]
                          : 100
                      }%`,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                  />

                  {/* Step Dots & Labels */}
                  {COURSES.map((course, idx) => {
                    const leftPct = DOT_POSITIONS[idx];
                    const isActive = idx === activeIndex;
                    const isCompleted = idx <= activeIndex;

                    return (
                      <button
                        key={course.step}
                        type="button"
                        onClick={() => selectCourse(idx)}
                        aria-label={`Select course ${course.step}: ${course.title}`}
                        style={{ left: `${leftPct}%` }}
                        className="group absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer touch-manipulation focus:outline-none"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -inset-x-3 -top-8 -bottom-3"
                        />
                        <span
                          className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] sm:text-[17px] leading-none transition-colors ${
                            isActive
                              ? "font-semibold text-[#312D63]"
                              : isCompleted
                                ? "font-medium text-[#403A82]"
                                : "font-normal text-[#312D63]/65"
                          }`}
                        >
                          {course.step}
                        </span>
                        <motion.span
                          animate={{
                            scale: isActive ? 1.15 : 1,
                            backgroundColor: isCompleted ? "#403A82" : "#B8B3DC",
                          }}
                          transition={{ type: "spring", stiffness: 300, damping: 24 }}
                          className={`block h-[20px] w-[20px] sm:h-[26px] sm:w-[26px] rounded-full shadow-sm transition-shadow ${
                            isActive
                              ? "ring-4 ring-[#534C9F]/25"
                              : "group-hover:ring-4 group-hover:ring-[#534C9F]/15"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full-Size Single-Card Window (366px exact height — ZERO half-cut overhanging card!) */}
            <div className="mx-auto mt-3 md:mt-4 max-w-[964px] px-2 sm:px-4 lg:px-0">
              <div className="hidden md:block relative h-[366px] overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(49,45,99,0.2)]">
                <motion.div
                  style={{ y: trackY }}
                  className="flex flex-col gap-[40px] will-change-transform"
                >
                  {COURSES.map((course, idx) => (
                    <article
                      key={course.step}
                      onClick={() => {
                        if (idx !== activeIndex) selectCourse(idx);
                      }}
                      className={`relative flex h-[366px] w-full shrink-0 overflow-hidden rounded-[22px] border border-[#534C9F]/35 ${
                        idx !== activeIndex ? "cursor-pointer" : ""
                      }`}
                      style={{
                        background:
                          "linear-gradient(135deg, #252150 0%, #312D63 55%, #403A82 100%)",
                      }}
                    >
                      {/* Left Content — Original Card Size & Typography */}
                      <div className="flex w-[48.5%] flex-col justify-center gap-5 px-6 py-7 lg:px-9 lg:py-9 text-white">
                        <div>
                          <h3 className="text-[19px] lg:text-[20px] font-bold leading-[1.34] text-white">
                            {course.title}
                          </h3>
                          <p className="mt-3 lg:mt-3.5 text-[14.5px] lg:text-[15.5px] leading-[1.46] text-[#E7E4F6]/90">
                            {course.description}
                          </p>

                          <ul className="mt-4 lg:mt-5 space-y-2 text-[14px] lg:text-[15px] text-[#F8F7FB]/90">
                            {course.instructor && (
                              <li className="flex items-center gap-2.5">
                                <User className="h-4 w-4 text-[#E7E4F6]/75 shrink-0" />
                                <span>{course.instructor}</span>
                              </li>
                            )}
                            {course.price && (
                              <li className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-white">
                                  {course.price}
                                </span>
                                {course.offerBadge && (
                                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#1D1A42]">
                                    ({course.offerBadge})
                                  </span>
                                )}
                              </li>
                            )}
                          </ul>
                        </div>

                        <div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onBookCounselling(course.title);
                            }}
                            className="cta-gradient inline-flex h-[34px] items-center justify-center rounded-[6px] border border-[#E7E4F6]/45 px-4 text-[10.5px] font-medium transition-colors cursor-pointer"
                          >
                            Book a Free Counselling
                          </button>
                        </div>
                      </div>

                      {/* Right Course Visual */}
                      <div className="relative h-full w-[51.5%] overflow-hidden bg-[#1D1A42]">
                        <Image
                          src={course.image}
                          alt={course.imageAlt}
                          fill
                          loading="eager"
                          draggable={false}
                          className="object-cover object-center transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </article>
                  ))}
                </motion.div>
              </div>

              {/* Mobile Responsive Active Card */}
              <div
                className="md:hidden select-none"
                style={{ touchAction: "pan-y" }}
                onMouseEnter={() => setMobilePaused(true)}
                onMouseLeave={() => setMobilePaused(false)}
                onTouchStart={() => setMobilePaused(true)}
                onPointerDown={handleMobilePointerDown}
                onPointerMove={handleMobilePointerMove}
                onPointerUp={handleMobilePointerUp}
                onPointerCancel={() => {
                  mobileSwipeRef.current = null;
                }}
              >
                <motion.article
                  key={COURSES[activeIndex].step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden rounded-[20px] border border-[#534C9F]/30 text-white shadow-xl"
                  style={{
                    background:
                      "linear-gradient(145deg, #252150 0%, #312D63 55%, #403A82 100%)",
                  }}
                >
                  <div className="relative h-[220px] w-full">
                    <Image
                      src={COURSES[activeIndex].image}
                      alt={COURSES[activeIndex].imageAlt}
                      fill
                      draggable={false}
                      className="object-cover pointer-events-none"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-[#E7E4F6]">
                      Program {COURSES[activeIndex].step} / 04
                    </span>
                    <h3 className="mt-1 text-lg font-bold">
                      {COURSES[activeIndex].title}
                    </h3>
                    <p className="mt-2 text-sm text-[#E7E4F6]/90">
                      {COURSES[activeIndex].description}
                    </p>
                    <div className="mt-4 space-y-1.5 text-sm text-[#F8F7FB]/90">
                      {COURSES[activeIndex].instructor && (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-[#E7E4F6]/75" />
                          <span>{COURSES[activeIndex].instructor}</span>
                        </div>
                      )}
                      {COURSES[activeIndex].price && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">
                            {COURSES[activeIndex].price}
                          </span>
                          {COURSES[activeIndex].offerBadge && (
                            <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#1D1A42]">
                              ({COURSES[activeIndex].offerBadge})
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onBookCounselling(COURSES[activeIndex].title)
                      }
                      className="cta-gradient mt-5 rounded-[6px] border border-[#E7E4F6]/45 px-4 py-2 text-xs font-medium"
                    >
                      Book a Free Counselling
                    </button>
                  </div>
                </motion.article>
              </div>
            </div>
          </div>

          {belowStickyContent}
        </div>
      </div>
    </section>
  );
}
