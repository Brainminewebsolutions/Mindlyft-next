"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Compass,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { OUR_VALUES, VISION_MISSION } from "@/content/aboutData";

const VALUE_ICONS = [Lightbulb, ShieldCheck, Users, TrendingUp];

function ValueSpotlightCard({
  val,
  Icon,
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}: {
  val: (typeof OUR_VALUES)[number];
  Icon: React.ComponentType<{ className?: string }>;
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ y: 14 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHoverStart}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setSpot((prev) => ({ ...prev, active: false }));
        onHoverEnd();
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] border bg-white p-6 sm:p-7 text-[#312D63] transition-all duration-300 ${
        isHovered
          ? "border-[#534C9F]/65 -translate-y-1 shadow-[0_22px_48px_rgba(83,76,159,0.16)]"
          : isDimmed
            ? "border-[#534C9F]/14 opacity-75 shadow-[0_8px_24px_rgba(49,45,99,0.04)]"
            : "border-[#534C9F]/18 shadow-[0_10px_28px_rgba(49,45,99,0.06)]"
      }`}
    >
      {/* Subtle Cursor Radial Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(83, 76, 159, 0.085), transparent 72%)`,
        }}
      />

      {/* Precision Corner Accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 h-3 w-3 border-t border-r border-[#534C9F]/25 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#534C9F]/70"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EFEBF9] text-[#403A82] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#403A82] group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-[family-name:var(--font-lora)] text-[14px] font-semibold italic text-[#534C9F]/80">
            {val.number} / 04
          </span>
        </div>

        <h3 className="mt-5 text-[19px] font-bold leading-snug text-[#312D63]">
          {val.title}
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#312D63]/78">
          {val.description}
        </p>
      </div>

      <div className="relative z-10 mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#EFEBF9]">
        <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#534C9F] to-sky-500 transition-all duration-500 ease-out group-hover:w-full" />
      </div>
    </motion.article>
  );
}

export default function AboutVisionValues() {
  const [hoveredValueIdx, setHoveredValueIdx] = useState<number | null>(null);
  const [activeMissionIdx, setActiveMissionIdx] = useState<number>(0);

  return (
    <>
      {/* Architectural Purpose Bento: Vision & Mission */}
      <section
        id="vision-values"
        className="bg-[#F8F7FB] pt-8 pb-5 sm:pt-10 sm:pb-6"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#534C9F]/25 bg-[#E7E4F6]/65 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
              <Compass className="h-3.5 w-3.5 text-[#534C9F]" />
              <span>{VISION_MISSION.eyebrow}</span>
            </span>
            <h2 className="mt-3 text-[30px] sm:text-[42px] font-extrabold tracking-tight text-[#312D63]">
              {VISION_MISSION.heading}
            </h2>
            <p className="mx-auto mt-2 max-w-[740px] text-[15.5px] sm:text-[18px] text-[#403A82]">
              {VISION_MISSION.subheading}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
            {/* Vision Monolith + Enterprise Stats */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#534C9F]/35 p-7 sm:p-8 text-white shadow-[0_20px_48px_rgba(49,45,99,0.22)]"
              style={{
                background:
                  "linear-gradient(145deg, #171436 0%, #312D63 55%, #534C9F 100%)",
              }}
            >
              <div className="relative z-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/20 bg-white/10">
                  <Rocket className="h-6 w-6 text-sky-300" />
                </div>
                <h3 className="mt-4 text-[26px] sm:text-[30px] font-extrabold text-white">
                  {VISION_MISSION.vision.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-lora)] text-[18px] sm:text-[20px] italic leading-[1.58] text-[#E7E4F6]">
                  {VISION_MISSION.vision.description}
                </p>
              </div>

              <div className="relative z-10 mt-7 grid grid-cols-3 gap-3 pt-5 border-t border-white/15">
                {VISION_MISSION.enterpriseStats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-[14px] border border-white/15 bg-white/[0.08] px-3 py-3.5 text-center backdrop-blur-sm transition-colors duration-200 hover:border-sky-300/45 hover:bg-white/[0.13]"
                  >
                    <div className="text-[22px] sm:text-[28px] font-extrabold leading-none text-white">
                      {st.value}
                    </div>
                    <div className="mt-1.5 text-[11.5px] sm:text-[12px] font-medium text-[#E7E4F6]/90">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Mission Execution 2x2 Grid */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between rounded-[26px] border border-[#534C9F]/20 bg-white p-7 sm:p-8 shadow-[0_14px_38px_rgba(49,45,99,0.08)]"
            >
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#E7E4F6] text-[#403A82]">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#312D63]">
                    {VISION_MISSION.mission.title}
                  </h3>
                  <p className="text-[13.5px] font-medium text-[#534C9F]">
                    Four practical pillars behind every cohort and solution
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {VISION_MISSION.mission.points.map((point, idx) => {
                  const isActive = activeMissionIdx === idx;
                  return (
                    <div
                      key={point}
                      onMouseEnter={() => setActiveMissionIdx(idx)}
                      className={`group relative overflow-hidden rounded-[18px] border p-5 transition-all duration-250 ${
                        isActive
                          ? "border-[#534C9F]/50 bg-white shadow-[0_12px_28px_rgba(83,76,159,0.12)]"
                          : "border-[#534C9F]/15 bg-[#F8F7FB] hover:border-[#534C9F]/45 hover:bg-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mission-pillar-bar"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#534C9F] to-sky-500"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition-colors ${
                            isActive
                              ? "bg-[#534C9F]"
                              : "bg-[#403A82] group-hover:bg-[#534C9F]"
                          }`}
                        >
                          <Check className="h-4 w-4 stroke-[2.5]" />
                        </span>
                        <span className="text-[12px] font-bold text-[#534C9F]/70">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-3 text-[14.5px] sm:text-[15px] font-semibold leading-[1.52] text-[#312D63]">
                        {point}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values: Tight Seamless Transition & Spotlight Editorial Grid */}
      <section
        id="our-values"
        className="relative overflow-hidden border-t border-[#534C9F]/12 pt-5 pb-10 sm:pt-6 sm:pb-12"
        style={{
          background: "linear-gradient(180deg, #EFEBF9 0%, #E7E4F6 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white/90 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                Our Values
              </span>
              <h2 className="mt-2.5 text-[28px] sm:text-[38px] font-extrabold tracking-tight text-[#312D63]">
                What we stand for
              </h2>
            </div>
            <p className="max-w-[460px] text-[14.5px] sm:text-[15.5px] text-[#312D63]/78">
              The operating principles behind every syllabus we design and every AI system we ship.
            </p>
          </div>

          <div
            onMouseLeave={() => setHoveredValueIdx(null)}
            className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {OUR_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <ValueSpotlightCard
                  key={val.number}
                  val={val}
                  Icon={Icon}
                  isHovered={hoveredValueIdx === idx}
                  isDimmed={hoveredValueIdx !== null && hoveredValueIdx !== idx}
                  onHoverStart={() => setHoveredValueIdx(idx)}
                  onHoverEnd={() => setHoveredValueIdx(null)}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
