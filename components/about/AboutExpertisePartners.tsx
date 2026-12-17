"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cpu, GraduationCap, ShieldCheck } from "lucide-react";
import AutoManualRail, {
  AutoManualRailHandle,
} from "@/components/about/AutoManualRail";
import { PARTNERS_DATA, WHAT_WE_DO } from "@/content/aboutData";

const TRACK_ICONS = [GraduationCap, ShieldCheck, Cpu];

export default function AboutExpertisePartners() {
  const [activeTrack, setActiveTrack] = useState(0);
  const whatWeDoRef = useRef<HTMLElement | null>(null);
  const collabTopRailRef = useRef<AutoManualRailHandle | null>(null);
  const collabBottomRailRef = useRef<AutoManualRailHandle | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !whatWeDoRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".js-wwd-track",
        { y: 14 },
        {
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: whatWeDoRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, whatWeDoRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* What We Do: Clean Interactive 3-Pillar Architecture */}
      <section ref={whatWeDoRef} id="what-we-do" className="bg-[#F8F7FB] pt-10 pb-12 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#E7E4F6]/65 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
              {WHAT_WE_DO.eyebrow}
            </span>
            <h2 className="mt-3.5 text-[30px] sm:text-[42px] font-extrabold tracking-tight text-[#312D63]">
              {WHAT_WE_DO.heading}
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Visual Showcase with Clip Reveal & Track Caption */}
            <div className="js-wwd-image group lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-[26px] border border-[#534C9F]/35 p-3 shadow-[0_22px_52px_rgba(49,45,99,0.18)]"
                style={{
                  background:
                    "linear-gradient(145deg, #171436 0%, #312D63 60%, #403A82 100%)",
                }}
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-[#0A0F29]">
                  <Image
                    src={WHAT_WE_DO.image}
                    alt={WHAT_WE_DO.imageAlt}
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(23,20,54,0) 0%, rgba(23,20,54,0.94) 70%)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={WHAT_WE_DO.tracks[activeTrack].number}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11.5px] font-semibold text-sky-200 backdrop-blur-md">
                          {WHAT_WE_DO.tracks[activeTrack].badge}
                        </span>
                        <p className="mt-2 text-[19px] font-bold text-white">
                          {WHAT_WE_DO.tracks[activeTrack].title}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive 3-Track List */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {WHAT_WE_DO.tracks.map((track, idx) => {
                const isSelected = idx === activeTrack;
                const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                return (
                  <button
                    key={track.number}
                    type="button"
                    onClick={() => setActiveTrack(idx)}
                    onMouseEnter={() => setActiveTrack(idx)}
                    className={`js-wwd-track group relative w-full overflow-hidden text-left rounded-[22px] border p-6 sm:p-7 transition-all duration-250 cursor-pointer ${
                      isSelected
                        ? "border-[#534C9F] bg-white shadow-[0_16px_38px_rgba(83,76,159,0.14)]"
                        : "border-[#534C9F]/15 bg-white/80 hover:border-[#534C9F]/45 hover:bg-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="whatwedo-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-y-4 left-0 w-1 rounded-r-full bg-[#534C9F]"
                      />
                    )}
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] transition-colors duration-250 ${
                          isSelected
                            ? "bg-[#403A82] text-white shadow-sm"
                            : "bg-[#E7E4F6] text-[#312D63]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                            {track.number} · {track.subtitle}
                          </span>
                          <span className="rounded-full bg-[#EFEBF9] px-3 py-0.5 text-[11.5px] font-semibold text-[#403A82]">
                            {track.badge}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-[19px] sm:text-[21px] font-bold text-[#312D63]">
                          {track.title}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#312D63]/80">
                          {track.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Partners & Auto + Manual Strategic Collaborations */}
      <section
        className="relative overflow-hidden py-12 sm:py-16"
        style={{
          background:
            "linear-gradient(180deg, #EFEBF9 0%, #E7E4F6 50%, #F8F7FB 100%)",
        }}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div
              className="lg:col-span-5 flex flex-col justify-center rounded-[26px] px-7 py-9 sm:px-10 sm:py-11 text-white shadow-[0_20px_48px_rgba(49,45,99,0.22)]"
              style={{
                background:
                  "linear-gradient(135deg, #252150 0%, #312D63 55%, #403A82 100%)",
              }}
            >
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-sky-300">
                {PARTNERS_DATA.eyebrow}
              </span>
              <h2 className="mt-3 text-[28px] sm:text-[36px] font-extrabold leading-tight text-white">
                {PARTNERS_DATA.heading}
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.6] text-[#E7E4F6]/85">
                Building accessible scientific curiosity, applied AI engineering,
                and national innovation pathways together.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {PARTNERS_DATA.partners.map((partner) => (
                <div
                  key={partner.name}
                  className="group relative flex flex-col items-center justify-center overflow-hidden rounded-[26px] border border-[#534C9F]/20 bg-white p-7 text-center shadow-[0_12px_32px_rgba(49,45,99,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#534C9F]/55 hover:shadow-[0_20px_44px_rgba(83,76,159,0.16)]"
                >
                  <div className="relative flex h-[130px] sm:h-[148px] w-full items-center justify-center">
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      width={175}
                      height={145}
                      className="max-h-[125px] sm:max-h-[140px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#312D63]">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#403A82]/80">
                    {partner.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Members Work With: Auto + Manual Bidirectional Marquee */}
          <div className="mt-12 sm:mt-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white/85 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {PARTNERS_DATA.collaborationsEyebrow}
                </span>
                <h3 className="mt-3 text-[26px] sm:text-[36px] font-extrabold tracking-tight text-[#312D63]">
                  {PARTNERS_DATA.collaborationsHeading}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Scroll collaboration logos left"
                  onClick={() => {
                    collabTopRailRef.current?.scrollBy(-320);
                    collabBottomRailRef.current?.scrollBy(320);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll collaboration logos right"
                  onClick={() => {
                    collabTopRailRef.current?.scrollBy(320);
                    collabBottomRailRef.current?.scrollBy(-320);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#534C9F]/30 bg-white text-[#312D63] transition-colors hover:bg-[#403A82] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative mt-7 space-y-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-20 bg-gradient-to-r from-[#EAE6F7] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-20 bg-gradient-to-l from-[#EAE6F7] to-transparent"
              />

              <AutoManualRail
                ref={collabTopRailRef}
                loop
                speed={54}
                direction="left"
                ariaLabel="Government, space, and global institutional collaborations"
                trackClassName="flex items-center gap-4 sm:gap-5"
                className="py-2"
              >
                {PARTNERS_DATA.collaborationsRow1.map((logo) => (
                  <div
                    key={logo.name}
                    title={logo.name}
                    className="group flex h-[92px] sm:h-[108px] min-w-[164px] sm:min-w-[196px] shrink-0 items-center justify-center rounded-[18px] border border-[#534C9F]/15 bg-[#F7F4FE] px-6 sm:px-7 py-3 shadow-[0_10px_24px_rgba(49,45,99,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/45 hover:bg-white hover:shadow-[0_16px_34px_rgba(83,76,159,0.16)]"
                  >
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      loading="eager"
                      draggable={false}
                      className="max-h-[56px] sm:max-h-[68px] w-auto max-w-[230px] sm:max-w-[270px] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </AutoManualRail>

              <AutoManualRail
                ref={collabBottomRailRef}
                loop
                speed={48}
                direction="right"
                ariaLabel="University, science education, and media collaborations"
                trackClassName="flex items-center gap-4 sm:gap-5"
                className="py-2"
              >
                {PARTNERS_DATA.collaborationsRow2.map((logo) => (
                  <div
                    key={logo.name}
                    title={logo.name}
                    className="group flex h-[92px] sm:h-[108px] min-w-[164px] sm:min-w-[196px] shrink-0 items-center justify-center rounded-[18px] border border-[#534C9F]/15 bg-[#F7F4FE] px-6 sm:px-7 py-3 shadow-[0_10px_24px_rgba(49,45,99,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/45 hover:bg-white hover:shadow-[0_16px_34px_rgba(83,76,159,0.16)]"
                  >
                    <Image
                      src={logo.image}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      loading="eager"
                      draggable={false}
                      className="max-h-[56px] sm:max-h-[68px] w-auto max-w-[230px] sm:max-w-[270px] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </AutoManualRail>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {PARTNERS_DATA.institutions.map((inst) => (
                <motion.span
                  key={inst}
                  whileHover={{ y: -3, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="rounded-full border border-[#534C9F]/20 bg-white/90 px-4 py-1.5 text-[12.5px] font-semibold text-[#312D63] shadow-xs transition-colors hover:border-[#534C9F] hover:bg-[#403A82] hover:text-white cursor-default"
                >
                  {inst}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
