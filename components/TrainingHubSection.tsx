"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HUB_FEATURES } from "@/content/homepageData";

export default function TrainingHubSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="training-hub" className="relative pt-8 pb-12 sm:pb-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-extrabold tracking-tight text-[#312D63]">
            MindLyft AI is an Industry Training Hub
          </h2>
          <p className="mt-2.5 text-[20px] sm:text-[24.9px] font-medium text-[#403A82]">
            Why Choose MindLyft AI for AI Training in Pune?
          </p>
          <p className="mx-auto mt-3.5 max-w-[1095px] text-[15.5px] sm:text-[18.7px] leading-[1.6] text-[#312D63]/85">
            We are an AI-first institute in Pune built on three things learners
            consistently ask for: teachers who have actually done the work, a
            syllabus that matches what companies are hiring for, and genuine
            support until you land the role.
          </p>
        </motion.div>

        {/* Desktop Interactive 4-Card + Glowing Circuit Hub */}
        <div className="relative mx-auto mt-8 hidden lg:block h-[545px] max-w-[1260px]">
          {/* Central Glowing Circuit & Rings Visual */}
          <div className="pointer-events-none absolute left-1/2 top-[22px] w-[854px] -translate-x-1/2">
            <motion.div
              animate={{
                filter:
                  hoveredIdx !== null
                    ? "drop-shadow(0 0 26px rgba(83, 76, 159, 0.5))"
                    : "drop-shadow(0 0 12px rgba(64, 58, 130, 0.25))",
              }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <Image
                src="/images/hub-circuit.webp"
                alt="MindLyft Training Hub Architecture"
                width={854}
                height={514}
                className="h-auto w-full object-contain"
              />

              {/* Animated Flowing Energy Pulses Along the 4 Tubes */}
              <svg
                viewBox="0 0 854 514"
                className="absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <filter id="pulse-glow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Path 1: Card 1 (top-left) -> inner left ring */}
                <motion.path
                  d="M 110 82 L 315 82 Q 388 82 388 152 L 388 308"
                  stroke={hoveredIdx === 0 ? "#E7E4F6" : "#534C9F"}
                  strokeWidth={hoveredIdx === 0 ? 4 : 2.5}
                  strokeLinecap="round"
                  strokeDasharray="34 260"
                  filter="url(#pulse-glow)"
                  animate={{ strokeDashoffset: [0, -294] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: "linear" }}
                  opacity={hoveredIdx === null || hoveredIdx === 0 ? 0.9 : 0.25}
                />

                {/* Path 2: Card 2 (top-right) -> inner right ring */}
                <motion.path
                  d="M 744 82 L 539 82 Q 452 82 452 152 L 452 308"
                  stroke={hoveredIdx === 1 ? "#E7E4F6" : "#534C9F"}
                  strokeWidth={hoveredIdx === 1 ? 4 : 2.5}
                  strokeLinecap="round"
                  strokeDasharray="34 260"
                  filter="url(#pulse-glow)"
                  animate={{ strokeDashoffset: [0, -294] }}
                  transition={{
                    duration: 2.3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.6,
                  }}
                  opacity={hoveredIdx === null || hoveredIdx === 1 ? 0.9 : 0.25}
                />

                {/* Path 3: Card 3 (bottom-left) -> outer left ring */}
                <motion.path
                  d="M 88 175 L 258 175 Q 332 175 332 242 L 332 328"
                  stroke={hoveredIdx === 2 ? "#E7E4F6" : "#534C9F"}
                  strokeWidth={hoveredIdx === 2 ? 4 : 2.5}
                  strokeLinecap="round"
                  strokeDasharray="30 240"
                  filter="url(#pulse-glow)"
                  animate={{ strokeDashoffset: [0, -270] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1.1,
                  }}
                  opacity={hoveredIdx === null || hoveredIdx === 2 ? 0.9 : 0.25}
                />

                {/* Path 4: Card 4 (bottom-right) -> outer right ring */}
                <motion.path
                  d="M 766 175 L 578 175 Q 505 175 505 242 L 505 328"
                  stroke={hoveredIdx === 3 ? "#E7E4F6" : "#534C9F"}
                  strokeWidth={hoveredIdx === 3 ? 4 : 2.5}
                  strokeLinecap="round"
                  strokeDasharray="30 240"
                  filter="url(#pulse-glow)"
                  animate={{ strokeDashoffset: [0, -270] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1.6,
                  }}
                  opacity={hoveredIdx === null || hoveredIdx === 3 ? 0.9 : 0.25}
                />
              </svg>
            </motion.div>
          </div>

          {/* 4 Feature Cards Positioned Around the Circuit */}
          {HUB_FEATURES.map((feat, idx) => {
            const posClass =
              feat.position === "top-left"
                ? "top-0 left-[34px]"
                : feat.position === "top-right"
                  ? "top-0 right-[34px]"
                  : feat.position === "bottom-left"
                    ? "top-[184px] left-[4px]"
                    : "top-[184px] right-[4px]";

            return (
              <motion.div
                key={feat.number}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.025 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`absolute ${posClass} z-10 w-[280px] rounded-[12px] border border-[#E7E4F6]/30 p-5 text-white shadow-[0_14px_30px_rgba(49,45,99,0.26)] transition-shadow hover:shadow-[0_18px_38px_rgba(83,76,159,0.4)] cursor-default`}
                style={{
                  background:
                    "linear-gradient(150deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
                }}
              >
                <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[4px] bg-[#E7E4F6] text-[13.5px] font-bold text-[#312D63] shadow-xs">
                  {feat.number}
                </div>
                <h3 className="mt-2.5 text-[16px] font-bold leading-snug text-white">
                  {feat.title}
                </h3>
                <div className="mt-2 mb-2.5 h-[1px] w-[76px] bg-white/45" />
                <p className="text-[14px] leading-[1.35] text-white/95">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Tablet & Mobile Grid Fallback */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {HUB_FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-[12px] border border-[#E7E4F6]/30 p-5 text-white shadow-lg"
              style={{
                background:
                  "linear-gradient(150deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
              }}
            >
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#E7E4F6] text-sm font-bold text-[#312D63]">
                {feat.number}
              </div>
              <h3 className="mt-2.5 text-base font-bold">{feat.title}</h3>
              <div className="mt-2 mb-2.5 h-[1px] w-[76px] bg-white/45" />
              <p className="text-sm text-white/95">{feat.description}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-center text-[18px] font-extrabold tracking-[0.12em] text-[#534C9F] sm:text-[22px]">
          MindLyft AI
        </p>
      </div>
    </section>
  );
}
