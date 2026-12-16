"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { MENTORS, MentorItem } from "@/content/homepageData";

const MOBILE_CARD_WIDTH = 252;
const MOBILE_CARD_GAP = 64;
const MOBILE_STRIDE = MOBILE_CARD_WIDTH + MOBILE_CARD_GAP;

function MobileMentorCard({
  mentor,
  offsetPx,
}: {
  mentor: MentorItem;
  offsetPx: number;
}) {
  return (
    <article
      style={{
        width: MOBILE_CARD_WIDTH,
        left: `calc(50% - ${MOBILE_CARD_WIDTH / 2}px + ${offsetPx}px)`,
        background:
          "linear-gradient(180deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
      }}
      className="absolute top-0 h-[350px] overflow-hidden rounded-[22px] shadow-[0_14px_34px_rgba(49,45,99,0.24)]"
    >
      <Image
        src={mentor.image}
        alt={mentor.name}
        fill
        loading="eager"
        draggable={false}
        className="object-cover object-top pointer-events-none"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center px-3 pb-4 pt-20 text-center text-white"
        style={{
          background:
            "linear-gradient(180deg, rgba(49,45,99,0) 0%, rgba(22,19,51,0.92) 65%)",
        }}
      >
        <h3 className="text-[20px] font-bold">{mentor.name}</h3>
        <p className="text-sm text-[#E7E4F6]">{mentor.role}</p>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E7E4F6]/30 bg-[#534C9F]/45 px-3 py-1 text-xs">
          <Briefcase className="h-3.5 w-3.5" />
          <span>{mentor.experience}</span>
        </div>
        <p className="mt-2 text-xs text-[#E7E4F6]/90">
          Guided <strong className="text-white">{mentor.guided}</strong>
        </p>
      </div>
    </article>
  );
}

