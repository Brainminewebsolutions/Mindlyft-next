"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LAB_SLIDES } from "@/content/homepageData";

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragX = useMotionValue(0);
  const dragStateRef = useRef<{
    pointerId: number;
    pointerType: string;
    startX: number;
    startY: number;
    startTime: number;
    axis: "x" | "y" | null;
    lastDx: number;
  } | null>(null);
  const didDragRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);
  const inView = useInView(sectionRef, { amount: 0.1 });

  const count = LAB_SLIDES.length;
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  useEffect(() => {
    if (isPaused || !inView) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, inView, count]);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const onWheel = (e: WheelEvent) => {
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (horizontalDelta === 0) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelStepRef.current < 320) {
        wheelAccumRef.current = 0;
        return;
      }

      wheelAccumRef.current += horizontalDelta;
      if (Math.abs(wheelAccumRef.current) >= 40) {
        if (wheelAccumRef.current > 0) {
          setActiveIndex((prev) => (prev + 1) % count);
        } else {
          setActiveIndex((prev) => (prev - 1 + count) % count);
        }
        wheelAccumRef.current = 0;
        lastWheelStepRef.current = now;
      }
    };

    stageEl.addEventListener("wheel", onWheel, { passive: false });
    return () => stageEl.removeEventListener("wheel", onWheel);
  }, [count]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;

    didDragRef.current = false;
    dragStateRef.current = {
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      axis: null,
      lastDx: 0,
    };
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    state.lastDx = dx;

    if (!state.axis && Math.hypot(dx, dy) > 8) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        state.axis = "x";
        didDragRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      } else {
        state.axis = "y";
      }
    }

    if (state.axis === "x") {
      const clamped = Math.max(-180, Math.min(180, dx * 0.65));
      dragX.set(clamped);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    dragStateRef.current = null;

    if (state.axis === "x") {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if pointer capture was already released
      }

      const dx = cancelled ? 0 : e.clientX - state.startX;
      const elapsed = Math.max(1, performance.now() - state.startTime);
      const velocity = Math.abs(dx) / elapsed;
      const shouldStep = !cancelled && (Math.abs(dx) >= 36 || (Math.abs(dx) >= 18 && velocity > 0.35));

      if (shouldStep) {
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }

      animate(dragX, 0, {
        type: "spring",
        stiffness: 320,
        damping: 28,
      });

      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }

    if (state.pointerType !== "mouse") {
      setIsPaused(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden py-12 sm:py-16 text-white"
      style={{
        background:
          "radial-gradient(54rem 34rem at 50% 60%, rgba(83, 76, 159, 0.34), transparent 72%), linear-gradient(180deg, #171436 0%, #24204E 55%, #312D63 100%)",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Atmospheric Horizon Background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/experience-bg.jpg"
          alt=""
          fill
          className="object-cover object-bottom opacity-45 mix-blend-screen"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-bold tracking-tight">
            <span className="text-[#F8F7FB]">Experience </span>
            <span className="text-[#E7E4F6]">The MindLyft</span>
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[18.7px] text-[#E7E4F6]/90">
            Experience the Kalam Lab, Cybersecurity War Room &amp; Center
          </p>
        </motion.div>

        {/* 3D Coverflow Stage (supports touch swipe, mouse drag, and horizontal wheel/trackpad scroll) */}
        <div
          ref={stageRef}
          style={{ touchAction: "pan-y" }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          onClickCapture={(e) => {
            if (didDragRef.current) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
          className="relative mx-auto mt-8 flex h-[280px] sm:h-[400px] lg:h-[444px] max-w-[1280px] items-center justify-center select-none cursor-grab active:cursor-grabbing"
        >
          <motion.div
            style={{ x: dragX }}
            className="relative flex h-full w-full items-center justify-center"
          >
            {LAB_SLIDES.map((slide, idx) => {
              const isCenter = idx === activeIndex;
              const isLeft = idx === prevIndex;
              const isRight = idx === nextIndex;

              let xPercent = "0%";
              let scale = 1;
              let zIndex = 20;
              let opacity = 1;

              if (isLeft) {
                xPercent = "-38%";
                scale = 0.84;
                zIndex = 10;
                opacity = 0.58;
              } else if (isRight) {
                xPercent = "38%";
                scale = 0.84;
                zIndex = 10;
                opacity = 0.58;
              } else if (!isCenter) {
                xPercent = "0%";
                scale = 0.72;
                zIndex = 0;
                opacity = 0;
              }

              return (
                <motion.div
                  key={slide.id}
                  onClick={() => {
                    if (isLeft) handlePrev();
                    if (isRight) handleNext();
                  }}
                  animate={{
                    x: xPercent,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 210,
                    damping: 26,
                  }}
                  style={{
                    zIndex,
                    pointerEvents: isCenter || isLeft || isRight ? "auto" : "none",
                  }}
                  className={`group absolute w-[84%] sm:w-[68%] lg:w-[776px] h-[250px] sm:h-[380px] lg:h-[434px] overflow-hidden rounded-[20px] ${
                    isCenter
                      ? "border-2 border-[#E7E4F6]/90 shadow-[0_26px_70px_rgba(22,19,51,0.92)]"
                      : "cursor-pointer border border-[#E7E4F6]/20 shadow-2xl"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    loading="eager"
                    draggable={false}
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {!isCenter && (
                    <div className="absolute inset-0 bg-[#171436]/45 transition-opacity hover:bg-[#171436]/25" />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09081B]/80 via-transparent to-transparent" />
                  <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/25 bg-[#09081B]/65 px-3.5 py-1.5 text-[12px] font-bold text-white backdrop-blur-sm sm:bottom-5 sm:left-5 sm:text-[14px]">
                    {slide.title}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Left & Right Circular Navigation Arrows on Center Card Edges */}
          <div className="pointer-events-none absolute inset-0 z-30 mx-auto flex max-w-[830px] items-center justify-between px-1 sm:px-0">
            <motion.button
              type="button"
              aria-label="Previous lab view"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handlePrev}
              className="pointer-events-auto flex h-[44px] w-[44px] sm:h-[56px] sm:w-[56px] items-center justify-center rounded-full bg-[#F8F7FB] text-[#312D63] shadow-xl transition-colors hover:bg-[#E7E4F6] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2]" />
            </motion.button>

            <motion.button
              type="button"
              aria-label="Next lab view"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleNext}
              className="pointer-events-auto flex h-[44px] w-[44px] sm:h-[56px] sm:w-[56px] items-center justify-center rounded-full bg-[#F8F7FB] text-[#312D63] shadow-xl transition-colors hover:bg-[#E7E4F6] cursor-pointer"
            >
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2]" />
            </motion.button>
          </div>
        </div>

        {/* Auto-scroll Slide Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {LAB_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`View lab slide: ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-8 bg-[#E7E4F6]"
                    : "w-2.5 bg-[#534C9F]/60 hover:bg-[#E7E4F6]/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
