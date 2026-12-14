"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { VISION_MISSION, OUR_VALUES } from "@/content/aboutData";

export default function AboutVisionValues() {
  return (
    <>
      {/* Our Vision & Mission Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
              {VISION_MISSION.heading}
            </h2>
            <p className="mt-2.5 text-[17px] sm:text-[23px] font-medium text-[#111827]">
              {VISION_MISSION.subheading}
            </p>
          </div>

          {/* Notched Bento Layout on Desktop, Clean Stack on Mobile */}
          <div className="mt-10 sm:mt-14 relative lg:min-h-[580px]">
            {/* Left Photo (spans full height behind the bottom-right white cutout) */}
            <div className="relative h-[300px] sm:h-[400px] lg:absolute lg:left-0 lg:top-0 lg:h-[580px] lg:w-[49.5%] overflow-hidden rounded-[20px] shadow-sm">
              <Image
                src="/images/about-vision.jpg"
                alt="MindLyft mentorship and practical AI training"
                fill
                loading="eager"
                className="object-cover object-left"
              />
            </div>

            {/* Right Stack: Vision + Mission Cards */}
            <div className="mt-5 lg:mt-0 lg:w-[49%] lg:ml-auto lg:pl-2 flex flex-col gap-5">
              {[VISION_MISSION.vision, VISION_MISSION.mission].map((block) => (
                <div
                  key={block.title}
                  className="rounded-[18px] border border-[#EAECFF] p-6 sm:p-7 shadow-[0_6px_22px_rgba(109,96,224,0.05)]"
                  style={{
                    background:
                      "linear-gradient(125deg, #F0F3FF 0%, #F4F1FF 52%, #EAE5FF 100%)",
                  }}
                >
                  <h3 className="text-[20px] font-bold text-[#0F172A]">
                    {block.title}
                  </h3>
                  <p className="mt-1.5 text-[15.5px] font-medium text-[#111827]">
                    {block.lead}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {block.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[14.5px] text-[#1E293B]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A] stroke-[2.2]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom 3 Purple-Blue Stat Cards with White L-Notch Wrapper */}
            <div className="mt-5 lg:mt-6 lg:ml-auto lg:w-[64.5%] relative z-10 lg:bg-white lg:pt-4 lg:pl-4 lg:rounded-tl-[24px]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {VISION_MISSION.stats.map((st, i) => (
                  <motion.div
                    key={st.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex flex-col justify-center rounded-[16px] px-6 py-7 lg:h-[168px] text-white shadow-[0_12px_28px_rgba(109,96,224,0.22)]"
                    style={{
                      background:
                        "linear-gradient(150deg, #91C0FF 0%, #747AF6 55%, #6D60E0 100%)",
                    }}
                  >
                    <div className="text-[36px] sm:text-[40px] font-semibold leading-none tracking-tight">
                      {st.value}
                    </div>
                    <div className="mt-2.5 text-[16px] sm:text-[17.5px] font-normal text-white/95">
                      {st.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section
        className="relative overflow-hidden py-14 sm:py-20"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 62%, #E5E8FF 0%, #EFF5FF 48%, #FFFFFF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
              Our Values
            </h2>
            <p className="mt-2.5 text-[17px] sm:text-[23px] font-medium text-[#111827]">
              The principles that guide how we learn, innovate and create impact.
            </p>
          </div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {OUR_VALUES.map((val, idx) => (
              <motion.article
                key={val.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative overflow-hidden rounded-[18px] border border-[#EAEEFF] bg-white px-7 py-8 sm:px-9 sm:py-9 shadow-[0_10px_30px_rgba(99,102,241,0.06)] transition-transform duration-200 hover:-translate-y-1"
              >
                <h3 className="text-[19px] sm:text-[21px] font-bold text-[#0F172A]">
                  {val.title}
                </h3>
                <div className="mt-3 h-[2px] w-[112px] rounded-full bg-[#6D60E0]" />
                <p className="relative z-10 mt-5 max-w-[82%] text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#1E293B]">
                  {val.description}
                </p>

                {/* Faint oversize numeral watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-5 right-6 text-[112px] sm:text-[132px] font-bold leading-none text-[#E9F2FF]"
                >
                  {val.number}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
