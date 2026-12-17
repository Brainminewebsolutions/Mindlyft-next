"use client";

import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useInView } from "framer-motion";

export interface AutoManualRailHandle {
  scrollBy: (deltaPx: number) => void;
}

interface AutoManualRailProps {
  children: React.ReactNode;
  loop?: boolean;
  speed?: number;
  direction?: "left" | "right";
  paused?: boolean;
  className?: string;
  trackClassName?: string;
  ariaLabel?: string;
  ref?: React.Ref<AutoManualRailHandle>;
}

/**
 * Shared horizontal rail combining continuous requestAnimationFrame auto-scroll
 * with reliable manual hand swipe (native touch), mouse click-and-drag (window-bound),
 * and horizontal/Shift+wheel scrolling.
 */
export default function AutoManualRail({
  children,
  loop = true,
  speed = 40,
  direction = "left",
  paused = false,
  className = "",
  trackClassName = "flex items-stretch gap-5",
  ariaLabel,
  ref,
}: AutoManualRailProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstCopyRef = useRef<HTMLDivElement | null>(null);
  const secondCopyRef = useRef<HTMLDivElement | null>(null);

  const floatScrollRef = useRef(0);
  const lastWrittenScrollLeftRef = useRef<number | null>(null);
  const manualPauseUntilRef = useRef(0);
  const reverseDirRef = useRef(1);
  const touchReleaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const inView = useInView(containerRef, { amount: "some" });

  const getLoopPeriod = useCallback(() => {
    const el = containerRef.current;
    if (!el || !loop) return 0;
    if (firstCopyRef.current && secondCopyRef.current) {
      const period =
        secondCopyRef.current.offsetLeft - firstCopyRef.current.offsetLeft;
      if (period > 0) return period;
    }
    return el.scrollWidth / 2;
  }, [loop]);

  useImperativeHandle(ref, () => ({
    scrollBy: (deltaPx: number) => {
      const el = containerRef.current;
      if (!el) return;
      manualPauseUntilRef.current = performance.now() + 2600;
      lastWrittenScrollLeftRef.current = null;
      const period = getLoopPeriod();
      if (loop && period > 0 && el.scrollLeft + deltaPx < 0) {
        el.scrollLeft += period;
      } else if (loop && period > 0 && el.scrollLeft + deltaPx >= period) {
        el.scrollLeft -= period;
      }
      el.scrollBy({ left: deltaPx, behavior: "smooth" });
      floatScrollRef.current = el.scrollLeft;
    },
  }));

  // Initialize starting position only when loop/direction changes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (loop && direction === "right") {
      const period = getLoopPeriod();
      if (period > 0) {
        const startPos = period * 0.5;
        el.scrollLeft = startPos;
        lastWrittenScrollLeftRef.current = el.scrollLeft;
        floatScrollRef.current = startPos;
      }
    } else {
      el.scrollLeft = 0;
      lastWrittenScrollLeftRef.current = 0;
      floatScrollRef.current = 0;
    }
    reverseDirRef.current = 1;
  }, [loop, direction, getLoopPeriod]);

  // Window-bound mouse drag listeners so dragging never drops if cursor leaves container
  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      const state = dragRef.current;
      if (!el || !state.active) return;

      const dx = e.clientX - state.startX;
      if (Math.abs(dx) > 5) {
        state.moved = true;
      }

      let nextLeft = state.startScrollLeft - dx;
      const period = getLoopPeriod();
      if (loop && period > 0) {
        while (nextLeft < 0) nextLeft += period;
        while (nextLeft >= period) nextLeft -= period;
      }
      el.scrollLeft = nextLeft;
      floatScrollRef.current = el.scrollLeft;
    };

    const handleWindowMouseUp = () => {
      const state = dragRef.current;
      if (!state.active) return;
      state.active = false;
      setIsDragging(false);
      manualPauseUntilRef.current = performance.now() + 2200;

      if (containerRef.current) {
        floatScrollRef.current = containerRef.current.scrollLeft;
      }
      if (state.moved) {
        window.setTimeout(() => {
          dragRef.current.moved = false;
        }, 0);
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, [isDragging, loop, getLoopPeriod]);

  useEffect(() => {
    return () => {
      if (touchReleaseTimerRef.current) {
        clearTimeout(touchReleaseTimerRef.current);
      }
    };
  }, []);

  // Continuous auto-scroll loop when in view and not manually controlled
  useEffect(() => {
    if (!inView || isHovered || isDragging || isTouching || paused) return;
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    floatScrollRef.current = el.scrollLeft;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 4 && now >= manualPauseUntilRef.current) {
        if (loop) {
          const period = getLoopPeriod();
          if (period > 0) {
            if (direction === "left") {
              floatScrollRef.current += speed * dt;
              if (floatScrollRef.current >= period) {
                floatScrollRef.current -= period;
              }
            } else {
              floatScrollRef.current -= speed * dt;
              if (floatScrollRef.current <= 0) {
                floatScrollRef.current += period;
              }
            }
            el.scrollLeft = floatScrollRef.current;
            lastWrittenScrollLeftRef.current = el.scrollLeft;
          }
        } else {
          floatScrollRef.current += speed * dt * reverseDirRef.current;
          if (floatScrollRef.current >= maxScroll) {
            floatScrollRef.current = maxScroll;
            reverseDirRef.current = -1;
          } else if (floatScrollRef.current <= 0) {
            floatScrollRef.current = 0;
            reverseDirRef.current = 1;
          }
          el.scrollLeft = floatScrollRef.current;
          lastWrittenScrollLeftRef.current = el.scrollLeft;
        }
      } else {
        floatScrollRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    inView,
    isHovered,
    isDragging,
    isTouching,
    paused,
    loop,
    speed,
    direction,
    getLoopPeriod,
  ]);

  // Support horizontal trackpad swipe & Shift+Wheel without trapping vertical page scroll
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (delta === 0) return;

      e.preventDefault();
      manualPauseUntilRef.current = performance.now() + 2200;
      const period = getLoopPeriod();
      let next = el.scrollLeft + delta;
      if (loop && period > 0) {
        while (next < 0) next += period;
        while (next >= period) next -= period;
      }
      el.scrollLeft = next;
      floatScrollRef.current = el.scrollLeft;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [loop, getLoopPeriod]);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || isDragging) return;
    if (loop) {
      const period = getLoopPeriod();
      if (period > 0 && el.scrollLeft >= period) {
        el.scrollLeft -= period;
      }
    }
    // Ignore rounding/feedback from our own rAF scrollLeft writes so subpixel progress never stalls
    if (
      lastWrittenScrollLeftRef.current !== null &&
      Math.abs(el.scrollLeft - lastWrittenScrollLeftRef.current) <= 1.5
    ) {
      return;
    }
    floatScrollRef.current = el.scrollLeft;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button, a, video")) return;
    const el = containerRef.current;
    if (!el) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      style={{ touchAction: "pan-x pan-y" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => {
        if (touchReleaseTimerRef.current) {
          clearTimeout(touchReleaseTimerRef.current);
        }
        const el = containerRef.current;
        const period = getLoopPeriod();
        // Give instant headroom to swipe right/backward seamlessly from the start
        if (el && loop && period > 0 && el.scrollLeft < 24) {
          el.scrollLeft += period;
          floatScrollRef.current = el.scrollLeft;
        }
        manualPauseUntilRef.current = performance.now() + 3000;
        setIsTouching(true);
      }}
      onTouchEnd={() => {
        manualPauseUntilRef.current = performance.now() + 2400;
        touchReleaseTimerRef.current = setTimeout(() => {
          setIsTouching(false);
        }, 1200);
      }}
      onTouchCancel={() => {
        setIsTouching(false);
      }}
      onScroll={handleScroll}
      onMouseDown={handleMouseDown}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        if (dragRef.current.moved) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      className={`no-scrollbar overflow-x-auto select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      } ${className}`}
    >
      <div className={`w-max ${trackClassName}`}>
        <div ref={firstCopyRef} className={trackClassName}>
          {children}
        </div>
        {loop ? (
          <div ref={secondCopyRef} className={trackClassName} aria-hidden="true">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
