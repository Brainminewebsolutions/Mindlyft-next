"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Loader2,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import HeroBulletList from "@/components/HeroBulletList";
import { INNOVATION_CONTENT } from "@/content/solutionsAndInnovationData";
import { CONTACT_PAGE_CONTENT } from "@/content/webinarsAndContactData";
import { useRouter } from "next/navigation";
import { buildThankYouUrl, submitLead } from "@/lib/submit-lead";

const CAP_ICONS = {
  cloud: Cloud,
  cybersecurity: ShieldCheck,
  automation: Zap,
} as const;

interface InquiryFormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  hpToken: string;
}

const INITIAL_INQUIRY: InquiryFormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  hpToken: "",
};

export default function InnovationClient() {
  const router = useRouter();
  const [hoveredCapIdx, setHoveredCapIdx] = useState<number | null>(null);
  const [form, setForm] = useState<InquiryFormState>(INITIAL_INQUIRY);
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryFormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject) nextErrors.subject = "Please choose a subject.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (form.hpToken.trim()) {
      setSubmitted(true);
      setForm(INITIAL_INQUIRY);
      router.push(buildThankYouUrl("AI & IT solutions enquiry", form.name));
      return;
    }

    setSubmitting(true);
    setSubmissionError("");
    try {
      await submitLead({
        formName: "AI & IT solutions enquiry",
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: `Subject: ${form.subject}\n${form.message}`,
      });
      setSubmitting(false);
      setSubmitted(true);
      setForm(INITIAL_INQUIRY);
      router.push(buildThankYouUrl("AI & IT solutions enquiry", form.name));
    } catch (error) {
      setSubmissionError(error instanceof Error ? error.message : "We couldn't send your enquiry. Please try again.");
      setSubmitting(false);
    }
  };

  const inputClass = (err?: string) =>
    `w-full rounded-[14px] border px-4 py-3 text-[14px] text-[#312D63] placeholder:text-[#312D63]/45 outline-none transition-all ${
      err
        ? "border-rose-300 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
        : "border-[#534C9F]/20 bg-[#F8F7FB]/65 focus:border-[#534C9F] focus:bg-white focus:ring-2 focus:ring-[#534C9F]/15"
    }`;

  return (
    <SiteLayout>
      {() => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* 1. Cosmic Orbital Innovation Hero */}
          <section
            className="relative overflow-hidden py-10 sm:py-14 lg:py-16 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 52%, #171436 100%)",
            }}
          >
            {/* Counter-Rotating Orbital Rings */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-[460px] w-[460px] rounded-full border border-dashed border-sky-400/20"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 h-[330px] w-[330px] rounded-full border border-[#A78BFA]/20"
            />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-7 text-center lg:text-left"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                    <span>{INNOVATION_CONTENT.hero.badge}</span>
                  </span>

                  <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                    {INNOVATION_CONTENT.hero.headlineStart}{" "}
                    <span
                      className="hero-gradient-text mt-1 block bg-clip-text text-transparent font-[family-name:var(--font-lora)] italic font-semibold"
                      style={{
                        backgroundImage:
                          "linear-gradient(110deg, #A78BFA 0%, #818CF8 35%, #38BDF8 70%, #E0E7FF 100%)",
                      }}
                    >
                      {INNOVATION_CONTENT.hero.headlineHighlight}
                    </span>
                  </h1>

                  <HeroBulletList
                    className="mt-4 mx-auto max-w-[560px] text-[16px] leading-[1.65] text-[#E7E4F6]/88 sm:text-[18.5px] lg:mx-0"
                    items={INNOVATION_CONTENT.hero.subtitle}
                  />

                  <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                    <Link
                      href={INNOVATION_CONTENT.hero.primaryCta.href}
                      className="inline-flex h-[48px] items-center gap-2 rounded-full px-7 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(83,76,159,0.5)] transition-all hover:brightness-110"
                      style={{
                        background:
                          "linear-gradient(90deg, #534C9F 0%, #403A82 100%)",
                      }}
                    >
                      <span>{INNOVATION_CONTENT.hero.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                      href={INNOVATION_CONTENT.hero.secondaryCta.href}
                      className="inline-flex h-[48px] items-center rounded-full border border-white/25 bg-white/[0.08] px-7 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/[0.16]"
                    >
                      {INNOVATION_CONTENT.hero.secondaryCta.label}
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="lg:col-span-5"
                >
                  <div className="relative overflow-hidden rounded-[28px] border border-white/18 bg-white/[0.06] p-3 backdrop-blur-xl shadow-[0_26px_70px_rgba(3,6,22,0.75)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#0A0F29]">
                      <Image
                        src={INNOVATION_CONTENT.hero.image}
                        alt={INNOVATION_CONTENT.hero.imageAlt}
                        fill
                        priority
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(10,15,41,0.12) 40%, rgba(10,15,41,0.86) 100%)",
                        }}
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                        {INNOVATION_CONTENT.capabilities.map((cap) => (
                          <span
                            key={cap.id}
                            className="rounded-full border border-white/20 bg-[#0A0F29]/80 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md"
                          >
                            {cap.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. 3 Hover-Expanding Core Pillars (Cloud Architecture, Cybersecurity, Automation) */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                {INNOVATION_CONTENT.capabilities.map((cap, idx) => {
                  const Icon = CAP_ICONS[cap.id];
                  const isOpen = hoveredCapIdx === idx;
                  return (
                    <motion.div
                      key={cap.id}
                      layout
                      transition={{
                        layout: { type: "spring", stiffness: 250, damping: 26 },
                      }}
                      onMouseEnter={() => setHoveredCapIdx(idx)}
                      onMouseLeave={() => setHoveredCapIdx(null)}
                      onClick={() =>
                        setHoveredCapIdx((prev) => (prev === idx ? null : idx))
                      }
                      className={`rounded-[24px] border p-6 sm:p-7 transition-all cursor-pointer ${
                        isOpen
                          ? "lg:flex-[1.55] border-[#534C9F] bg-[#312D63] text-white shadow-[0_20px_48px_rgba(49,45,99,0.22)]"
                          : "lg:flex-1 border-[#534C9F]/18 bg-[#F8F7FB] text-[#312D63] hover:border-[#534C9F]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[13px] font-black tracking-[0.16em] ${
                            isOpen ? "text-sky-300" : "text-[#534C9F]"
                          }`}
                        >
                          {cap.label}
                        </span>
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            isOpen
                              ? "bg-white/15 text-sky-300"
                              : "bg-[#E7E4F6] text-[#403A82]"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-5 text-[22px] font-extrabold">
                        {cap.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-[14.5px] leading-[1.65] ${
                          isOpen ? "text-[#E7E4F6]/90" : "text-[#312D63]/78"
                        }`}
                      >
                        {cap.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Our Products — Asymmetric 5-Product Bento Gallery */}
          <section
            className="py-10 sm:py-14"
            style={{
              background:
                "linear-gradient(180deg, #EFEBF9 0%, #F8F7FB 100%)",
            }}
          >
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center md:text-left max-w-[680px] mb-10">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {INNOVATION_CONTENT.productsSection.badge}
                </span>
                <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold leading-tight tracking-tight text-[#312D63]">
                  {INNOVATION_CONTENT.productsSection.headingStart}{" "}
                  <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                    {INNOVATION_CONTENT.productsSection.headingHighlight}
                  </span>{" "}
                  {INNOVATION_CONTENT.productsSection.headingEnd}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
                {INNOVATION_CONTENT.productsSection.products.map(
                  (prod, idx) => {
                    const isTopFeatured = idx < 2;
                    return (
                      <motion.article
                        key={prod.name}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: idx * 0.06 }}
                        whileHover={{ y: -5 }}
                        className={`group flex flex-col overflow-hidden rounded-[26px] border border-[#534C9F]/18 bg-white shadow-[0_14px_38px_rgba(49,45,99,0.08)] transition-all hover:border-[#534C9F]/55 hover:shadow-[0_22px_50px_rgba(83,76,159,0.16)] ${
                          isTopFeatured ? "md:col-span-3" : "md:col-span-2"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0F29]">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className="absolute inset-0"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(10,15,41,0.15) 0%, rgba(10,15,41,0.75) 100%)",
                            }}
                          />
                          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold text-[#312D63] shadow">
                            {prod.tag}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                          <div>
                            <h3 className="text-[21px] font-extrabold text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                              {prod.name}
                            </h3>
                            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#312D63]/78">
                              {prod.description}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-[#E7E4F6]">
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#534C9F] hover:text-[#312D63]"
                            >
                              <span>Learn more</span>
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    );
                  }
                )}
              </div>
            </div>
          </section>

          {/* 4. What Our Customers Say — All 3 Voices Visible Grid */}
          <section className="bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="text-center mb-10">
                <span className="inline-flex rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#403A82]">
                  {INNOVATION_CONTENT.testimonialsSection.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {INNOVATION_CONTENT.testimonialsSection.items.map((t, idx) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                    className="flex flex-col justify-between rounded-[24px] border border-[#534C9F]/18 bg-[#F8F7FB] p-7 shadow-sm transition-all hover:border-[#534C9F]/55 hover:bg-white hover:shadow-lg"
                  >
                    <div>
                      <Quote className="h-7 w-7 text-[#534C9F]/40" />
                      <p className="mt-4 text-[15.5px] font-medium leading-[1.68] text-[#312D63]">
                        “{t.quote}”
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-3.5 border-t border-[#E7E4F6] pt-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow"
                        style={{
                          background:
                            "linear-gradient(135deg, #534C9F 0%, #312D63 100%)",
                        }}
                      >
                        <UserRound className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold text-[#312D63]">
                          {t.name}
                        </p>
                        <p className="text-[12.5px] text-[#312D63]/65">
                          {t.role} · {t.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Write To Us — Inquiry Form */}
          <section className="bg-[#EFEBF9] py-10 sm:py-14">
            <div className="mx-auto max-w-[860px] px-4 sm:px-8">
              <div className="text-center space-y-2.5 mb-8">
                <span className="inline-block rounded-full border border-[#534C9F]/25 bg-white px-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#403A82]">
                  {CONTACT_PAGE_CONTENT.formSection.badge}
                </span>
                <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-tight text-[#312D63]">
                  {CONTACT_PAGE_CONTENT.formSection.headingStart}{" "}
                  <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                    {CONTACT_PAGE_CONTENT.formSection.headingHighlight}
                  </span>
                </h2>
                <p className="text-[15px] sm:text-[16.5px] text-[#312D63]/78">
                  {CONTACT_PAGE_CONTENT.formSection.subtitle}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="innovation-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-[26px] border border-[#534C9F]/20 bg-white p-10 text-center shadow-lg"
                  >
                    <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                    <h3 className="mt-4 text-[24px] font-extrabold text-[#312D63]">
                      {CONTACT_PAGE_CONTENT.formSection.successTitle}
                    </h3>
                    <p className="mt-2 mx-auto max-w-md text-[15px] text-[#312D63]/75">
                      {CONTACT_PAGE_CONTENT.formSection.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-[#534C9F]/30 bg-[#EFEBF9] px-6 py-2.5 text-[14px] font-bold text-[#312D63] cursor-pointer"
                    >
                      {CONTACT_PAGE_CONTENT.formSection.resetLabel}
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="relative rounded-[28px] border border-[#534C9F]/20 bg-white p-6 sm:p-10 shadow-[0_20px_50px_rgba(49,45,99,0.1)] space-y-5"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label>
                        Leave this field empty
                        <input
                          type="text"
                          name="hpToken"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.hpToken}
                          onChange={handleChange}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="innov-name"
                          className="block text-[13.5px] font-bold text-[#312D63]"
                        >
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="innov-name"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          className={inputClass(errors.name)}
                        />
                        {errors.name && (
                          <p className="text-[12px] text-rose-600">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="innov-phone"
                          className="block text-[13.5px] font-bold text-[#312D63]"
                        >
                          Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="innov-phone"
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone"
                          className={inputClass(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="text-[12px] text-rose-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="innov-email"
                          className="block text-[13.5px] font-bold text-[#312D63]"
                        >
                          Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="innov-email"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={inputClass(errors.email)}
                        />
                        {errors.email && (
                          <p className="text-[12px] text-rose-600">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="innov-subject"
                          className="block text-[13.5px] font-bold text-[#312D63]"
                        >
                          Subject <span className="text-rose-500">*</span>
                        </label>
                        <select
                          id="innov-subject"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={inputClass(errors.subject)}
                        >
                          <option value="">Select a subject</option>
                          {CONTACT_PAGE_CONTENT.formSection.subjects.map(
                            (subj) => (
                              <option key={subj} value={subj}>
                                {subj}
                              </option>
                            )
                          )}
                        </select>
                        {errors.subject && (
                          <p className="text-[12px] text-rose-600">
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="innov-message"
                        className="block text-[13.5px] font-bold text-[#312D63]"
                      >
                        Message <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        id="innov-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        className={`${inputClass(errors.message)} resize-none`}
                      />
                      {errors.message && (
                        <p className="text-[12px] text-rose-600">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-full py-4 text-[15.5px] font-bold text-white shadow-md transition-all hover:brightness-110 cursor-pointer"
                      style={{
                        background:
                          "linear-gradient(90deg, #534C9F 0%, #403A82 60%, #312D63 100%)",
                      }}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>
                            {CONTACT_PAGE_CONTENT.formSection.submitLabel}
                          </span>
                        </>
                      )}
                    </button>

                    {submissionError && (
                      <p className="text-center text-[13px] font-medium text-rose-600" role="alert">
                        {submissionError}
                      </p>
                    )}
                    <p className="text-center text-[13px] text-[#312D63]/60">
                      {CONTACT_PAGE_CONTENT.formSection.footnote}
                    </p>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
