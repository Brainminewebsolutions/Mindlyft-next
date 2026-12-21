"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { FAQ_ITEMS } from "@/content/coursePageData";
import FAQSection from "@/components/FAQSection";

interface CourseBottomSectionsProps {
  selectedBatch: string;
  onReserveBatch: (batch: string) => void;
  onOpenCounselling: (context?: string) => void;
}

export default function CourseBottomSections({
  selectedBatch,
  onReserveBatch,
  onOpenCounselling,
}: CourseBottomSectionsProps) {
  void onOpenCounselling;
  const scrollToForm = () => {
    const el = document.getElementById("demo-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const input = document.getElementById("demo-full-name");
    setTimeout(() => input?.focus(), 350);
  };

  return (
    <>
      {/* A Certificate Backed by Real Work */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.3] text-[#0F172A]">
              A Certificate Backed
              <br className="hidden sm:inline" /> by Real Work, and Help Getting
              Hired
            </h2>
            <p className="mx-auto mt-3 max-w-[540px] text-[15.5px] sm:text-[16px] leading-[1.55] text-[#1E293B]">
              Earn the MindLyft AI Agentic AI, LLM &amp; Generative AI Systems
              certificate, issued with your capstone project link.
            </p>
          </div>

          <div className="mt-10 rounded-[20px] bg-[#F8F7FB] border border-[#E7E4F6] p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[285px] overflow-hidden rounded-[14px] bg-white shadow-sm">
                <Image
                  src="/images/course-certificate.jpg"
                  alt="Certificate backed by real work and placement support"
                  fill
                  loading="eager"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                {/* Support Perks Card */}
                <div className="rounded-[14px] bg-white p-6 sm:p-7 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 items-center">
                    <div className="flex items-center gap-3 text-[15.5px] sm:text-[16px] font-medium text-[#0F172A]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-white fill-[#14AE00]" />
                      <span>Resume &amp; LinkedIn support</span>
                    </div>
                    <div className="flex items-center gap-3 text-[15.5px] sm:text-[16px] font-medium text-[#0F172A]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-white fill-[#14AE00]" />
                      <span>GitHub portfolio review</span>
                    </div>
                    <div className="flex items-center gap-3 sm:col-span-2 text-[15.5px] sm:text-[16px] font-medium text-[#0F172A]">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-white fill-[#14AE00]" />
                      <span>Mock technical interviews with feedback</span>
                    </div>
                  </div>
                </div>

                {/* Career Roles Card */}
                <div className="flex flex-wrap lg:flex-nowrap items-center justify-around lg:justify-between gap-3 sm:gap-4 rounded-[14px] bg-white px-5 sm:px-7 py-6 shadow-sm">
                  <div className="flex items-center gap-2 text-[15.5px] xl:text-[17px] font-medium text-[#0F172A] whitespace-nowrap">
                    <span className="h-3 w-3 rounded-full bg-[#14AE00] shrink-0" />
                    <span>AI Engineer</span>
                  </div>
                  <div className="flex items-center gap-2 text-[15.5px] xl:text-[17px] font-medium text-[#0F172A] whitespace-nowrap">
                    <span className="h-3 w-3 rounded-full bg-[#307FFF] shrink-0" />
                    <span>LLM / GenAI Developer</span>
                  </div>
                  <div className="flex items-center gap-2 text-[15.5px] xl:text-[17px] font-medium text-[#0F172A] whitespace-nowrap">
                    <span className="h-3 w-3 rounded-full bg-[#E10500] shrink-0" />
                    <span>AI Automation Engineer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose A Batch Thats Fits Your Week */}
      <section
        className="py-14 sm:py-20"
        style={{
          background:
            "linear-gradient(180deg, #E7E4F6 0%, #F8F7FB 100%)",
        }}
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#312D63]">
              Choose A Batch Thats Fits Your Week
            </h2>
            <p className="mt-2.5 text-[15.5px] sm:text-[16px] text-[#111827]">
              Small batches · Jumbo Pass to re-attend a module in a later batch
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              {
                name: "Weekday batch",
                dotColor: "#E10500",
                subtitle: "Live classes at our Akurdi campus.",
                image: "/images/course-batch-weekday.jpg",
              },
              {
                name: "Weekend batch",
                dotColor: "#14AE00",
                subtitle: "Live classes at our Akurdi campus.",
                image: "/images/course-batch-weekend.jpg",
              },
            ].map((batch) => {
              const isSelected = selectedBatch === batch.name;
              return (
              <motion.div
                key={batch.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                whileHover={{ y: -6 }}
                className={`group rounded-[20px] bg-white p-4 sm:p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all hover:shadow-[0_20px_44px_rgba(83,76,159,0.16)] ${
                  isSelected ? "ring-2 ring-[#6D60E0]" : ""
                }`}
              >
                <div className="relative h-[220px] sm:h-[285px] w-full overflow-hidden rounded-[14px] bg-[#EEF2FF]">
                  <Image
                    src={batch.image}
                    alt={`${batch.name} at Akurdi campus`}
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3 px-1 pb-1">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#0F172A]">
                        {batch.name}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-2 text-[15.5px] text-[#111827]">
                        <span
                          className="h-3 w-3 rounded-full shrink-0"
                          style={{ backgroundColor: batch.dotColor }}
                        />
                        <span>{batch.subtitle}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onReserveBatch(batch.name)}
                      className="inline-flex items-center gap-2 rounded-[10px] px-5 py-2.5 text-[15.5px] font-medium text-white shadow-sm transition hover:brightness-105 cursor-pointer"
                      style={{
                        background:
                          "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                      }}
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learn In Person In Akurdi Bento */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
              Learn In Person In Akurdi
            </h2>
            <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
              Or Campus Is Opposite Akurdi Railway Station, Near PCCOE And DY
              Patil
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Bento Grid */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Top Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-5 flex min-h-[205px] flex-col justify-between rounded-[16px] bg-[#E7E4F6] p-6">
                  <div className="text-[44px] sm:text-[50px] font-bold leading-none text-[#312D63]">
                    120
                  </div>
                  <div>
                    <div className="mb-3 h-[1px] w-full bg-[#534C9F]/45" />
                    <div className="text-[17px] text-[#312D63]">
                      Hours of live classes
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 flex min-h-[205px] flex-col justify-between rounded-[16px] bg-[#F6F6F6] p-6">
                  <div>
                    <h3 className="text-[26px] sm:text-[30px] font-bold text-[#0F172A]">
                      One clear fee.
                    </h3>
                    <p className="mt-2 text-[18px] text-[#1E293B]">
                      Ask about fees, EMIs and offers.
                    </p>
                  </div>
                  <div>
                    <div className="mb-3 h-[1px] w-full bg-[#6D60E0]/55" />
                    <a
                      href="https://maps.google.com/?q=ABC+Tiara+Akurdi+Railway+Station+Road+Pradhikaran+Nigdi+Pune+411035"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[17px] font-medium text-[#0F172A] hover:text-[#003385]"
                    >
                      <MapPin className="h-5 w-5 text-[#0F172A]" />
                      <span>Get directions</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 flex-1">
                <div className="sm:col-span-3 flex min-h-[255px] flex-col justify-between rounded-[16px] bg-[#F6F6F6] p-6">
                  <div className="text-[34px] sm:text-[38px] font-bold leading-none text-[#003385]">
                    Free
                  </div>
                  <div>
                    <div className="mb-3 h-[1px] w-full bg-[#6D60E0]/55" />
                    <div className="text-[17px] text-[#0F172A]">Jumbo Pass</div>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col justify-between rounded-[16px] bg-[#F6F6F6] p-6">
                  <h3 className="text-[26px] sm:text-[28px] font-bold text-[#0F172A]">
                    Included
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[16.5px] text-[#111827]">
                    {[
                      "Projects & capstone",
                      "Code reviews",
                      "Career support",
                      "Course material",
                      "Certificate",
                    ].map((inc) => (
                      <li key={inc} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 shrink-0 text-[#0F172A] stroke-[2.2]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className="cta-gradient sm:col-span-4 flex min-h-[255px] flex-col justify-between rounded-[16px] p-6 text-left text-white shadow-[0_12px_28px_rgba(49,45,99,0.25)] transition hover:brightness-105 cursor-pointer"
                >
                  <div className="text-[24px] sm:text-[26px] font-bold leading-[1.2]">
                    Book a free Demo
                  </div>
                  <div className="w-full">
                    <div className="mb-3 h-[1px] w-full bg-white/80" />
                    <div className="text-[17px] text-white">
                      Meet Your Mentor
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Classroom Photo */}
            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full overflow-hidden rounded-[18px] shadow-sm">
              <Image
                src="/images/course-campus.jpg"
                alt="Live in-person AI classroom session at Akurdi campus"
                fill
                loading="eager"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        id="faq"
        items={FAQ_ITEMS}
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, #E7E4F6 0%, #F8F7FB 50%, #FFFFFF 100%)",
        }}
      />
    </>
  );
}
