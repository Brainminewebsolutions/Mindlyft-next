"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Scale, ShieldCheck } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import HeroBulletList from "@/components/HeroBulletList";
import { LegalPageContent } from "@/content/legalData";

interface LegalPageClientProps {
  content: LegalPageContent;
}

export default function LegalPageClient({ content }: LegalPageClientProps) {
  const [activeId, setActiveId] = useState(content.sections[0]?.id ?? "");

  return (
    <SiteLayout>
      {() => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* 1. Cosmic Indigo Legal Header with Geometric Corner Grid */}
          <section
            className="relative overflow-hidden py-12 sm:py-16 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 52%, #171436 100%)",
            }}
          >
            {/* Architectural Corner Mesh */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.2) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
                maskImage:
                  "radial-gradient(ellipse 70% 80% at 85% 20%, black 20%, transparent 100%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="max-w-[780px]"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-sky-200 backdrop-blur-md">
                  <Scale className="h-3.5 w-3.5 text-sky-300" />
                  <span>{content.badge}</span>
                </span>

                <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.09] tracking-tight text-white">
                  {content.title}
                </h1>

                <HeroBulletList
                  className="mt-3 text-[15.5px] leading-[1.6] text-[#E7E4F6]/85 sm:text-[17.5px]"
                  items={content.subtitle}
                />

                {/* Quick Clause Jump Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {content.sections.slice(0, 6).map((sec, idx) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={() => setActiveId(sec.id)}
                      className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[12px] font-semibold text-[#E7E4F6] transition-all hover:border-sky-300/60 hover:bg-white/[0.14] hover:text-white"
                    >
                      0{idx + 1} · {sec.title}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. Sticky TOC + Structured Clause Reader */}
          <section className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px] py-10 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Table of Contents */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                <div className="rounded-[24px] border border-[#534C9F]/20 bg-white p-5 sm:p-6 shadow-[0_14px_38px_rgba(49,45,99,0.07)]">
                  <div className="flex items-center justify-between border-b border-[#E7E4F6] pb-3.5 mb-3.5">
                    <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#534C9F]">
                      Table of Contents
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#534C9F]" />
                  </div>

                  <nav aria-label="Document sections" className="space-y-1">
                    {content.sections.map((sec, idx) => {
                      const isActive = activeId === sec.id;
                      const num = String(idx + 1).padStart(2, "0");
                      return (
                        <a
                          key={sec.id}
                          href={`#${sec.id}`}
                          onClick={() => setActiveId(sec.id)}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] transition-all ${
                            isActive
                              ? "bg-[#312D63] font-bold text-white shadow-sm"
                              : "font-medium text-[#312D63]/80 hover:bg-[#EFEBF9] hover:text-[#312D63]"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-extrabold ${
                              isActive ? "text-sky-300" : "text-[#534C9F]"
                            }`}
                          >
                            {num}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>

                <div
                  className="rounded-[22px] p-6 text-white shadow-lg"
                  style={{
                    background:
                      "linear-gradient(145deg, #171436 0%, #312D63 60%, #534C9F 100%)",
                  }}
                >
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200">
                    Related Policies
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <Link
                      href={content.crossLinkHref}
                      className="inline-flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      <span>{content.crossLinkLabel}</span>
                      <ArrowRight className="h-4 w-4 text-sky-300" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      <span>Contact Legal Team</span>
                      <ArrowRight className="h-4 w-4 text-sky-300" />
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Clause Cards */}
              <div className="lg:col-span-8 space-y-5">
                {content.sections.map((sec, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <motion.section
                      key={sec.id}
                      id={sec.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.35 }}
                      onMouseEnter={() => setActiveId(sec.id)}
                      className="scroll-mt-24 rounded-[24px] border border-[#534C9F]/18 bg-white p-6 sm:p-8 shadow-[0_10px_30px_rgba(49,45,99,0.06)] transition-all hover:border-[#534C9F]/45"
                    >
                      <div className="flex items-center gap-3.5 border-b border-[#E7E4F6] pb-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFEBF9] text-[13px] font-extrabold text-[#534C9F]">
                          {num}
                        </span>
                        <h2 className="text-[20px] sm:text-[23px] font-extrabold text-[#312D63]">
                          {sec.title}
                        </h2>
                      </div>

                      <ul className="mt-5 space-y-3.5">
                        {sec.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#312D63]/85"
                          >
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#534C9F]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.section>
                  );
                })}

                <div className="rounded-[20px] border border-[#534C9F]/15 bg-white px-6 py-4 text-center text-[13.5px] font-semibold text-[#312D63]/70">
                  {content.copyright}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
