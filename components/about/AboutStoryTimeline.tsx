"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Compass, TrendingUp } from "lucide-react";
import { JOURNEY_SPOTLIGHTS, STORY_CHAPTERS } from "@/content/aboutData";

export default function AboutStoryTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_CHAPTERS[activeIdx];
  const progressPct = ((activeIdx + 1) / STORY_CHAPTERS.length) * 100;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".js-story-heading",
        { y: 16 },
        {
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".js-spotlight-img",
        { scale: 1.06 },
        {
          scale: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".js-spotlight-grid",
            start: "top 85%",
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
      id="our-story"
      className="relative overflow-hidden pt-10 pb-8 sm:pt-12 sm:pb-10"
      style={{
        background:
          "linear-gradient(180deg, #F8F7FB 0%, #EFEBF9 48%, #E7E4F6 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        {/* Section Heading */}
        <div className="js-story-heading flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#534C9F]/25 bg-white/85 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
              <Compass className="h-3.5 w-3.5 text-[#534C9F]" />
              <span>Our Story &amp; Journey</span>
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
              Why we started &amp;{" "}
              <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                where we&apos;re headed
              </span>
            </h2>
          </div>

          <p className="max-w-[560px] text-[15px] sm:text-[17px] leading-[1.6] text-[#312D63]/80">
            Select any milestone to trace how a single question in Pune
            grew into classrooms, labs, and enterprise AI systems across India.
          </p>
        </div>

        {/* Interactive Animated Story Stage */}
        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Editorial Spotlight Card with Smooth Masked Crossfade */}
          <div className="lg:col-span-6 flex">
            <div
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#534C9F]/40 p-7 sm:p-10 text-white shadow-[0_22px_52px_rgba(49,45,99,0.24)]"
              style={{
                background:
                  "linear-gradient(135deg, #171436 0%, #252150 48%, #403A82 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen"
              >
                <Image
                  src="/images/about/journey-hero-bg.jpg"
                  alt=""
                  fill
                  className="object-cover object-center"
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 14, clipPath: "inset(0% 0% 10% 0%)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[12px] font-semibold text-sky-200 backdrop-blur-md">
                        {current.badge}
                      </span>
                      <span className="font-[family-name:var(--font-lora)] text-[40px] font-semibold leading-none text-white/25">
                        {current.step}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[24px] sm:text-[32px] font-extrabold leading-[1.24] text-white">
                      {current.title}
                    </h3>

                    <p className="mt-5 font-[family-name:var(--font-lora)] text-[17.5px] sm:text-[20px] italic leading-[1.68] text-[#E7E4F6]">
                      &ldquo;{current.summary}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/15">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-[11px] uppercase tracking-[0.14em] text-[#E7E4F6]/65">
                          Key Principle
                        </span>
                        <span className="mt-1 block text-[15px] font-semibold text-sky-200">
                          {current.highlight}
                        </span>
                      </div>
                      <span className="text-[12px] font-semibold text-[#E7E4F6]/70">
                        {activeIdx + 1} / {STORY_CHAPTERS.length}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Vertical Chapter List with Animated Progress Spine */}
          <div className="lg:col-span-6 relative flex gap-4">
            <div
              aria-hidden="true"
              className="hidden sm:block relative w-[3px] shrink-0 rounded-full bg-[#534C9F]/15 my-3 overflow-hidden"
            >
              <motion.div
                animate={{ height: `${progressPct}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full rounded-full bg-gradient-to-b from-[#534C9F] to-sky-500"
              />
            </div>

            <div className="flex-1 flex flex-col justify-between gap-3.5">
              {STORY_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={chap.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`relative overflow-hidden text-left rounded-[20px] border px-5 py-4 sm:px-6 sm:py-5 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[#534C9F] bg-white shadow-[0_14px_34px_rgba(83,76,159,0.16)]"
                        : "border-[#534C9F]/15 bg-[#F8F7FB]/85 hover:border-[#534C9F]/45 hover:bg-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="story-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-[#534C9F]"
                      />
                    )}

                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[13px] font-bold transition-colors duration-200 ${
                          isActive
                            ? "bg-[#403A82] text-white shadow-sm"
                            : "bg-[#E7E4F6] text-[#312D63]"
                        }`}
                      >
                        {chap.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                          {chap.badge}
                        </span>
                        <h4 className="mt-1 text-[16px] sm:text-[17px] font-bold leading-snug text-[#312D63]">
                          {chap.title}
                        </h4>
                        <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#312D63]/75">
                          {chap.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Two Ways to Follow Our Story: Events & Impact */}
        <div className="mt-12 sm:mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#534C9F]">
                Explore · Our Journey
              </span>
              <h3 className="mt-1 text-[24px] sm:text-[34px] font-extrabold tracking-tight text-[#312D63]">
                Two Ways to Follow Our Story
              </h3>
            </div>
            <p className="max-w-[460px] text-[14.5px] text-[#312D63]/80">
              Events bringing learners and experts together, and career outcomes
              measured across India.
            </p>
          </div>

          <div className="js-spotlight-grid grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {JOURNEY_SPOTLIGHTS.map((item) => {
              const Icon = item.id === "events" ? Calendar : TrendingUp;
              return (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-[26px] border border-[#534C9F]/20 bg-white shadow-[0_14px_38px_rgba(49,45,99,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#534C9F]/50 hover:shadow-[0_22px_48px_rgba(83,76,159,0.16)]"
                >
                  <div className="relative h-[220px] sm:h-[250px] w-full overflow-hidden bg-[#171436]">
                    <div className="js-spotlight-img relative h-full w-full">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(23,20,54,0.15) 0%, rgba(23,20,54,0.92) 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11.5px] font-semibold text-sky-200 backdrop-blur-md">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.eyebrow}</span>
                      </div>
                      <h4 className="mt-2.5 text-[24px] sm:text-[28px] font-extrabold text-white">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="text-[15px] font-medium leading-[1.6] text-[#312D63]">
                      {item.description}
                    </p>
                    {item.subQuote && (
                      <p className="mt-2 font-[family-name:var(--font-lora)] text-[14.5px] italic text-[#403A82]">
                        {item.subQuote}
                      </p>
                    )}

                    <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {item.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-[12px] border border-[#534C9F]/15 bg-[#F8F7FB] px-3 py-2.5 text-center transition-colors duration-200 group-hover:border-[#534C9F]/30"
                        >
                          <div className="text-[18px] sm:text-[19px] font-extrabold text-[#312D63]">
                            {m.value}
                          </div>
                          <div className="mt-0.5 text-[11px] font-medium text-[#403A82]/85">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        href={item.ctaHref}
                        className="inline-flex items-center gap-2 text-[14px] font-bold text-[#403A82] transition-all group-hover:text-[#312D63] group-hover:gap-3"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 text-[#534C9F] transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