export default function MentorsSection() {
  // Default to Dr. Pallavi Bangare (index 2) centered initially
  const [centerIndex, setCenterIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const [leavingSlot, setLeavingSlot] = useState<{
    id: number;
    idx: number;
    baseOffset: number;
  } | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageRef = useRef<HTMLDivElement | null>(null);

  const desktopDragX = useMotionValue(0);
  const mobileDragX = useMotionValue(0);

  const dragStateRef = useRef<{
    variant: "desktop" | "mobile";
    pointerId: number;
    pointerType: string;
    startX: number;
    startY: number;
    startTime: number;
    baseOffset: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const didDragRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);
  const leavingIdRef = useRef(0);

  const inView = useInView(sectionRef, { amount: 0.1 });
  const count = MENTORS.length;

  const isMobileViewport = () =>
    typeof window !== "undefined" && window.innerWidth < 1024;

  const stepBy = useCallback(
    (delta: 1 | -1, fromManual = false) => {
      setLeavingSlot(null);
      setCenterIndex((prev) => (prev + delta + count) % count);
      if (fromManual) {
        setInteractionTick((t) => t + 1);
      }

      if (isMobileViewport()) {
        const current = mobileDragX.get();
        const nextStart = Math.max(
          -MOBILE_STRIDE * 1.6,
          Math.min(MOBILE_STRIDE * 1.6, current + delta * MOBILE_STRIDE)
        );
        mobileDragX.set(nextStart);
        animate(mobileDragX, 0, {
          type: "spring",
          stiffness: 280,
          damping: 28,
        });
      } else {
        mobileDragX.set(0);
      }
    },
    [count, mobileDragX]
  );

  const stepByRef = useRef(stepBy);
  useEffect(() => {
    stepByRef.current = stepBy;
  }, [stepBy]);

  useEffect(() => {
    if (isPaused || !inView) return;
    const timer = setInterval(() => {
      stepByRef.current(1, false);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, inView, interactionTick]);

  useEffect(() => {
    const attachWheel = (el: HTMLDivElement | null) => {
      if (!el) return () => {};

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
        if (Math.abs(wheelAccumRef.current) >= 35) {
          stepByRef.current(wheelAccumRef.current > 0 ? 1 : -1, true);
          wheelAccumRef.current = 0;
          lastWheelStepRef.current = now;
        }
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    };

    const cleanDesktop = attachWheel(desktopStageRef.current);
    const cleanMobile = attachWheel(mobileStageRef.current);
    return () => {
      cleanDesktop();
      cleanMobile();
    };
  }, []);

  const handlePrev = () => stepBy(-1, true);
  const handleNext = () => stepBy(1, true);

  const selectMentor = (targetIdx: number) => {
    if (targetIdx === centerIndex) {
      setInteractionTick((t) => t + 1);
      return;
    }

    const fwd = (targetIdx - centerIndex + count) % count;
    if (fwd === 1) {
      stepBy(1, true);
      return;
    }
    if (fwd === count - 1) {
      stepBy(-1, true);
      return;
    }

    const dir = fwd <= count / 2 ? 1 : -1;
    setInteractionTick((t) => t + 1);

    if (isMobileViewport()) {
      const jumpId = ++leavingIdRef.current;
      setLeavingSlot({
        id: jumpId,
        idx: centerIndex,
        baseOffset: -dir * MOBILE_STRIDE,
      });
      setCenterIndex(targetIdx);
      mobileDragX.set(dir * MOBILE_STRIDE);
      animate(mobileDragX, 0, {
        type: "spring",
        stiffness: 280,
        damping: 28,
        onComplete: () => {
          setLeavingSlot((prev) => (prev?.id === jumpId ? null : prev));
        },
      });
    } else {
      setLeavingSlot(null);
      setCenterIndex(targetIdx);
    }
  };

  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    variant: "desktop" | "mobile"
  ) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;

    const motionVal = variant === "mobile" ? mobileDragX : desktopDragX;
    motionVal.stop();
    didDragRef.current = false;
    dragStateRef.current = {
      variant,
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      baseOffset: motionVal.get(),
      axis: null,
    };
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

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
      if (state.variant === "mobile") {
        const clamped = Math.max(
          -MOBILE_STRIDE,
          Math.min(MOBILE_STRIDE, state.baseOffset + dx)
        );
        mobileDragX.set(clamped);
      } else {
        const clamped = Math.max(-140, Math.min(140, dx * 0.55));
        desktopDragX.set(clamped);
      }
    }
  };

  const finishDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    cancelled = false
  ) => {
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
      const shouldStep =
        !cancelled &&
        (Math.abs(dx) >= 36 || (Math.abs(dx) >= 18 && velocity > 0.35));

      if (shouldStep) {
        stepBy(dx < 0 ? 1 : -1, true);
      } else {
        const motionVal =
          state.variant === "mobile" ? mobileDragX : desktopDragX;
        animate(motionVal, 0, {
          type: "spring",
          stiffness: 320,
          damping: 28,
        });
      }

      if (state.variant === "desktop" && shouldStep) {
        animate(desktopDragX, 0, {
          type: "spring",
          stiffness: 320,
          damping: 28,
        });
      }

      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    }

    if (state.pointerType !== "mouse") {
      setIsPaused(false);
    }
  };

  // Arrange 3 visible mentors in slots [-1, 0, +1] so the active card stays centered
  const slots = [-1, 0, 1].map((offset) => {
    const idx = (centerIndex + offset + count) % count;
    return { offset, idx, mentor: MENTORS[idx] };
  });

  return (
    <section
      ref={sectionRef}
      id="mentors"
      className="relative overflow-hidden bg-[#F8F7FB] py-12 sm:py-16"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsPaused(false);
      }}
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

        {/* Desktop 3-Card Spotlight Carousel (supports touch swipe, mouse drag, and horizontal wheel/trackpad scroll) */}
        <div
          ref={desktopStageRef}
          style={{ touchAction: "pan-y" }}
          onPointerDown={(e) => handlePointerDown(e, "desktop")}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          onClickCapture={(e) => {
            if (didDragRef.current) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
          className="mt-9 hidden lg:flex items-center justify-center gap-4 xl:gap-6 select-none cursor-grab active:cursor-grabbing"
        >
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

          <motion.div
            style={{ x: desktopDragX }}
            className="flex items-center justify-center gap-4 xl:gap-[24px]"
          >
            {slots.map(({ offset, idx, mentor }) => {
              const isCenter = offset === 0;
              return (
                <motion.article
                  key={`${offset}-${mentor.id}`}
                  onClick={() => selectMentor(idx)}
                  initial={{ opacity: 0.65, scale: isCenter ? 0.94 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={!isCenter ? { y: -4, scale: 1.03 } : undefined}
                  className={`group relative overflow-hidden cursor-pointer ${
                    isCenter
                      ? "h-[364px] w-[272px] xl:w-[286px] rounded-[22px] border border-[#E7E4F6]/35 shadow-[0_22px_52px_rgba(49,45,99,0.36)]"
                      : "h-[272px] w-[210px] xl:w-[232px] rounded-[18px] bg-[#E7E4F6] border border-[#534C9F]/20 shadow-md"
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
                  {/* Mentor Portrait */}
                  <div className="relative h-full w-full">
                    <Image
                      src={mentor.image}
                      alt={mentor.name}
                      fill
                      loading="eager"
                      draggable={false}
                      className="object-cover object-top pointer-events-none transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Featured Center Card Overlay Details */}
                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end px-3 pb-4 pt-20 text-center text-white"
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
          </motion.div>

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

        {/* Tablet & Mobile Carousel (supports touch swipe, mouse drag, and horizontal wheel/trackpad scroll) */}
        <div className="mt-10 flex flex-col items-center lg:hidden">
          <div
            ref={mobileStageRef}
            style={{ touchAction: "pan-y" }}
            onPointerDown={(e) => handlePointerDown(e, "mobile")}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishDrag(e, false)}
            onPointerCancel={(e) => finishDrag(e, true)}
            onClickCapture={(e) => {
              if (didDragRef.current) {
                e.stopPropagation();
                e.preventDefault();
              }
            }}
            className="relative -mx-4 sm:mx-0 flex w-[calc(100%+2rem)] sm:w-full max-w-[360px] items-center justify-center select-none cursor-grab active:cursor-grabbing"
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous mentor"
              className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#312D63] bg-white/95 text-[#312D63] shadow-sm transition-colors hover:bg-[#312D63] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="relative w-full overflow-hidden py-12 -my-12">
              <motion.div
                style={{ x: mobileDragX }}
                className="relative h-[350px] w-full will-change-transform"
              >
                {slots.map(({ offset, mentor }) => (
                  <MobileMentorCard
                    key={mentor.id}
                    mentor={mentor}
                    offsetPx={offset * MOBILE_STRIDE}
                  />
                ))}
                {leavingSlot && (
                  <MobileMentorCard
                    key={`leaving-${MENTORS[leavingSlot.idx].id}`}
                    mentor={MENTORS[leavingSlot.idx]}
                    offsetPx={leavingSlot.baseOffset}
                  />
                )}
              </motion.div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next mentor"
              className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#312D63] bg-white/95 text-[#312D63] shadow-sm transition-colors hover:bg-[#312D63] hover:text-white cursor-pointer"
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
                onClick={() => selectMentor(idx)}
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
