"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { CourseProgramData } from "@/content/programsData";

interface ProgramOutcomesAndBuildersProps {
  program: CourseProgramData;
}

export default function ProgramOutcomesAndBuilders({
  program,
}: ProgramOutcomesAndBuildersProps) {
  const [portfolioOffset, setPortfolioOffset] = useState(0);
  const [highlightedProject, setHighlightedProject] = useState<number | null>(
    null
  );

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
      ? [0, 1, 2]
          .slice(0, count)
          .map((i) => {
            const idx = (portfolioOffset + i) % count;
            return { idx, project: projects[idx] };
          })
      : [];

  const handleSeeProject = (targetIdx: number) => {
    setPortfolioOffset(0);
    setHighlightedProject(targetIdx);
    document.getElementById("portfolio")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <>
      {hasOutcomes && (
        <section id="outcomes" className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                  Outcomes
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold leading-[1.28] tracking-[-0.015em] text-[#8E8E8E]">
                  {program.outcomesHeading ?? "What you will be able to"}{" "}
                  <span className="text-[#003385]">
                    {program.outcomesHighlight ?? "build and deploy"}
                  </span>
                  .
                </h2>
                {program.outcomesSubtext && (
                  <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] text-[#111827]">
                    {program.outcomesSubtext}
                  </p>
                )}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {program.outcomes!.map((outcome, idx) => (
                  <motion.div
                    key={outcome}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="flex items-start gap-3.5 rounded-[14px] bg-[#F6F6F6] px-5 py-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#007CFF]" />
                    <p className="text-[15px] sm:text-[15.5px] font-medium leading-[1.45] text-[#0F172A]">
                      {outcome}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {hasBuilders && (
        <section
          className="py-14 sm:py-18"
          style={{
            background:
              "linear-gradient(180deg, #CCE7FF 0%, #D9E4FF 55%, #DDD5FF 100%)",
          }}
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
              Built for three kinds of builders
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {program.builderCards!.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-[14px] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
                >
                  <div>
                    <h3 className="text-[19px] sm:text-[20px] font-bold leading-[1.32] text-[#0F172A]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.55] text-[#1E293B]">
                      {card.description}
                    </p>
                  </div>

                  {hasPortfolio && (
                    <button
                      type="button"
                      onClick={() => handleSeeProject(card.targetPortfolioIndex)}
                      className="mt-6 self-start text-[15.5px] font-medium text-[#1072D8] hover:underline cursor-pointer"
                    >
                      {card.ctaLabel}
                    </button>
                  )}
                </div>
              ))}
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
