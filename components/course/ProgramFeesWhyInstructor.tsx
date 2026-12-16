"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Clock,
  Minus,
  Plus,
} from "lucide-react";
import type { CourseProgramData } from "@/content/programsData";
import styles from "@/components/course/CourseMotion.module.css";

interface ProgramFeesWhyInstructorProps {
  program: CourseProgramData;
  selectedBatch: string;
  onReserveBatch: (batch: string) => void;
  onOpenCounselling: (context?: string) => void;
}

export default function ProgramFeesWhyInstructor({
  program,
  selectedBatch,
  onReserveBatch,
  onOpenCounselling,
}: ProgramFeesWhyInstructorProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const scrollToForm = () => {
    const el = document.getElementById("demo-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const input = document.getElementById("demo-full-name");
    setTimeout(() => input?.focus(), 350);
  };

  const handleWhyPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${
      (0.5 - y / r.height) * 7
    }deg) rotateY(${(x / r.width - 0.5) * 7}deg) translateY(-8px)`;
  };

  const handleWhyPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const hasPlusGst = program.feeDetails.some((d) =>
    d.value.includes("+ GST")
  );

  return (
    <>
      {/* Fees, Duration and Batch Details */}
      <section id="fees" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
              Fees &amp; Schedule
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
              Fees, duration and batch details
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 rounded-[22px] border border-[#E7EBFF] bg-[#F8FAFF] p-6 sm:p-8 shadow-sm"
            >
              <div className="divide-y divide-[#E2E8F0]">
                {program.feeDetails.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4 items-baseline py-4 first:pt-0 last:pb-0 text-left rounded-lg px-2 -mx-2 transition-colors hover:bg-white/80"
                  >
                    <span className="text-[14.5px] font-semibold text-[#64748B]">
                      {row.label}
                    </span>
                    <span className="text-[15.5px] font-medium text-[#0F172A] leading-relaxed">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              whileHover={{ y: -4 }}
              className="lg:col-span-5 flex flex-col justify-between rounded-[22px] border border-[#E7EBFF] p-7 sm:p-9 shadow-[0_14px_40px_rgba(109,96,224,0.08)] transition-shadow hover:shadow-[0_20px_48px_rgba(83,76,159,0.16)]"
              style={{
                background:
                  "linear-gradient(142deg, #ECF4FF 0%, #E7EEFF 52%, #DFD8FF 100%)",
              }}
            >
              <div>
                <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[13px] font-semibold text-[#003385] shadow-sm">
                  Programme fee
                </span>
                <div className="mt-5 text-[36px] sm:text-[42px] font-extrabold tracking-tight text-[#003181]">
                  {program.feeAmount}{" "}
                  {hasPlusGst && (
                    <span className="text-[20px] sm:text-[22px] font-semibold text-[#1E293B]">
                      + GST
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#1E293B]">
                  {program.feeNote}
                </p>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="w-full rounded-[12px] px-6 py-3.5 text-[16.5px] font-semibold text-white shadow-[0_10px_22px_rgba(79,70,229,0.26)] transition hover:brightness-105 cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(90deg, #9855FF 0%, #4E78FF 52%, #006BFF 100%)",
                  }}
                >
                  {program.primaryCtaLabel}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCounselling(`Fee & Batch Enquiry — ${program.title}`)
                  }
                  className="w-full rounded-[12px] border border-[#0F172A] bg-white/75 px-6 py-3.5 text-[16px] font-medium text-[#0F172A] transition hover:bg-white cursor-pointer"
                >
                  {program.secondaryCtaLabel}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career Opportunities / Roles */}
      {program.careerRoles && program.careerRoles.length > 0 && (
        <section
          id="careers"
          className="py-14 sm:py-18"
          style={{
            background:
              "linear-gradient(180deg, #CCE7FF 0%, #D9E4FF 55%, #DDD5FF 100%)",
          }}
        >
          <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                Careers
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                {program.careerRolesTitle ?? "Career Opportunities"}
              </h2>
              <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
                Roles employers are actively recruiting for:
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {program.careerRoles.map((roleName) => (
                <div
                  key={roleName}
                  className="flex items-center gap-3.5 rounded-[14px] bg-white px-5 py-4 shadow-[0_6px_18px_rgba(15,23,42,0.05)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#003385]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <span className="text-[16px] font-semibold text-[#0F172A]">
                    {roleName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why learn at MindLyft AI (3-over-2 Bento with Cursor Spotlight & 3D Tilt) */}
      {program.whyMindLyft && program.whyMindLyft.length > 0 && (
        <section
          id="why"
          className="relative overflow-x-clip bg-[#312D63] py-20 sm:py-24 text-[#F8F7FB] text-center"
        >
          <div className={styles.ambientOrb} aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[13.5px] font-semibold uppercase tracking-[0.06em] text-[#E7E4F6]">
                MINDLYFT AI
              </span>
              <h2
                className={`mx-auto mt-2.5 w-fit max-w-full text-[30px] sm:text-[42px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#F8F7FB] ${styles.shineCard} ${styles.shineLoop}`}
              >
                Why learn at MindLyft AI
              </h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-6 gap-7 text-left">
              {program.whyMindLyft.map((item, idx) => {
                const spanClass =
                  idx >= 3 ? "lg:col-span-3" : "lg:col-span-2";
                return (
                  <motion.article
                    key={item.number}
                    initial={{ opacity: 0, y: 42 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.12,
                      ease: [0.2, 1.3, 0.4, 1],
                    }}
                    onPointerMove={handleWhyPointerMove}
                    onPointerLeave={handleWhyPointerLeave}
                    className={`group ${spanClass} rounded-[24px] p-8 text-[#312D63] ${styles.whyCard}`}
                  >
                    <b className="mb-5 grid h-[54px] w-[54px] place-items-center rounded-full bg-[#E7E4F6] text-[17px] font-extrabold text-[#403A82] transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#403A82] group-hover:text-[#F8F7FB]">
                      {item.number}
                    </b>
                    <h3 className="mb-2.5 text-[20px] sm:text-[21px] font-bold leading-[1.38] text-[#312D63]">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.75] text-[#312D63]/90">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Your Instructor Card */}
      {program.instructor && (
        <section id="instructor" className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div
              className="rounded-[24px] p-6 sm:p-10 lg:px-12 lg:py-11 shadow-[0_14px_40px_rgba(109,96,224,0.08)]"
              style={{
                background:
                  "linear-gradient(118deg, #EDF3FF 0%, #E7E6FF 48%, #DED5FF 100%)",
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                    Your instructor
                  </p>
                  <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold leading-[1.25] text-[#003385]">
                    {program.instructor.name}
                  </h2>
                  <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#111827]">
                    {program.instructor.bio}
                  </p>

                  <div className="mt-6 rounded-[14px] bg-white/85 p-5 shadow-sm">
                    <h3 className="text-[17px] font-bold text-[#0F172A]">
                      {program.instructor.enquiryTitle}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-[#334155]">
                      {program.instructor.enquiryDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={scrollToForm}
                        className="rounded-[12px] px-6 py-3 text-[16px] font-semibold text-white shadow-[0_10px_22px_rgba(79,70,229,0.26)] transition hover:brightness-105 cursor-pointer"
                        style={{
                          background:
                            "linear-gradient(90deg, #9855FF 0%, #4E78FF 52%, #006BFF 100%)",
                        }}
                      >
                        {program.primaryCtaLabel}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenCounselling(
                            `Talk to a Counsellor — ${program.title}`
                          )
                        }
                        className="rounded-[12px] border border-[#0F172A] bg-white px-5 py-3 text-[16px] font-medium text-[#0F172A] transition hover:bg-slate-50 cursor-pointer"
                      >
                        Talk to a counsellor
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 relative pb-5 lg:pb-0 group">
                  <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden rounded-[20px] shadow-md">
                    <Image
                      src="/images/course-instructor.jpg"
                      alt={`${program.instructor.name} teaching at MindLyft AI`}
                      fill
                      loading="eager"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-3 lg:mt-0 lg:absolute lg:-bottom-4 lg:-left-8 inline-flex items-center gap-2.5 rounded-[12px] bg-white px-5 py-3 text-[15.5px] sm:text-[16.5px] font-medium text-[#0F172A] shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
                  >
                    <Clock className="h-5 w-5 text-[#007CFF]" />
                    <span>{program.instructor.teachingBadge}</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Student Reviews (for IIT / certified programs) */}
      {program.studentReviews && program.studentReviews.length > 0 && (
        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                Student Reviews
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                Real experiences from learners
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {program.studentReviews.map((rev) => (
                <article
                  key={rev.name}
                  className="flex flex-col justify-between rounded-[18px] border border-[#E5E9F6] bg-[#F8FAFF] p-6 shadow-sm"
                >
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#1E293B]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3 pt-3 border-t border-slate-200/70">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#003385] text-[13px] font-bold text-white">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-[#0F172A]">
                        {rev.name}
                      </div>
                      <div className="text-[13px] text-[#64748B]">{rev.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Choose A Batch */}
      <section
        className="py-14 sm:py-20"
        style={{
          background:
            "linear-gradient(180deg, #CFE8FF 0%, #D9E6FF 55%, #DFDCFF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
              Choose A Batch That Fits Your Week
            </h2>
            <p className="mt-2.5 text-[15.5px] sm:text-[16px] text-[#111827]">
              Weekday and Weekend batches with live mentor guidance
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              {
                name: "Weekday batch",
                dotColor: "#E10500",
                subtitle: "Structured weekday schedule.",
                image: "/images/course-batch-weekday.jpg",
              },
              {
                name: "Weekend batch",
                dotColor: "#14AE00",
                subtitle: "Ideal for working professionals & students.",
                image: "/images/course-batch-weekend.jpg",
              },
            ].map((batch) => {
              const isSelected = selectedBatch === batch.name;
              return (
                <motion.article
                  key={batch.name}
                  whileHover={{ y: -5 }}
                  className={`group rounded-[20px] bg-white p-4 sm:p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all hover:shadow-[0_20px_44px_rgba(83,76,159,0.16)] ${
                    isSelected ? "ring-2 ring-[#6D60E0]" : ""
                  }`}
                >
                  <div className="relative h-[220px] sm:h-[285px] w-full overflow-hidden rounded-[14px] bg-[#EEF2FF]">
                    <Image
                      src={batch.image}
                      alt={batch.name}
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
                          "linear-gradient(90deg, #3B82F6 0%, #7C5CFA 100%)",
                      }}
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      {program.faqs.length > 0 && (
        <section
          id="faq"
          className="py-16 sm:py-22"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #E0E8FF 0%, #EEF4FF 48%, #FFFFFF 100%)",
          }}
        >
          <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0F172A]">
              Frequently Asked Questions
            </h2>

            <div className="mt-10 sm:mt-12 space-y-4">
              {program.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-[10px] bg-white transition-all duration-200 ${
                      isOpen
                        ? "border border-[#6D60E0] shadow-[0_8px_24px_rgba(109,96,224,0.08)]"
                        : "border border-[#EDF0FA] shadow-[0_6px_18px_rgba(15,23,42,0.04)]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6 text-left cursor-pointer"
                    >
                      <h3
                        className={`text-[18px] sm:text-[21px] font-bold leading-snug ${
                          isOpen ? "text-[#003385]" : "text-[#0F172A]"
                        }`}
                      >
                        {faq.question}
                      </h3>
                      <span className="shrink-0 text-[#0F172A]">
                        {isOpen ? (
                          <Minus className="h-5 w-5 stroke-[2.2]" />
                        ) : (
                          <Plus className="h-5 w-5 stroke-[2.2]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-8 sm:pb-7 text-[15.5px] sm:text-[16px] leading-[1.58] text-[#1E293B]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
