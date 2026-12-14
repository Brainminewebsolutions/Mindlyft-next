"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Brain, TrendingUp, Users } from "lucide-react";
import {
  BUILDER_CARDS,
  MARKET_INSIGHTS,
  PORTFOLIO_PROJECTS,
} from "@/content/coursePageData";

export default function CourseMarketAndBuilders() {
  const [portfolioOffset, setPortfolioOffset] = useState(0);
  const [highlightedProject, setHighlightedProject] = useState<number | null>(
    null
  );

  const count = PORTFOLIO_PROJECTS.length;
  const visibleProjects = [0, 1, 2].map((i) => {
    const idx = (portfolioOffset + i) % count;
    return { idx, project: PORTFOLIO_PROJECTS[idx] };
  });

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
      {/* Market Need Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy with exact dual-tone heading from Course Page.pdf */}
            <div className="lg:col-span-6">
              <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.3] tracking-[-0.015em] text-[#8E8E8E]">
                AI is moving from chatbots to agents.{" "}
                <span className="text-[#003385]">Companies need people</span>{" "}
                who can build them.
              </h2>

              <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#111827]">
                Companies have moved past &ldquo;can we use ChatGPT?&rdquo;.
                They now want systems that read their documents, call tools,
                take actions and check their own work. That takes engineers who
                understand LLMs, retrieval, agent frameworks and deployment.
              </p>
            </div>

            {/* Right 3 Industry Stat Rows */}
            <div className="lg:col-span-6 space-y-5">
              {MARKET_INSIGHTS.map((item, idx) => (
                <motion.div
                  key={item.boldPart}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-center gap-5 rounded-[14px] bg-[#F6F6F6] px-6 py-5"
                >
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                    style={{
                      background:
                        "linear-gradient(150deg, #5F9BFF 0%, #6D60E0 100%)",
                    }}
                  >
                    {item.iconName === "trend" && (
                      <TrendingUp className="h-6 w-6 stroke-[1.9]" />
                    )}
                    {item.iconName === "brain" && (
                      <Brain className="h-6 w-6 stroke-[1.9]" />
                    )}
                    {item.iconName === "users" && (
                      <Users className="h-6 w-6 stroke-[1.9]" />
                    )}
                  </div>

                  <p className="text-[16px] sm:text-[17.5px] leading-[1.48] text-[#111827]">
                    <strong className="font-bold text-[#0F172A]">
                      {item.boldPart}
                    </strong>
                    {item.restPart}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Built for three kinds of builders */}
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
            {BUILDER_CARDS.map((card) => (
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

                <button
                  type="button"
                  onClick={() => handleSeeProject(card.targetPortfolioIndex)}
                  className="mt-6 self-start text-[15.5px] font-medium text-[#1072D8] hover:underline cursor-pointer"
                >
                  {card.ctaLabel}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-7 text-[15px] sm:text-[16px] font-medium text-[#111827]">
            Bring a laptop, curiosity and basic programming comfort. We cover
            the Python you need in the first module.
          </p>
        </div>
      </section>

      {/* Leave with a portfolio, not just notes */}
      <section id="portfolio" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
              Leave with a portfolio, not just notes
            </h2>
            <p className="mx-auto mt-3 max-w-[660px] text-[15.5px] sm:text-[16px] leading-[1.55] text-[#111827]">
              Every module ends in something that works. By the end you&apos;ll
              have a GitHub portfolio you can walk an interviewer through.
              Project list subject to faculty confirmation.
            </p>

            {/* Top-right Navigation Arrows matching PDF */}
            <div className="mt-5 flex justify-center md:mt-0 md:absolute md:right-0 md:bottom-0 gap-3">
              <button
                type="button"
                aria-label="Previous portfolio project"
                onClick={() =>
                  setPortfolioOffset((prev) => (prev - 1 + count) % count)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900 bg-white text-slate-900 transition-colors hover:bg-slate-900 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 stroke-[2]" />
              </button>
              <button
                type="button"
                aria-label="Next portfolio project"
                onClick={() => setPortfolioOffset((prev) => (prev + 1) % count)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900 bg-white text-slate-900 transition-colors hover:bg-slate-900 hover:text-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4 stroke-[2]" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleProjects.map(({ idx, project }) => (
              <motion.article
                key={project.title}
                layout
                className={`flex flex-col justify-between rounded-[18px] p-4 pb-6 transition-all duration-300 ${
                  highlightedProject === idx
                    ? "bg-[#EEF2FF] ring-2 ring-[#6D60E0]"
                    : "bg-[#F6F7FB] border border-[#EDF0FA]"
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      loading="eager"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5 px-1">
                    <h3 className="text-[18px] font-bold leading-[1.3] text-[#0F172A]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.52] text-[#1E293B]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 px-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] bg-[#1F222A] px-3 py-1 text-[12.5px] font-medium text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
