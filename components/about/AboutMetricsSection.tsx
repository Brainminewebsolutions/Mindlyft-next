"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { ABOUT_HERO } from "@/content/aboutData";

function OdometerValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number.parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!inView || target === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const durationMs = 950;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(target * eased);
      setDisplayValue(`${current}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, suffix, value]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function AboutMetricsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".js-metric-cell",
        { y: 14 },
        {
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact-metrics"
      aria-label="MindLyft AI impact metrics"
      className="relative overflow-hidden border-y border-[#534C9F]/20 py-9 sm:py-11"
      style={{
        background:
          "linear-gradient(135deg, #E8E4F7 0%, #DFD9F4 52%, #EDEAF9 100%)",
      }}
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#534C9F]">
              Measured Outcomes
            </span>
            <h2 className="mt-1 text-[20px] sm:text-[24px] font-extrabold tracking-tight text-[#312D63]">
              Impact Built in Classrooms &amp; Production
            </h2>
          </div>
          <p className="text-[13px] sm:text-[14px] font-medium text-[#312D63]/75">
            Akurdi campus cohorts, national workshops, and enterprise AI systems.
          </p>
        </div>

        {/* Architectural Unified 6-Column Monolith with Studio Focus Spotlight */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 overflow-hidden rounded-[22px] border border-[#534C9F]/20 bg-white shadow-[0_18px_46px_rgba(49,45,99,0.08)] divide-y sm:divide-y-0 lg:divide-x divide-[#534C9F]/12"
        >
          {ABOUT_HERO.metrics.map((metric, idx) => {
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            const isFocused = hoveredIdx === idx;
            return (
              <div
                key={metric.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`js-metric-cell relative flex flex-col justify-between px-5 py-5 sm:py-6 transition-opacity duration-300 ${
                  isDimmed ? "opacity-55" : "opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#534C9F]/70">
                    <span>0{idx + 1}</span>
                    {isFocused && (
                      <motion.span
                        layoutId="metric-active-dot"
                        className="h-1.5 w-1.5 rounded-full bg-[#534C9F]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 26,
                        }}
                      />
                    )}
                  </div>

                  <div className="mt-2.5 text-[28px] sm:text-[32px] font-extrabold leading-none tracking-tight text-[#312D63]">
                    <OdometerValue value={metric.value} />
                  </div>
                  <div className="mt-2 text-[13.5px] font-bold text-[#403A82]">
                    {metric.label}
                  </div>
                </div>

                <p className="mt-1.5 text-[11.5px] leading-snug text-[#312D63]/72">
                  {metric.detail}
                </p>

                {isFocused && (
                  <motion.span
                    layoutId="metric-active-bar"
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 30,
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#534C9F] to-sky-500"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
