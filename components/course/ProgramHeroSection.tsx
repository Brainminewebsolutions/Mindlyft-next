"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import type { CourseProgramData } from "@/content/programsData";
import { useRouter } from "next/navigation";
import { buildThankYouUrl, submitLead } from "@/lib/submit-lead";
import PartnerLogos from "@/components/PartnerLogos";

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
  const router = useRouter();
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
        formName: `${program.title} demo enquiry`,
        name: fullName,
        email,
        phone: mobile,
        message: `Batch: ${selectedBatch || "Not selected"}\nRole: ${role || "Not specified"}`,
      });
      setSubmitted(true);
      router.push(buildThankYouUrl(`${program.title} demo enquiry`, fullName));
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "We couldn't send your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const hasPlusGst = program.feeDetails.some((d) =>
    d.value.includes("+ GST")
  );

  // Extract clean mode/language/duration/lessons metrics for the inline divider row
  const modeDetail =
    program.feeDetails.find((d) => d.label.toLowerCase() === "mode")?.value ||
    program.stats[1]?.value ||
    "Classroom";
  const langDetail =
    program.feeDetails.find((d) => d.label.toLowerCase() === "language")
      ?.value || "English";
  const heroMetrics = [
    {
      value: program.stats[0]?.value || "120 hrs",
      label: program.stats[0]?.label || "Total duration",
    },
    {
      value: modeDetail.split(" ")[0],
      label: modeDetail.includes(" ")
        ? modeDetail.split(" ").slice(1).join(" ")
        : "Format",
    },
    {
      value: langDetail,
      label: "Language",
    },
    ...(program.stats[1]
      ? [
          {
            value: program.stats[1].value,
            label: program.stats[1].label,
          },
        ]
      : []),
  ];
  const visibleHeroMetrics = heroMetrics.filter(
    (metric) =>
      metric.value.trim().toLowerCase() !== "english" &&
      metric.label.trim().toLowerCase() !== "classroom instruction"
  );
  const heroMetricColumns =
    visibleHeroMetrics.length >= 4
      ? "sm:grid-cols-4"
      : visibleHeroMetrics.length === 3
        ? "sm:grid-cols-3"
        : visibleHeroMetrics.length === 2
          ? "sm:grid-cols-2"
          : "sm:grid-cols-1";

  const navTabs = useMemo(
    () => [
      ...(program.outcomes?.length
        ? [{ id: "outcomes", label: "Outcomes", href: "#outcomes" }]
        : []),
      ...(program.builderCards?.length
        ? [{ id: "builders", label: "Who it’s for", href: "#builders" }]
        : []),
      ...(program.syllabusModules?.length
        ? [{ id: "syllabus", label: "Syllabus", href: "#syllabus" }]
        : []),
      { id: "fees", label: "Fees", href: "#fees" },
      ...(program.whyMindLyft?.length
        ? [{ id: "why", label: "Why us", href: "#why" }]
        : []),
      ...(program.careerRoles?.length
        ? [{ id: "careers", label: "Careers", href: "#careers" }]
        : []),
      ...(program.instructor
        ? [{ id: "instructor", label: "Instructor", href: "#instructor" }]
        : []),
      ...(program.faqs?.length
        ? [{ id: "faq", label: "FAQ", href: "#faq" }]
        : []),
    ],
    [program]
  );

  const [activeTab, setActiveTab] = useState<string>(navTabs[0]?.id ?? "fees");

  useEffect(() => {
    const handleScrollSpy = () => {
      let currentId = navTabs[0]?.id ?? "";
      for (const tab of navTabs) {
        const el = document.getElementById(tab.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2.6) {
          currentId = tab.id;
        }
      }
      if (currentId) setActiveTab(currentId);
    };
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [navTabs]);

  return (
    <>
      <section className="bg-white pt-4 pb-8 sm:pt-7 sm:pb-10">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#E7EBFF] p-6 sm:p-10 lg:px-12 lg:py-11 shadow-[0_14px_42px_rgba(109,96,224,0.08)]"
            style={{
              background:
                "linear-gradient(142deg, #ECF4FF 0%, #E7EEFF 52%, #DFD8FF 100%)",
            }}
          >
            {/* Ambient Floating Motion-Graphic Orbs */}
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 18, 0], y: [0, -14, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#A155FF]/15 blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, -16, 0], y: [0, 16, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-28 right-1/3 h-80 w-80 rounded-full bg-[#006CFF]/15 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Program Overview matching reference screenshot */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <p className="text-[12.5px] sm:text-[14px] font-medium tracking-[0.02em] text-[#475569]">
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

                <h1 className="mt-3 text-[30px] sm:text-[42px] xl:text-[46px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#002878]">
                  {program.title}
                </h1>

                {/* Clean 4-column inline divider metrics */}
                <div
                  className={`mt-6 grid grid-cols-2 ${heroMetricColumns} gap-y-4 sm:gap-y-0 sm:divide-x sm:divide-slate-300/80 border-b border-slate-200/70 pb-5`}
                >
                  {visibleHeroMetrics.map((m, idx) => (
                    <motion.div
                      key={m.value + m.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                      whileHover={{ y: -2 }}
                      className={`transition-transform ${
                        idx > 0 ? "sm:pl-5 pr-3" : "pr-3"
                      }`}
                    >
                      <div className="text-[18px] sm:text-[20px] font-extrabold text-[#002878] leading-tight">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[12.5px] sm:text-[13px] text-[#475569]">
                        {m.label}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Fee & Instructor Line */}
                <div className="mt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[30px] sm:text-[34px] font-extrabold tracking-tight text-[#002878]">
                      {program.feeAmount}
                    </span>
                    {hasPlusGst && (
                      <span className="text-[15px] font-medium text-[#64748B]">
                        + GST
                      </span>
                    )}
                  </div>
                  {program.instructorBadge && (
                    <p className="mt-1 text-[14.5px] text-[#334155]">
                      {program.instructorBadge.includes(":")
                        ? program.instructorBadge.replace(":", " ")
                        : program.instructorBadge}
                    </p>
                  )}
                </div>

                {/* Primary CTAs on single row */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.22 }}
                  className="mt-6 flex flex-wrap sm:flex-nowrap items-center gap-2.5"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={focusDemoForm}
                    className="cta-gradient whitespace-nowrap rounded-[12px] px-5 py-3 text-[15px] font-semibold shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_14px_30px_rgba(83,76,159,0.4)] cursor-pointer"
                  >
                    {program.primaryCtaLabel}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      onOpenCounselling(`Enquiry, ${program.title}`)
                    }
                    className="whitespace-nowrap rounded-[12px] border border-slate-200 bg-white/90 px-4 py-3 text-[15px] font-medium text-[#0F172A] shadow-sm transition-all hover:border-[#534C9F]/40 hover:bg-white hover:shadow-md cursor-pointer"
                  >
                    {program.secondaryCtaLabel}
                  </motion.button>

                  {program.syllabusModules && program.syllabusModules.length > 0 && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onDownloadSyllabus}
                      title="Download Syllabus"
                      aria-label="Download Syllabus"
                      className="group/syl inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[12px] border border-slate-200 bg-white/90 px-3.5 py-3 text-[14.5px] font-medium text-[#0F172A] shadow-sm transition-all hover:border-[#534C9F]/40 hover:bg-white hover:shadow-md cursor-pointer"
                    >
                      <span>Syllabus</span>
                      <ArrowDown className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover/syl:translate-y-0.5" />
                    </motion.button>
                  )}
                </motion.div>

                <PartnerLogos className="mt-6 justify-start" />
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
                      disabled={submitting}
                      className="mt-1 w-full rounded-[10px] bg-black py-3.5 text-[16px] font-semibold text-white shadow-sm transition hover:bg-neutral-900 cursor-pointer"
                    >
                      {submitting
                        ? "Sending…"
                        : program.launchingSoon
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

      {/* Centered Floating Sticky Scroll-Spy Pill Bar */}
      <div className="sticky top-[92px] z-30 flex justify-center px-3 py-2 pointer-events-none">
        <nav
          aria-label="Program sections"
          className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-[#E7E4F6] bg-[#F8F7FB]/90 p-1.5 backdrop-blur-md shadow-[0_10px_30px_rgba(49,45,99,0.18)]"
        >
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.href}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[13px] sm:text-[13.5px] font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-[#F8F7FB]"
                    : "text-[#312D63] hover:-translate-y-0.5 hover:bg-[#E7E4F6]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="course-scrollspy-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#403A82] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
