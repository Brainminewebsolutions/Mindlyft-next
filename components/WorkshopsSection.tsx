"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { WORKSHOPS } from "@/content/homepageData";

export default function WorkshopsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const instructorName = (instructor: string) => instructor.split("·")[0].trim();

  return (
    <section id="workshops" className="relative bg-[#F8F7FB] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-[30px] sm:text-[39.5px] font-extrabold tracking-tight text-[#312D63]">
            WORKSHOPS &amp; WEBINARS
          </h2>
          <p className="mt-2.5 text-[19px] sm:text-[24.9px] font-medium text-[#403A82]">
            FREE AI WORKSHOPS AND WEBINARS IN PUNE
          </p>
          <p className="mx-auto mt-3 max-w-[1080px] text-[15.5px] sm:text-[18.7px] text-[#312D63]/85">
            Experience our teaching, labs and faculty firsthand through free
            workshops. Available at Akurdi campus and online.
          </p>
        </motion.div>

        {/* Desktop 8-Panel Horizontal Expanding Accordion */}
        <div className="mt-8 hidden lg:flex h-[411px] w-full gap-[18px]">
          {WORKSHOPS.map((item, idx) => {
            const isExpanded = idx === activeIndex;
            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  flex: isExpanded ? "3.88 1 0%" : "1 1 0%",
                }}
                className="relative h-full overflow-hidden rounded-[18px] bg-black cursor-pointer shadow-md"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="eager"
                  className={`object-cover object-center transition-transform duration-700 ${
                    isExpanded ? "scale-100" : "scale-105"
                  }`}
                />

                {/* Overlay Gradient */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: isExpanded
                      ? "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.45) 52%, rgba(0,0,0,0.92) 100%)"
                      : "linear-gradient(180deg, rgba(0,0,0,0.36) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.78) 100%)",
                  }}
                />

                {/* Expanded Horizontal Card Details */}
                <AnimatePresence>
                  {isExpanded ? (
                    <motion.div
                      key="expanded-content"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      transition={{ duration: 0.28, delay: 0.06 }}
                      className="absolute inset-x-0 bottom-0 p-6 text-white"
                    >
                      <h3 className="text-[24px] font-bold leading-tight text-white">
                        {item.title}
                      </h3>
                      <div className="mt-3 flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
                        <div className="w-full min-w-0 sm:max-w-[245px] sm:flex-1">
                          <p className="line-clamp-4 text-[12.3px] leading-[1.48] text-white/90 sm:line-clamp-none">
                            {item.description}
                          </p>
                          <p className="mt-2.5 text-[12.3px] font-medium text-white/95">
                            {item.dateTime}
                          </p>
                        </div>

                        <span className="max-w-full whitespace-normal break-words rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold leading-snug text-black shadow-sm sm:max-w-[48%] sm:text-center sm:text-[13px]">
                          {instructorName(item.instructor)}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed-label"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 flex items-center justify-center p-2"
                    >
                      <span className="writing-vertical-rl text-center text-[16px] font-bold leading-snug text-white drop-shadow-sm select-none">
                        {item.title}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Tablet & Mobile Interactive Workshop Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {WORKSHOPS.map((item, idx) => {
            const isExpanded = idx === activeIndex;
            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative overflow-hidden rounded-[16px] bg-black text-white cursor-pointer transition-all ${
                  isExpanded ? "h-[300px] sm:col-span-2" : "h-[160px]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  {isExpanded && (
                    <>
                      <p className="mt-1.5 text-xs text-white/90">
                        {item.description}
                      </p>
                      <div className="mt-3 flex flex-col items-start gap-2">
                        <span className="text-xs text-white/85">
                          {item.dateTime}
                        </span>
                        <span className="max-w-full whitespace-normal break-words rounded-full bg-white px-3 py-1 text-xs font-semibold leading-snug text-black">
                          {instructorName(item.instructor)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
