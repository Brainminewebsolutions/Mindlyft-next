"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Check, CheckCircle2, ChevronDown } from "lucide-react";
import { COURSE_HERO, HERO_STAT_STRIP } from "@/content/coursePageData";
import { submitLead } from "@/lib/submit-lead";

interface CourseHeroSectionProps {
  selectedBatch: string;
  onChangeBatch: (batch: string) => void;
  highlightFormKey: number;
  onDownloadSyllabus: () => void;
  eyebrow?: string;
  headline?: React.ReactNode;
  description?: string;
  showPills?: boolean;
  stats?: Array<{ value: string; label: string }>;
}

export default function CourseHeroSection({
  selectedBatch,
  onChangeBatch,
  highlightFormKey,
  onDownloadSyllabus,
  eyebrow = COURSE_HERO.eyebrow,
  headline = COURSE_HERO.headline,
  description = COURSE_HERO.description,
  showPills = true,
  stats = HERO_STAT_STRIP,
}: CourseHeroSectionProps) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [isWhatsapp, setIsWhatsapp] = useState(true);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const focusDemoForm = () => {
    const formEl = document.getElementById("demo-form");
    formEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    const nameInput = document.getElementById("demo-full-name");
    setTimeout(() => nameInput?.focus(), 350);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmissionError("");
    try {
      await submitLead({
        formName: "Course demo enquiry",
        name: fullName,
        email,
        phone: mobile,
        message: `Batch: ${selectedBatch || "Not selected"}\nRole: ${role || "Not specified"}`,
      });
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "We couldn't send your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-white pt-4 pb-8 sm:pt-7 sm:pb-10">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[22px] sm:rounded-[28px] border border-[#E7E4F6] p-6 sm:p-10 lg:px-12 lg:py-11 shadow-[0_14px_42px_rgba(49,45,99,0.08)]"
            style={{
              background:
                "linear-gradient(142deg, #F8F7FB 0%, #EFEBF9 52%, #E7E4F6 100%)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Program Overview */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <p className="text-[12.5px] sm:text-[13.5px] font-semibold tracking-[0.06em] text-[#534C9F] uppercase">
                  {eyebrow}
                </p>

                <h1 className="mt-3.5 text-[30px] sm:text-[40px] xl:text-[44px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]">
                  {headline}
                </h1>

                <p className="mt-4 max-w-[590px] text-[15px] sm:text-[16px] leading-[1.6] text-[#111827]">
                  {description}
                </p>

                {/* Optional Feature Pills */}
                {showPills && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {COURSE_HERO.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-[10px] px-4 py-2 text-[14.5px] sm:text-[15.5px] font-medium text-white shadow-[0_6px_16px_rgba(0,124,255,0.24)]"
                        style={{
                          background:
                            "linear-gradient(90deg, #007CFF 0%, #1678FF 100%)",
                        }}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Primary CTAs aligned on one line */}
                <div className="mt-7 flex flex-wrap sm:flex-nowrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={focusDemoForm}
                    className="whitespace-nowrap rounded-[12px] px-5 py-3.5 text-[15.5px] sm:text-[16.5px] font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition-all duration-200 hover:brightness-105 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                    }}
                  >
                    Book A Free Demo Class
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onDownloadSyllabus}
                    className="group/dl inline-flex whitespace-nowrap items-center gap-2 rounded-[12px] border border-[#312D63] bg-white/75 px-5 py-3.5 text-[15.5px] sm:text-[16.5px] font-medium text-[#312D63] transition-all hover:bg-white cursor-pointer"
                  >
                    <span>Download the Syllabus</span>
                    <ArrowDown className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover/dl:translate-y-0.5" />
                  </motion.button>
                </div>

                <p className="mt-4 text-[15px] sm:text-[16px] font-normal text-[#111827]">
                  {COURSE_HERO.note}
                </p>
              </motion.div>

              {/* Right Inline Demo Booking Card */}
              <motion.div
                id="demo-form"
                key={highlightFormKey}
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  boxShadow:
                    highlightFormKey > 0
                      ? [
                          "0 14px 40px rgba(15,23,42,0.08)",
                          "0 0 0 4px rgba(109,96,224,0.45)",
                          "0 14px 40px rgba(15,23,42,0.08)",
                        ]
                      : "0 14px 40px rgba(15,23,42,0.08)",
                }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-6 rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
              >
                <h2 className="text-[23px] sm:text-[26px] font-bold text-[#312D63]">
                  Book a free demo class
                </h2>

                {submitted ? (
                  <div className="mt-6 rounded-[14px] border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                    <h3 className="mt-3 text-[19px] font-bold text-slate-900">
                      Demo Class Request Received
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700">
                      Thank you,{" "}
                      <span className="font-semibold">{fullName}</span>! Our
                      Akurdi admissions mentor will contact you on{" "}
                      <span className="font-semibold">{mobile}</span>
                      {isWhatsapp ? " (WhatsApp)" : ""} regarding the{" "}
                      <span className="font-semibold">
                        {selectedBatch || "upcoming"}
                      </span>{" "}
                      demo session.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName("");
                        setMobile("");
                        setEmail("");
                      }}
                      className="mt-5 rounded-[10px] bg-black px-5 py-2.5 text-[14px] font-medium text-white hover:bg-neutral-800 cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    {submissionError && <p className="text-sm text-rose-600" role="alert">{submissionError}</p>}
                    <div>
                      <label
                        htmlFor="demo-full-name"
                        className="block text-[14px] font-medium text-[#1E293B]"
                      >
                        Full name
                      </label>
                      <input
                        id="demo-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-slate-900 placeholder:text-[#64748B] outline-none transition focus:border-[#003181] focus:ring-2 focus:ring-[#003181]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-mobile"
                        className="block text-[14px] font-medium text-[#1E293B]"
                      >
                        Mobile
                      </label>
                      <input
                        id="demo-mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="Enter your mobile number"
                        className="mt-1.5 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-slate-900 placeholder:text-[#64748B] outline-none transition focus:border-[#003181] focus:ring-2 focus:ring-[#003181]/15"
                      />
                    </div>

                    <label className="flex items-center gap-2.5 cursor-pointer select-none">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isWhatsapp}
                        onClick={() => setIsWhatsapp((v) => !v)}
                        className={`flex h-4 w-4 items-center justify-center rounded-[4px] border transition-colors ${
                          isWhatsapp
                            ? "border-[#52525B] bg-[#52525B] text-white"
                            : "border-slate-400 bg-white"
                        }`}
                      >
                        {isWhatsapp && <Check className="h-3 w-3 stroke-[3]" />}
                      </button>
                      <span className="text-[14px] text-[#111827]">
                        This number is on WhatsApp
                      </span>
                    </label>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-[14px] font-medium text-[#1E293B]"
                      >
                        Email
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="mt-1.5 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-slate-900 placeholder:text-[#64748B] outline-none transition focus:border-[#003181] focus:ring-2 focus:ring-[#003181]/15"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="demo-role"
                          className="block text-[14px] font-medium text-[#1E293B]"
                        >
                          I am a…
                        </label>
                        <div className="relative mt-1.5">
                          <select
                            id="demo-role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full appearance-none rounded-[10px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 pr-9 text-[14.5px] text-slate-800 outline-none transition focus:border-[#003181]"
                          >
                            <option value="">Select role</option>
                            <option value="Final-year student / Fresher">
                              Final-year student / Fresher
                            </option>
                            <option value="Working developer">
                              Working developer
                            </option>
                            <option value="Career switcher">
                              Career switcher
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="demo-batch"
                          className="block text-[14px] font-medium text-[#1E293B]"
                        >
                          Preferred batch
                        </label>
                        <div className="relative mt-1.5">
                          <select
                            id="demo-batch"
                            value={selectedBatch}
                            onChange={(e) => onChangeBatch(e.target.value)}
                            className="w-full appearance-none rounded-[10px] border border-[#CBD5E1] bg-white px-3.5 py-2.5 pr-9 text-[14.5px] text-slate-800 outline-none transition focus:border-[#003181]"
                          >
                            <option value="">Select batch</option>
                            <option value="Weekday batch">Weekday batch</option>
                            <option value="Weekend batch">Weekend batch</option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-1 w-full rounded-[10px] bg-black py-3.5 text-[16px] font-semibold text-white shadow-sm transition hover:bg-neutral-900 cursor-pointer"
                    >
                      {submitting ? "Sending…" : "Book my free demo"}
                    </button>

                    <p className="text-[13.5px] text-[#334155]">
                      We&apos;ll only use your details to contact you about this
                      program.
                    </p>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stat Strip */}
      <section
        className="w-full py-9 sm:py-11"
        style={{
          background:
            "linear-gradient(90deg, #E7E4F6 0%, #F8F7FB 50%, #E7E4F6 100%)",
        }}
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((st, idx) => (
              <motion.div
                key={st.value + st.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <div className="text-[24px] sm:text-[28px] font-extrabold text-[#312D63]">
                  {st.value}
                </div>
                <div className="mt-1 text-[14.5px] sm:text-[15.5px] text-[#403A82]">
                  {st.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
