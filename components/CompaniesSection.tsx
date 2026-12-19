"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY_LOGOS, CompanyLogo } from "@/content/homepageData";

function MarqueeLogoRow({
  logos,
  direction,
}: {
  logos: CompanyLogo[];
  direction: "left" | "right";
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Double the base set per half so even 4K viewports never show empty track gaps
  const half = [...logos, ...logos];
  const track = [...half, ...half];

  return (
    <div
      className="marquee-row relative overflow-hidden py-2.5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`flex w-max items-center gap-5 sm:gap-6 ${
          direction === "left" ? "marquee-track-left" : "marquee-track-right"
        }`}
        style={{ animationPlayState: isHovered ? "paused" : "running" }}
      >
        {track.map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className="flex h-[92px] w-[184px] sm:h-[104px] sm:w-[214px] shrink-0 items-center justify-center rounded-[18px] border border-[#534C9F]/15 bg-[#F8F7FB] px-4 py-3 shadow-[0_10px_26px_rgba(49,45,99,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-[#534C9F]/50 hover:bg-white hover:shadow-[0_18px_36px_rgba(83,76,159,0.18)]"
          >
            <Image
              src={company.image}
              alt={company.name}
              width={160}
              height={64}
              className="max-h-[60px] max-w-full w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompaniesSection() {
  const rowOne = COMPANY_LOGOS.filter((c) => c.row === 1);
  const rowTwo = COMPANY_LOGOS.filter((c) => c.row === 2);

  return (
    <section className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#312D63]">
            Connecting Skills with Career Opportunity
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[18.7px] text-[#403A82]">
            From Analytics to Cybersecurity, our learners develop skills for
            opportunities across Leading Companies
          </p>
        </motion.div>

        {/* Bidirectional Infinite Marquees (Left & Right) that pause on hover */}
        <div className="relative mt-7 space-y-3">
          {/* Soft left & right edge fades matching the lavender atmospheric canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#EAE6F7] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#EAE6F7] to-transparent"
          />

          <MarqueeLogoRow logos={rowOne} direction="left" />
          <MarqueeLogoRow logos={rowTwo} direction="right" />
        </div>
      </div>
    </section>
  );
}
