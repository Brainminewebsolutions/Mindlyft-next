"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY_LOGOS } from "@/content/homepageData";

export default function CompaniesSection() {
  return (
    <section className="relative py-16 sm:py-20">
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

        <div className="mt-11 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-5 sm:gap-x-7 gap-y-6 sm:gap-y-7">
          {COMPANY_LOGOS.map((company, idx) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.055 }}
              whileHover={{
                y: -5,
                scale: 1.03,
                boxShadow: "0 16px 32px rgba(0, 51, 133, 0.14)",
              }}
              className="flex h-[94px] sm:h-[100px] items-center justify-center rounded-[18px] bg-white px-5 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-shadow"
            >
              <Image
                src={company.image}
                alt={company.name}
                width={130}
                height={62}
                className="max-h-[54px] w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
