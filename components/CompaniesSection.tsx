"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY_LOGOS } from "@/content/homepageData";

export default function CompaniesSection() {
  const rowOne = COMPANY_LOGOS.filter((c) => c.row === 1);
  const rowTwo = COMPANY_LOGOS.filter((c) => c.row === 2);

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
            Connecting Skills with Career Opportunity
          </h2>
          <p className="mt-2.5 text-[15.5px] sm:text-[18.7px] text-[#0F172A]">
            From Analytics to Cybersecurity, our learners develop skills for
            opportunities across Leading Companies
          </p>
        </motion.div>

        {/* Infinite Horizontal Marquee (pauses on hover) */}
        <div className="marquee-wrapper mt-11 space-y-5 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee gap-5 sm:gap-7">
            {[...rowOne, ...rowOne, ...rowOne].map((company, idx) => (
              <div
                key={`r1-${company.name}-${idx}`}
                className="flex h-[88px] sm:h-[98px] w-[170px] sm:w-[200px] shrink-0 items-center justify-center rounded-[18px] border border-transparent bg-white px-5 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E7E4F6] hover:shadow-[0_16px_32px_rgba(83,76,159,0.16)] group"
              >
                <Image
                  src={company.image}
                  alt={company.name}
                  width={130}
                  height={62}
                  className="max-h-[52px] w-auto object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="animate-marquee-reverse gap-5 sm:gap-7">
            {[...rowTwo, ...rowTwo, ...rowTwo].map((company, idx) => (
              <div
                key={`r2-${company.name}-${idx}`}
                className="flex h-[88px] sm:h-[98px] w-[170px] sm:w-[200px] shrink-0 items-center justify-center rounded-[18px] border border-transparent bg-white px-5 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E7E4F6] hover:shadow-[0_16px_32px_rgba(83,76,159,0.16)] group"
              >
                <Image
                  src={company.image}
                  alt={company.name}
                  width={130}
                  height={62}
                  className="max-h-[52px] w-auto object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
