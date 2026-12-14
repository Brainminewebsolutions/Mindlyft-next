"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_HERO } from "@/content/aboutData";

export default function AboutHero() {
  return (
    <section className="bg-white pt-4 pb-10 sm:pt-7 sm:pb-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#ECEEFF] p-5 sm:p-8 lg:p-[34px] shadow-[0_14px_44px_rgba(109,96,224,0.1)]"
          style={{
            background:
              "linear-gradient(108deg, #D9D6FF 0%, #E7E6FF 28%, #F4F5FF 60%, #FFFFFF 100%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Photo Collage matching About Us.pdf */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="relative h-[300px] sm:h-[400px] lg:h-[425px] overflow-hidden rounded-[16px] shadow-sm">
                <Image
                  src="/images/about-hero-robot.png"
                  alt="AI robot holding digital glowing brain"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3.5">
                <div className="relative h-[143px] sm:h-[193px] lg:h-[205px] overflow-hidden rounded-[16px] shadow-sm">
                  <Image
                    src="/images/about-hero-top.jpg"
                    alt="Mentor guiding students on workstation"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[143px] sm:h-[193px] lg:h-[205px] overflow-hidden rounded-[16px] shadow-sm">
                  <Image
                    src="/images/about-hero-bottom.jpg"
                    alt="Interactive Generative AI workshop at MindLyft"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Editorial Copy & Highlights */}
            <div className="lg:col-span-7 lg:pr-2">
              <h1 className="text-[28px] sm:text-[36px] xl:text-[39.5px] font-extrabold leading-[1.24] tracking-[-0.02em] text-[#003385]">
                {ABOUT_HERO.headline}
              </h1>

              <div className="mt-5 space-y-4 text-[15.5px] sm:text-[17.5px] leading-[1.52] text-[#111827]">
                {ABOUT_HERO.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_HERO.highlights.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[12px] border border-[#8E82EE]/75 bg-white/85 px-5 py-4 shadow-[0_6px_18px_rgba(109,96,224,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6D60E0]"
                  >
                    <h2 className="text-[16px] font-bold text-[#0F172A]">
                      {card.title}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-[1.48] text-[#1E293B]">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
