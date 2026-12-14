"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERTISE_ITEMS } from "@/content/aboutData";

export default function AboutExpertisePartners() {
  return (
    <>
      {/* Our Expertise, Your Future */}
      <section className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
            Our Expertise, Your Future
          </h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {EXPERTISE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-[20px] border border-[#E5ECFA] p-5 shadow-[0_8px_28px_rgba(148,163,184,0.12)] transition-transform duration-300 hover:-translate-y-1.5"
                style={{
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 48%, #CBE0FF 100%)",
                }}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="eager"
                    className="object-cover"
                  />
                </div>
                <div className="pt-5 pb-2 px-1">
                  <h3 className="text-[16.5px] sm:text-[17.5px] font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#1E293B]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners */}
      <section
        className="relative overflow-hidden py-14 sm:py-18"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 48% 50%, #E3ECFF 0%, #EFF4FF 55%, #FFFFFF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Blue-Purple Gradient Box */}
            <div
              className="lg:col-span-6 rounded-[18px] px-8 py-10 sm:px-12 sm:py-12 text-white flex flex-col justify-center shadow-[0_14px_34px_rgba(109,96,224,0.22)]"
              style={{
                background:
                  "linear-gradient(155deg, #8AB7FD 0%, #747BF6 52%, #6D60E0 100%)",
              }}
            >
              <h2 className="text-[30px] sm:text-[38px] font-bold leading-tight">
                Our Partners
              </h2>
              <p className="mt-3 max-w-[440px] text-[18px] sm:text-[22px] leading-[1.42] text-white/95">
                With acknowledgement and support from trusted institutions.
              </p>
            </div>

            {/* Right 2 Partner Logo Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-5 sm:gap-7">
              <div className="flex min-h-[180px] sm:min-h-[235px] items-center justify-center rounded-[18px] border border-[#EDF0FA] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition-transform duration-200 hover:-translate-y-1">
                <Image
                  src="/images/about-partner-homi.png"
                  alt="Homi Lab"
                  width={165}
                  height={165}
                  className="h-[110px] sm:h-[145px] w-auto object-contain"
                />
              </div>
              <div className="flex min-h-[180px] sm:min-h-[235px] items-center justify-center rounded-[18px] border border-[#EDF0FA] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] transition-transform duration-200 hover:-translate-y-1">
                <Image
                  src="/images/about-partner-kalam.png"
                  alt="Dr. A.P.J. Abdul Kalam Centre"
                  width={185}
                  height={165}
                  className="h-[115px] sm:h-[150px] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Members Work With */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[28px] sm:text-[39.5px] font-extrabold tracking-tight text-[#003385]">
            Our Members Work With
          </h2>

          <div className="mt-10 sm:mt-12 space-y-4">
            {/* Row 1 seamless marquee */}
            <div className="relative overflow-hidden rounded-[6px] bg-[#F3F2FF] py-2">
              <motion.div
                className="flex w-max items-center"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 36 }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    className="relative h-[68px] sm:h-[96px] aspect-[1350/110] shrink-0"
                  >
                    <Image
                      src="/images/about-members-row1.png"
                      alt="Institutional partner logos row 1"
                      fill
                      loading="eager"
                      className="object-fill"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Row 2 opposing marquee */}
            <div className="relative overflow-hidden rounded-[6px] bg-[#F3F2FF] py-2">
              <motion.div
                className="flex w-max items-center"
                animate={{ x: ["-50%", "0%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 38 }}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    className="relative h-[68px] sm:h-[96px] aspect-[1350/110] shrink-0"
                  >
                    <Image
                      src="/images/about-members-row2.png"
                      alt="Institutional partner logos row 2"
                      fill
                      loading="eager"
                      className="object-fill"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
