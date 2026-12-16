"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CourseProgramData } from "@/content/programsData";
import styles from "@/components/course/CourseMotion.module.css";

interface ProgramOutcomesAndBuildersProps {
  program: CourseProgramData;
}

const DEFAULT_BUILDER_STEPS: string[][] = [
  ["Python", "Machine Learning & NLP", "RAG", "Agentic AI projects"],
  [
    "Transformers",
    "Hugging Face fine-tuning",
    "LangChain & LlamaIndex",
    "LangGraph agents",
  ],
  [
    "Python foundations",
    "120 hours in person",
    "PhD mentorship",
    "Deployed AI systems",
  ],
];

export default function ProgramOutcomesAndBuilders({
  program,
}: ProgramOutcomesAndBuildersProps) {
  const [portfolioOffset, setPortfolioOffset] = useState(0);
  const [highlightedProject] = useState<number | null>(null);

  const hasOutcomes = Boolean(program.outcomes && program.outcomes.length > 0);
  const hasBuilders = Boolean(
    program.builderCards && program.builderCards.length > 0
  );
  const hasPortfolio = Boolean(
    program.portfolioProjects && program.portfolioProjects.length > 0
  );

  if (!hasOutcomes && !hasBuilders && !hasPortfolio) {
    return null;
  }

  const projects = program.portfolioProjects ?? [];
  const count = projects.length;
  const visibleProjects =
    count > 0
      ? [0, 1, 2].slice(0, count).map((i) => {
          const idx = (portfolioOffset + i) % count;
          return { idx, project: projects[idx] };
        })
      : [];

  const handleCardPointerMove = (
    e: React.PointerEvent<HTMLElement>,
    setOrigin: boolean
  ) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    if (setOrigin && !el.dataset.originSet) {
      el.dataset.originSet = "1";
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    }

    el.style.transform = `perspective(900px) rotateX(${
      (0.5 - y / r.height) * 7
    }deg) rotateY(${(x / r.width - 0.5) * 7}deg) translateY(-8px)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    delete el.dataset.originSet;
    el.style.transform = "";
  };

  const outcomes = program.outcomes ?? [];

  return (
    <>
      {hasOutcomes && (
        <section
          id="outcomes"
          className="relative overflow-x-clip bg-white py-16 sm:py-24 text-[#312D63]"
        >
          <div className={styles.ambientOrb} aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sticky Intro */}
              <motion.div
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 lg:sticky lg:top-[160px]"
              >
                <span className="text-[13.5px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  Outcomes
                </span>
                <h2 className="mt-2.5 text-[30px] sm:text-[42px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#312D63]">
                  {program.outcomesHeading ?? "What you will be able to"}{" "}
                  <span className="block text-[#534C9F]">
                    {program.outcomesHighlight ?? "build and deploy."}
                  </span>
                </h2>
                {program.outcomesSubtext && (
                  <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.75] text-[#312D63]/90">
                    {program.outcomesSubtext}
                  </p>
                )}
              </motion.div>

              {/* Right Outcomes Grid with SVG Draw & Shine */}
              <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {outcomes.map((outcome, idx) => {
                  const isFeaturedLast =
                    idx === outcomes.length - 1 && outcomes.length % 2 === 1;
                  return (
                    <motion.li
                      key={outcome}
                      initial={{ opacity: 0, x: idx % 2 === 0 ? 28 : -28, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -5 }}
                      className={`group flex items-center gap-4 rounded-[18px] border px-6 py-5 font-semibold text-[15.5px] leading-[1.55] transition-colors duration-300 ${
                        styles.shineCard
                      } ${
                        isFeaturedLast
                          ? `sm:col-span-2 justify-center bg-[#312D63] border-[#312D63] text-[#F8F7FB] shadow-[0_14px_32px_rgba(49,45,99,0.22)] hover:bg-[#403A82] ${styles.shineLoop}`
                          : "bg-[#F8F7FB] border-[#E7E4F6] text-[#312D63] hover:bg-[#403A82] hover:text-[#F8F7FB] hover:shadow-[0_16px_32px_rgba(49,45,99,0.22)]"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-[30px] w-[30px] shrink-0 fill-none stroke-[#534C9F] stroke-[2] transition-transform duration-500 group-hover:rotate-[360deg] group-hover:stroke-[#E7E4F6]"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          className="fill-[#E7E4F6] transition-colors duration-300 group-hover:fill-[#534C9F]"
                        />
                        <motion.path
                          pathLength="1"
                          d="M7.5 12.5l3 3 6-6.5"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.06 + 0.25,
                          }}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{outcome}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      )}

      {hasBuilders && (
        <section
          id="builders"
          className="relative overflow-x-clip bg-[#F8F7FB] py-20 sm:py-24 text-[#312D63]"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h2 className="text-[28px] sm:text-[42px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#312D63]">
                Built for three kinds of builders
              </h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mx-auto mt-4 h-[5px] rounded-full bg-[#534C9F]"
              />
            </motion.div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
              {program.builderCards!.map((card, idx) => {
                const steps =
                  DEFAULT_BUILDER_STEPS[idx] ?? DEFAULT_BUILDER_STEPS[0];
                return (
                  <motion.article
                    key={card.title}
                    tabIndex={0}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.14,
                      ease: [0.2, 1.3, 0.4, 1],
                    }}
                    onPointerMove={(e) => handleCardPointerMove(e, true)}
                    onPointerLeave={handleCardPointerLeave}
                    className={`flex flex-col justify-between rounded-[24px] border border-[#E7E4F6] bg-white px-7 py-8 shadow-[0_12px_32px_rgba(49,45,99,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-[#534C9F] ${styles.builderCard}`}
                  >
                    <div>
                      <h3
                        className={`text-[20px] sm:text-[21px] font-bold leading-[1.35] min-h-[2.7em] text-[#312D63] ${styles.builderTitle}`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-2.5 mb-6 text-[15.5px] leading-[1.7] text-[#312D63]/90 ${styles.builderDesc}`}
                      >
                        {card.description}
                      </p>
                    </div>

                    <ol className={`list-none space-y-1.5 ${styles.builderList}`}>
                      {steps.map((step, sIdx) => {
                        const isLast = sIdx === steps.length - 1;
                        return (
                          <motion.li
                            key={step}
                            initial={{ opacity: 0, x: -14 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              delay: 0.3 + sIdx * 0.15,
                            }}
                            className={`pl-7 py-1 text-[14px] font-semibold ${
                              styles.builderStepDot
                            } ${isLast ? styles.builderStepDotLast : ""}`}
                          >
                            {step}
                          </motion.li>
                        );
                      })}
                    </ol>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {hasPortfolio && (
        <section id="portfolio" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="relative text-center">
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                Leave with a portfolio, not just notes
              </h2>
              <p className="mt-2.5 text-[15.5px] sm:text-[16px] text-[#111827]">
                Three real AI systems you build, test and deploy during the
                program.
              </p>

              <div className="mt-5 flex items-center justify-center gap-3 md:mt-0 md:absolute md:right-0 md:top-1">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() =>
                    setPortfolioOffset((prev) => (prev - 1 + count) % count)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6D60E0] bg-white text-[#6D60E0] transition hover:bg-[#6D60E0] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() =>
                    setPortfolioOffset((prev) => (prev + 1) % count)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6D60E0] bg-white text-[#6D60E0] transition hover:bg-[#6D60E0] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleProjects.map(({ idx, project }) => {
                const isHighlighted = highlightedProject === idx;
                return (
                  <motion.article
                    key={project.title}
                    layout
                    className={`flex flex-col justify-between rounded-[22px] bg-[#EBF4FF] p-6 sm:p-7 transition-all duration-300 ${
                      isHighlighted
                        ? "ring-2 ring-[#6D60E0] shadow-[0_14px_34px_rgba(109,96,224,0.16)]"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="relative h-[190px] w-full overflow-hidden rounded-[12px] bg-white">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          loading="eager"
                          className="object-cover"
                        />
                      </div>

                      <h3 className="mt-5 text-[20px] sm:text-[21px] font-bold text-[#0F172A]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-[15px] leading-[1.55] text-[#1E293B]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#328BFF] px-4 py-1.5 text-[13px] font-medium text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
