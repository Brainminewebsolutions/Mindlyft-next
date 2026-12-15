"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/content/homepageData";

export default function TestimonialsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });

  useEffect(() => {
    if (isPaused || !inView) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, inView]);

  // Compute visible sequence starting at activeSlide so clicking any segment smoothly shifts the row
  const shiftPx = activeSlide * 586;

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden bg-black py-20 sm:py-24 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3D Dotted Wave Particle Texture Background */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <Image
          src="/images/testimonials-dots-bg.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Subtle radial edge vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="px-4 text-center"
        >
          <h2
            className="text-[32px] sm:text-[39.5px] font-extrabold tracking-wide bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #B2B8C2 0%, #5F91F5 100%)",
            }}
          >
            TESTIMONIALS
          </h2>
          <p className="mt-1.5 text-[20px] sm:text-[24.9px] font-normal text-white">
            What our Students Say About Us
          </p>
          <p className="mt-2.5 text-[15px] sm:text-[18.7px] text-white/85">
            Real stories from real people who transformed their careers with
            MindLyft AI.
          </p>
        </motion.div>

        {/* Horizontal Carousel Viewport */}
        <div className="mt-12 overflow-hidden pl-4 sm:pl-10 lg:pl-[158px]">
          <motion.div
            className="flex gap-8 sm:gap-[48px]"
            animate={{ x: -shiftPx }}
            transition={{ type: "spring", stiffness: 170, damping: 25 }}
          >
            {/* Duplicate slice at end so carousel never leaves empty right space on later slides */}
            {[...TESTIMONIALS, ...TESTIMONIALS.slice(0, 2)].map(
              (item, index) => (
                <article
                  key={`${item.id}-${index}`}
                  onClick={() => setActiveSlide(index % TESTIMONIALS.length)}
                  className="flex w-[320px] sm:w-[538px] min-h-[326px] shrink-0 flex-col sm:flex-row items-center gap-6 cursor-pointer group rounded-[20px] border border-transparent p-2 -m-2 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.03]"
                >
                  {/* Rounded Portrait Card */}
                  <div
                    className="relative h-[290px] w-full sm:h-[326px] sm:w-[290px] shrink-0 overflow-hidden rounded-[16px] shadow-xl transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-[0_20px_44px_rgba(95,145,245,0.22)]"
                    style={{ background: item.backdrop }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      loading="eager"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Quote & Rating Details */}
                  <div className="flex flex-col justify-center text-left pr-2">
                    <h3 className="text-[21.9px] font-bold text-[#99C0FF]">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-[12.2px] leading-[1.62] text-white/90">
                      {item.quote}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-[#FFA411]">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="h-3.5 w-3.5 fill-[#FFA411] text-[#FFA411] transition-transform duration-300 group-hover:scale-110"
                          />
                        ))}
                      </div>
                      <span className="text-[12px] font-semibold text-white">
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </article>
              )
            )}
          </motion.div>
        </div>

        {/* 7 Interactive Progress Bar Segments Matching Figma PDF */}
        <div className="mt-12 flex items-center justify-center gap-2 px-4 sm:px-10">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}: ${item.name}`}
                onClick={() => setActiveSlide(idx)}
                className="relative h-[4px] flex-1 max-w-[162px] rounded-full bg-[#4B516F] overflow-hidden cursor-pointer transition-opacity hover:opacity-90"
              >
                {isActive && (
                  <motion.span
                    layoutId="testimonial-progress-active"
                    className="absolute inset-0 rounded-full bg-[#2B59FF]"
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
