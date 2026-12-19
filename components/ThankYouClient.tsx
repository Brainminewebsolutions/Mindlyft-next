"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Download,
  Home,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";

export default function ThankYouClient() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name")?.trim() || "";
  const formName = searchParams.get("form")?.trim() || "your enquiry";
  const pdfParam = searchParams.get("pdf")?.trim() || "";
  const syllabusPdfUrl =
    pdfParam.startsWith("/syllabi/") && pdfParam.endsWith(".pdf") ? pdfParam : "";

  return (
    <SiteLayout>
      {() => (
        <section
          className="relative overflow-hidden py-16 sm:py-24 lg:py-28 text-white"
          style={{
            background:
              "radial-gradient(circle at 22% 18%, rgba(83, 76, 159, 0.36) 0%, transparent 48%), radial-gradient(circle at 78% 72%, rgba(56, 189, 248, 0.18) 0%, transparent 44%), linear-gradient(155deg, #060718 0%, #121033 48%, #221D54 100%)",
          }}
        >
          {/* Animated Neural Grid Backdrop (matching Homepage Hero) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(rgba(196,181,253,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.12) 1px, transparent 1px)",
              backgroundSize: "54px 54px",
              maskImage:
                "radial-gradient(ellipse at 50% 45%, black 18%, transparent 78%)",
            }}
          />

          {/* Ambient Floating Cosmic Glows */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 26, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-24 -top-20 h-80 w-80 rounded-full bg-[#534C9F]/40 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, -24, 0], y: [0, 20, 0], scale: [1.04, 1, 1.04] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-28 right-[-4rem] h-96 w-96 rounded-full bg-sky-400/20 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 text-center">
            {/* Animated Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#E7E4F6] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>Submission Confirmed</span>
            </motion.div>

            {/* Animated Success Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.1 }}
              className="mx-auto mt-7 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/15 shadow-[0_0_40px_rgba(16,185,129,0.28)]"
            >
              <CheckCircle2 className="h-10 w-10 text-emerald-300" />
            </motion.div>

            {/* Hero Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-6 text-[34px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.12] tracking-[-0.02em]"
            >
              Thank You{name ? `, ${name}` : ""}!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mx-auto mt-4 max-w-[650px] text-[16px] sm:text-[18.5px] leading-[1.65] text-[#E7E4F6]/90"
            >
              We have received <span className="font-semibold text-white">{formName}</span>. Our academic &amp; admissions counselling team at MindLyft AI, Pune will connect with you shortly.
            </motion.p>

            {/* Next-Step Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left"
            >
              <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur-md">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-sky-300">
                  Step 01
                </p>
                <h2 className="mt-1.5 text-[16px] font-bold text-white">
                  Profile Review
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                  A MindLyft AI mentor reviews your background and program goals.
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur-md">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-sky-300">
                  Step 02
                </p>
                <h2 className="mt-1.5 text-[16px] font-bold text-white">
                  1-on-1 Counselling Call
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                  Get batch dates, syllabus walkthroughs, and fee guidance.
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur-md">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-sky-300">
                  Step 03
                </p>
                <h2 className="mt-1.5 text-[16px] font-bold text-white">
                  Start Building
                </h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                  Join live hands-on classes at Akurdi, Pune or online cohorts.
                </p>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              {syllabusPdfUrl && (
                <a
                  href={syllabusPdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(16,185,129,0.35)] transition hover:bg-emerald-600"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Syllabus (PDF)</span>
                </a>
              )}
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-[#534C9F] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(83,76,159,0.45)] transition hover:bg-[#403A82]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Explore AI Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/ai-workshops"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <CalendarDays className="h-4 w-4" />
                <span>Browse Workshops</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-transparent px-5 py-3.5 text-[15px] font-medium text-[#E7E4F6] transition hover:bg-white/10"
              >
                <Home className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
            </motion.div>

            {/* Direct Contact Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[14px] text-[#E7E4F6]/85"
            >
              <a
                href="tel:+919960820303"
                className="inline-flex items-center gap-2 hover:text-white transition"
              >
                <Phone className="h-4 w-4 text-sky-300" />
                <span>+91 99608 20303</span>
              </a>
              <a
                href="https://wa.me/919960820303"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
