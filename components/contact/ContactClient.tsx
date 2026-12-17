"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Bus,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  ParkingCircle,
  Phone,
  Send,
  Sparkles,
  TrainFront,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { CONTACT_PAGE_CONTENT } from "@/content/webinarsAndContactData";
import { submitLead } from "@/lib/submit-lead";

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  hpToken: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  hpToken: "",
};

const INFO_ICONS = {
  address: MapPin,
  phone: Phone,
  email: Mail,
  hours: Clock,
} as const;

const TRANSIT_ICONS = {
  bus: Bus,
  parking: ParkingCircle,
  metro: TrainFront,
} as const;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!/^[+\d][\d\s-]{6,19}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject) {
    errors.subject = "Please choose a subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
}

export default function ContactClient() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const heroRef = useRef<HTMLElement | null>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 24 });
  const spotlightX = useTransform(smoothX, [0, 1], [15, 85]);
  const spotlightY = useTransform(smoothY, [0, 1], [15, 85]);
  const heroSpotlight = useMotionTemplate`radial-gradient(520px circle at ${spotlightX}% ${spotlightY}%, rgba(56, 189, 248, 0.16), rgba(83, 76, 159, 0.12) 45%, transparent 72%)`;

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const selectSubjectChip = (subj: string) => {
    setForm((prev) => ({ ...prev, subject: subj }));
    if (errors.subject) {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    // Ignore automated honeypot fills silently
    if (form.hpToken.trim()) {
      setSubmitted(true);
      setForm(INITIAL_FORM);
      return;
    }

    setSubmissionError("");
    setSubmitting(true);
    try {
      await submitLead({
        formName: "Contact page",
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: `Subject: ${form.subject}\n${form.message}`,
      });
      setSubmitting(false);
      setSubmitted(true);
      setForm(INITIAL_FORM);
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
          {/* 1. Interactive Kinetic Glass Ribbon & Direct-Connect Concierge Hero */}
          <section
            ref={heroRef}
            onMouseMove={handleHeroMove}
            className="relative overflow-hidden pt-10 pb-22 sm:pt-14 sm:pb-24 text-white"
            style={{
              background:
                "linear-gradient(155deg, #050816 0%, #0A0F29 50%, #171436 100%)",
            }}
          >
            {/* Interactive Cursor-Reactive Aurora Spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: heroSpotlight }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Floating Kinetic Frosted Glass Architectural Panels */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [-10, 12, -10], rotate: [-8, -5, -8] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -left-20 top-10 h-64 w-80 rounded-[36px] border border-white/10 bg-gradient-to-br from-[#534C9F]/20 to-transparent backdrop-blur-sm"
            />
            <motion.div
              aria-hidden="true"
              animate={{ y: [12, -12, 12], rotate: [10, 14, 10] }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-16 bottom-10 h-72 w-96 rounded-[40px] border border-sky-300/15 bg-gradient-to-tl from-sky-400/10 via-[#534C9F]/15 to-transparent backdrop-blur-sm"
            />

            {/* Subtle Horizontal Shimmer Scan Line */}
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
            />

            <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Editorial Copy + Quick Action Pills */}
                <div className="lg:col-span-7 text-center lg:text-left">
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-5 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.2em] text-sky-200 backdrop-blur-md"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                    <span>{CONTACT_PAGE_CONTENT.hero.eyebrow}</span>
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 }}
                    className="mt-5 text-[38px] sm:text-[54px] lg:text-[62px] font-extrabold leading-[1.08] tracking-tight text-white"
                  >
                    Contact{" "}
                    <span
                      className="hero-gradient-text bg-clip-text text-transparent font-[family-name:var(--font-lora)] italic font-semibold"
                      style={{
                        backgroundImage:
                          "linear-gradient(110deg, #A78BFA 0%, #818CF8 35%, #38BDF8 70%, #E0E7FF 100%)",
                      }}
                    >
                      Us
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className="mt-4 mx-auto lg:mx-0 max-w-[580px] text-[16px] sm:text-[18.5px] leading-[1.65] text-[#E7E4F6]/88"
                  >
                    {CONTACT_PAGE_CONTENT.hero.subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.18 }}
                    className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3"
                  >
                    <a
                      href="tel:+919975670303"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-[13.5px] font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/[0.14]"
                    >
                      <Phone className="h-3.5 w-3.5 text-sky-300" />
                      <span>+91 9975670303</span>
                    </a>
                    <a
                      href="mailto:info@mindlyftai.com"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-[13.5px] font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-white/[0.14]"
                    >
                      <Mail className="h-3.5 w-3.5 text-sky-300" />
                      <span>info@mindlyftai.com</span>
                    </a>
                  </motion.div>
                </div>

                {/* Right Kinetic Direct-Connect Status Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 }}
                  className="lg:col-span-5"
                >
                  <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(3,6,22,0.68)]">
                    <div className="flex items-center justify-between text-[11.5px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      <span className="inline-flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        Admissions &amp; Support Desk
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/90">
                        24h Reply
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      {[
                        {
                          label: "Call Admissions",
                          value: "+91 9975670303",
                          icon: Phone,
                        },
                        {
                          label: "Email Support",
                          value: "info@mindlyftai.com",
                          icon: Mail,
                        },
                        {
                          label: "Campus Hours",
                          value: "Mon - Sat: 9:00 AM – 6:00 PM",
                          icon: Clock,
                        },
                      ].map((row, idx) => (
                        <motion.div
                          key={row.label}
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
                          whileHover={{ x: 4 }}
                          className="flex items-center justify-between gap-3 rounded-[16px] border border-white/12 bg-[#0A0F29]/80 px-4 py-3.5"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#534C9F]/35 text-sky-300">
                              <row.icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E7E4F6]/65">
                                {row.label}
                              </div>
                              <div className="text-[13.5px] font-bold text-white truncate">
                                {row.value}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. Floating Contact Information Dock (Overlaps Hero) */}
          <section className="relative z-20 -mt-18 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px]">
            <div className="rounded-[28px] border border-[#534C9F]/20 bg-white p-6 sm:p-8 shadow-[0_24px_60px_rgba(49,45,99,0.12)]">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7E4F6] pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#EFEBF9] px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#403A82]">
                    {CONTACT_PAGE_CONTENT.infoSection.badge}
                  </span>
                  <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#312D63]">
                    {CONTACT_PAGE_CONTENT.infoSection.headingStart}{" "}
                    <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                      {CONTACT_PAGE_CONTENT.infoSection.headingHighlight}
                    </span>
                  </h2>
                </div>
                <span className="text-[12.5px] font-semibold text-[#534C9F]">
                  Akurdi · Pimpri-Chinchwad, Pune
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CONTACT_PAGE_CONTENT.infoSection.cards.map((card, idx) => {
                  const Icon =
                    INFO_ICONS[card.id as keyof typeof INFO_ICONS] ?? MapPin;
                  return (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      whileHover={{ y: -4 }}
                      className="group rounded-[20px] border border-[#534C9F]/15 bg-[#F8F7FB] p-5 transition-all hover:border-[#534C9F]/55 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition-transform group-hover:scale-110"
                          style={{
                            background:
                              "linear-gradient(135deg, #534C9F 0%, #403A82 100%)",
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="text-[15.5px] font-bold text-[#312D63]">
                          {card.title}
                        </h3>
                      </div>

                      <div className="mt-3.5">
                        {card.href ? (
                          <a
                            href={card.href}
                            className="text-[14px] font-semibold leading-relaxed text-[#534C9F] hover:text-[#312D63] transition-colors break-all"
                          >
                            {card.detail}
                          </a>
                        ) : (
                          <p className="text-[13.5px] leading-[1.58] text-[#312D63]/80">
                            {card.detail}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Main Split Workspace: Left Campus Photo + Live Map | Right Interactive Form */}
          <section className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-[50px] py-10 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Campus Photo + Embedded Location Map */}
              <div className="lg:col-span-5 space-y-6">
                {/* Framed Office Showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="group overflow-hidden rounded-[26px] border border-[#534C9F]/20 bg-white shadow-[0_18px_46px_rgba(49,45,99,0.1)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0F29]">
                    <Image
                      src={CONTACT_PAGE_CONTENT.hero.image}
                      alt={CONTACT_PAGE_CONTENT.hero.imageAlt}
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(10,15,41,0.05) 35%, rgba(10,15,41,0.85) 100%)",
                      }}
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-300">
                          Akurdi Learning Center
                        </span>
                        <p className="text-[14px] font-bold">
                          MindLyft AI Campus · ABC Tiara
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Location & Interactive Map Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="overflow-hidden rounded-[26px] border border-[#534C9F]/20 bg-white shadow-[0_18px_46px_rgba(49,45,99,0.1)]"
                >
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#403A82]">
                        {CONTACT_PAGE_CONTENT.mapSection.badge}
                      </span>
                      <a
                        href="https://maps.google.com/?q=ABC+Tiara+Akurdi+Pune"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#534C9F] hover:text-[#312D63]"
                      >
                        <span>Open in Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <h2 className="mt-3 text-[24px] font-extrabold tracking-tight text-[#312D63]">
                      {CONTACT_PAGE_CONTENT.mapSection.headingStart}{" "}
                      <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                        {CONTACT_PAGE_CONTENT.mapSection.headingHighlight}
                      </span>
                    </h2>
                    <p className="mt-1 text-[14px] text-[#312D63]/75">
                      {CONTACT_PAGE_CONTENT.mapSection.subtitle}
                    </p>
                  </div>

                  <div className="h-[290px] w-full bg-[#EFEBF9]">
                    <iframe
                      src={CONTACT_PAGE_CONTENT.mapSection.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Coaching Class Location"
                    />
                  </div>

                  <div className="bg-[#F8F7FB] p-5 border-t border-[#E7E4F6] space-y-3">
                    <div className="flex items-start gap-2.5 text-[13px] font-medium text-[#312D63]/85">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#534C9F]" />
                      <span>{CONTACT_PAGE_CONTENT.mapSection.address}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      {CONTACT_PAGE_CONTENT.mapSection.transitHighlights.map(
                        (tr) => {
                          const TrIcon =
                            TRANSIT_ICONS[
                              tr.id as keyof typeof TRANSIT_ICONS
                            ] ?? MapPin;
                          return (
                            <div
                              key={tr.id}
                              className="flex items-center gap-1.5 rounded-xl border border-[#534C9F]/15 bg-white px-2.5 py-2 text-[11.5px] font-semibold text-[#312D63]"
                            >
                              <TrIcon className="h-3.5 w-3.5 shrink-0 text-[#534C9F]" />
                              <span className="truncate">{tr.label}</span>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Interactive Inquiry Console */}
              <div className="lg:col-span-7">
                <div className="rounded-[30px] border border-[#534C9F]/20 bg-white p-6 sm:p-10 shadow-[0_22px_54px_rgba(49,45,99,0.1)]">
                  <div className="mb-7">
                    <span className="inline-block rounded-full border border-[#534C9F]/25 bg-[#EFEBF9] px-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#403A82]">
                      {CONTACT_PAGE_CONTENT.formSection.badge}
                    </span>
                    <h2 className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-[#312D63]">
                      {CONTACT_PAGE_CONTENT.formSection.headingStart}{" "}
                      <span className="font-[family-name:var(--font-lora)] italic font-semibold text-[#534C9F]">
                        {CONTACT_PAGE_CONTENT.formSection.headingHighlight}
                      </span>
                    </h2>
                    <p className="mt-2 text-[15px] text-[#312D63]/75">
                      {CONTACT_PAGE_CONTENT.formSection.subtitle}
                    </p>
                  </div>

                  {/* Quick Topic Chips synced with Subject select */}
                  <div className="mb-6">
                    <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#534C9F] mb-2.5">
                      Quick Topic Selector
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_PAGE_CONTENT.formSection.subjects.map((subj) => {
                        const active = form.subject === subj;
                        return (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => selectSubjectChip(subj)}
                            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#312D63] text-white shadow-sm"
                                : "border border-[#534C9F]/20 bg-[#F8F7FB] text-[#312D63]/80 hover:border-[#534C9F]/50 hover:bg-[#EFEBF9]"
                            }`}
                          >
                            {subj}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="contact-success"
                        initial={{ opacity: 0, scale: 0.98, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="rounded-[24px] border border-[#534C9F]/20 bg-[#F8F7FB] p-10 text-center"
                      >
                        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                        <h3 className="mt-4 text-[26px] font-extrabold text-[#312D63]">
                          {CONTACT_PAGE_CONTENT.formSection.successTitle}
                        </h3>
                        <p className="mt-2 mx-auto max-w-md text-[15px] leading-relaxed text-[#312D63]/75">
                          {CONTACT_PAGE_CONTENT.formSection.successBody}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#534C9F]/30 bg-white px-6 py-2.5 text-[14px] font-bold text-[#312D63] transition-colors hover:bg-[#EFEBF9] cursor-pointer"
                        >
                          {CONTACT_PAGE_CONTENT.formSection.resetLabel}
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="contact-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        noValidate
                        className="relative space-y-5"
                      >
                        {/* Honeypot field */}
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
                          <div className="space-y-2">
                            <label
                              htmlFor="contact-name"
                              className="block text-[13.5px] font-bold text-[#312D63]"
                            >
                              Full Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              name="name"
                              autoComplete="name"
                              maxLength={100}
                              value={form.name}
                              onChange={handleChange}
                              placeholder="Enter your name"
                              className={inputClass(errors.name)}
                            />
                            {errors.name && (
                              <p className="text-[12px] font-medium text-rose-600">
                                {errors.name}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <label
                              htmlFor="contact-phone"
                              className="block text-[13.5px] font-bold text-[#312D63]"
                            >
                              Phone Number{" "}
                              <span className="text-rose-500">*</span>
                            </label>
                            <input
                              id="contact-phone"
                              type="tel"
                              name="phone"
                              autoComplete="tel"
                              maxLength={20}
                              value={form.phone}
                              onChange={handleChange}
                              placeholder="Enter your phone"
                              className={inputClass(errors.phone)}
                            />
                            {errors.phone && (
                              <p className="text-[12px] font-medium text-rose-600">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label
                              htmlFor="contact-email"
                              className="block text-[13.5px] font-bold text-[#312D63]"
                            >
                              Email Address{" "}
                              <span className="text-rose-500">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              name="email"
                              autoComplete="email"
                              maxLength={200}
                              value={form.email}
                              onChange={handleChange}
                              placeholder="Enter your email"
                              className={inputClass(errors.email)}
                            />
                            {errors.email && (
                              <p className="text-[12px] font-medium text-rose-600">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <label
                              htmlFor="contact-subject"
                              className="block text-[13.5px] font-bold text-[#312D63]"
                            >
                              Subject <span className="text-rose-500">*</span>
                            </label>
                            <select
                              id="contact-subject"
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
                              <p className="text-[12px] font-medium text-rose-600">
                                {errors.subject}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="contact-message"
                            className="block text-[13.5px] font-bold text-[#312D63]"
                          >
                            Message <span className="text-rose-500">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            maxLength={5000}
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            className={`${inputClass(errors.message)} resize-none`}
                          />
                          {errors.message && (
                            <p className="text-[12px] font-medium text-rose-600">
                              {errors.message}
                            </p>
                          )}
                        </div>

                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[16px] font-bold text-white shadow-[0_12px_28px_rgba(83,76,159,0.34)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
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
                        <p className="text-center text-[13.5px] text-[#312D63]/60">
                          {CONTACT_PAGE_CONTENT.formSection.footnote}
                        </p>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </SiteLayout>
  );
}
