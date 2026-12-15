"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  User,
} from "lucide-react";
import type { CourseProgramData } from "@/content/programsData";

interface ProgramHeroSectionProps {
  program: CourseProgramData;
  selectedBatch: string;
  onChangeBatch: (batch: string) => void;
  highlightFormKey: number;
  onDownloadSyllabus: () => void;
  onOpenCounselling: (context?: string) => void;
}

export default function ProgramHeroSection({
  program,
  selectedBatch,
  onChangeBatch,
  highlightFormKey,
  onDownloadSyllabus,
  onOpenCounselling,
}: ProgramHeroSectionProps) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [isWhatsapp, setIsWhatsapp] = useState(true);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const focusDemoForm = () => {
    const formEl = document.getElementById("demo-form");
    formEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    const nameInput = document.getElementById("demo-full-name");
    setTimeout(() => nameInput?.focus(), 350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const navTabs = [
    ...(program.outcomes?.length ? [{ label: "Outcomes", href: "#outcomes" }] : []),
    ...(program.syllabusModules?.length
      ? [{ label: "Syllabus", href: "#syllabus" }]
      : []),
    { label: "Fees", href: "#fees" },
    ...(program.careerRoles?.length
      ? [{ label: "Careers", href: "#careers" }]
      : []),
    ...(program.instructor
      ? [{ label: "Instructor", href: "#instructor" }]
      : []),
  ];

  return (
    <>
      <section className="bg-white pt-4 pb-8 sm:pt-7 sm:pb-10">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[22px] sm:rounded-[28px] border border-[#E7EBFF] p-6 sm:p-10 lg:px-12 lg:py-11 shadow-[0_14px_42px_rgba(109,96,224,0.08)]"
            style={{
              background:
                "linear-gradient(142deg, #ECF4FF 0%, #E7EEFF 52%, #DFD8FF 100%)",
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
                <p className="text-[12.5px] sm:text-[14px] font-medium tracking-[0.04em] text-[#111827] uppercase">
                  {program.eyebrow}
                </p>

                {program.launchingSoon && (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-[13px] font-semibold text-amber-900">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Launching Soon</span>
                  </div>
                )}

                {program.certificateBadge && (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-[13px] font-semibold text-[#003385] shadow-sm">
                    <Award className="h-4 w-4 text-[#6D60E0]" />
                    <span>{program.certificateBadge}</span>
                  </div>
                )}

                <h1 className="mt-3.5 text-[28px] sm:text-[38px] xl:text-[42px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#003181]">
                  {program.title}
                </h1>

                <p className="mt-4 max-w-[600px] text-[15px] sm:text-[16px] leading-[1.6] text-[#111827]">
                  {program.description}
                </p>

                {/* Feature Pills */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {program.pills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-[10px] px-3.5 py-1.5 text-[13.5px] sm:text-[14.5px] font-medium text-white shadow-[0_6px_16px_rgba(0,124,255,0.22)]"
                      style={{
                        background:
                          "linear-gradient(90deg, #007CFF 0%, #1678FF 100%)",
                      }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Instructor Pill */}
                {program.instructorBadge && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-[10px] bg-white/85 px-3.5 py-2 text-[14px] font-medium text-[#0F172A] shadow-sm">
                    <User className="h-4 w-4 text-[#003181]" />
                    <span>{program.instructorBadge}</span>
                  </div>
                )}

                {/* Primary CTAs */}
                <div className="mt-6 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={focusDemoForm}
                    className="whitespace-nowrap rounded-[12px] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition-all duration-200 hover:brightness-105 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(90deg, #A155FF 0%, #5075FF 55%, #006CFF 100%)",
                    }}
                  >
                    {program.primaryCtaLabel}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenCounselling(`Enquiry — ${program.title}`)
                    }
                    className="whitespace-nowrap rounded-[12px] border border-[#1E293B] bg-transparent px-4 py-3 text-[15px] font-medium text-[#0F172A] transition-colors hover:bg-white/65 cursor-pointer"
                  >
                    {program.secondaryCtaLabel}
                  </button>

                  {program.syllabusModules && program.syllabusModules.length > 0 && (
                    <button
                      type="button"
                      onClick={onDownloadSyllabus}
                      title="Download Syllabus"
                      aria-label="Download Syllabus"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[12px] border border-[#1E293B]/30 bg-white/85 px-3.5 py-3 text-[14.5px] font-medium text-[#0F172A] transition-colors hover:bg-white cursor-pointer"
                    >
                      <span>Syllabus</span>
                      <ArrowDown className="h-4 w-4 stroke-[2]" />
                    </button>
                  )}
                </div>

                <p className="mt-4 text-[14.5px] sm:text-[15.5px] font-normal text-[#111827]">
                  {program.heroNote}
                </p>
              </motion.div>

              {/* Right Inline Demo & Enrolment Form */}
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
                <h2 className="text-[22px] sm:text-[26px] font-bold text-[#003181]">
                  {program.launchingSoon
                    ? "Register for upcoming batch"
                    : "Book a free demo & enquire"}
                </h2>

                {submitted ? (
                  <div className="mt-6 rounded-[14px] border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                    <h3 className="mt-3 text-[19px] font-bold text-slate-900">
                      Enquiry Received
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700">
                      Thank you,{" "}
                      <span className="font-semibold">{fullName}</span>! Our
                      admissions mentor will contact you on{" "}
                      <span className="font-semibold">{mobile}</span>
                      {isWhatsapp ? " (WhatsApp)" : ""} regarding{" "}
                      <span className="font-semibold">{program.title}</span>
                      {selectedBatch ? ` (${selectedBatch})` : ""}.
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
                            <option value="Business / Non-Tech professional">
                              Business / Non-Tech professional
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
                      className="mt-1 w-full rounded-[10px] bg-black py-3.5 text-[16px] font-semibold text-white shadow-sm transition hover:bg-neutral-900 cursor-pointer"
                    >
                      {program.launchingSoon
                        ? "Notify me & request counselling"
                        : "Book my free demo"}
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
            "linear-gradient(90deg, #E2F1FF 0%, #ECF4FF 45%, #E0E3FF 100%)",
        }}
      >
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {program.stats.map((st) => (
              <div key={st.value + st.label}>
                <div className="text-[22px] sm:text-[28px] font-extrabold text-[#001F40]">
                  {st.value}
                </div>
                <div className="mt-1 text-[14px] sm:text-[15.5px] text-[#1E293B]">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Section Navigation Strip */}
      <nav
        aria-label="Program sections"
        className="border-b border-slate-100 bg-white/95"
      >
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {navTabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="rounded-full border border-[#E5E9F6] bg-[#F8FAFF] px-4 py-1.5 text-[14px] font-medium text-[#003385] transition hover:border-[#6D60E0] hover:bg-[#EEF2FF]"
            >
              {tab.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
