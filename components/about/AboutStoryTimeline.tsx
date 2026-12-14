"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TIMELINE_STEPS } from "@/content/aboutData";

export default function AboutStoryTimeline() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section
      className="relative overflow-hidden py-14 sm:py-20"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #EEF4FF 24%, #ECEEFF 76%, #FFFFFF 100%)",
      }}
    >
      {/* Subtle Ambient Blue-Lavender Glows */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[560px] w-[820px] -translate-x-1/2 rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, #D8E4FF 0%, #E7E3FF 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="text-center text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]"
        >
          Every Great Idea starts with a Question
        </motion.h2>

        {/* Timeline Wrapper */}
        <div className="relative mt-12 sm:mt-16">
          {/* Full vertical guide line on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-8 w-[2px] -translate-x-1/2 bg-[#C8DCF7]">
            {/* Highlighted purple segment down to the active step */}
            <motion.div
              className="w-full bg-[#6D60E0] rounded-full"
              animate={{
                height:
                  activeStep === 1
                    ? "15%"
                    : activeStep === 2
                      ? "39%"
                      : activeStep === 3
                        ? "65%"
                        : "90%",
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="space-y-8 lg:space-y-6">
            {TIMELINE_STEPS.map((item, idx) => {
              const isLeft = item.side === "left";
              const isActiveOrPassed = item.stepNumber <= activeStep;

              return (
                <div
                  key={item.stepNumber}
                  onMouseEnter={() => setActiveStep(item.stepNumber)}
                  className="relative grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  {/* Desktop Center Node Dot */}
                  <button
                    type="button"
                    aria-label={`Highlight ${item.badge}`}
                    onClick={() => setActiveStep(item.stepNumber)}
                    className={`hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-[24px] w-[24px] rounded-full transition-all duration-300 cursor-pointer ${
                      isActiveOrPassed
                        ? "bg-[#6D60E0] shadow-[0_0_0_5px_rgba(109,96,224,0.16)] scale-105"
                        : "bg-[#C8DCF7] hover:bg-[#9FBFF4]"
                    }`}
                  />

                  {/* Alternating Card Placement */}
                  <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    onClick={() => setActiveStep(item.stepNumber)}
                    className={`cursor-pointer rounded-[20px] border px-6 py-6 sm:px-7 sm:py-7 shadow-[0_12px_34px_rgba(99,102,241,0.09)] transition-all duration-300 ${
                      isLeft ? "lg:col-span-5 lg:col-start-1" : "lg:col-span-5 lg:col-start-8"
                    } ${
                      activeStep === item.stepNumber
                        ? "border-[#8B7EF0]/70"
                        : "border-white/90 hover:border-[#A89CF5]"
                    }`}
                    style={{
                      background:
                        "linear-gradient(125deg, #FFFFFF 0%, #F7F7FF 52%, #EAE6FF 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <span className="inline-flex rounded-full bg-[#ECEBFF] px-4 py-1 text-[15px] font-medium text-[#6D60E0]">
                          {item.badge}
                        </span>
                        <h3 className="mt-4 text-[18.5px] sm:text-[20px] font-bold leading-[1.3] text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.45] text-[#1E293B]">
                          {item.description}
                        </p>
                      </div>

                      <div className="relative h-[108px] w-[108px] sm:h-[128px] sm:w-[128px] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          loading="eager"
                          className="object-contain drop-shadow-[0_8px_14px_rgba(99,102,241,0.14)]"
                        />
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
