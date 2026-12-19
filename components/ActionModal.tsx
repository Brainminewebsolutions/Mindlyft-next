"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, Calendar, Download, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { buildThankYouUrl, submitLead } from "@/lib/submit-lead";

export type ModalKind = "counselling" | "syllabus" | "signin" | null;

interface ActionModalProps {
  kind: ModalKind;
  contextLabel?: string;
  onClose: () => void;
}

export default function ActionModal({
  kind,
  contextLabel,
  onClose,
}: ActionModalProps) {
  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [kind, onClose]);

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <ActionModalBody
            key={kind}
            kind={kind}
            contextLabel={contextLabel}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ActionModalBody({
  kind,
  contextLabel,
  onClose,
}: {
  kind: Exclude<ModalKind, null>;
  contextLabel?: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError("");
    if (kind !== "signin") {
      setSubmitting(true);
      try {
        await submitLead({
          formName: kind === "counselling" ? "Counselling request" : "Syllabus request",
          name,
          email,
          phone,
          message: contextLabel ? `Program: ${contextLabel}` : "",
        });
      } catch (error) {
        setSubmissionError(error instanceof Error ? error.message : "We couldn't send your request. Please try again.");
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
    }
    setSubmitted(true);
    if (kind === "syllabus") {
      const syllabusText = [
        "MindLyft AI, Official Program Syllabus & Curriculum Guide (Pune)",
        "================================================================",
        "1. Agentic AI, LLM & Generative AI Systems Program",
        "2. Advanced AI & ML Certification Program",
        "3. AI Assisted Software Development & Automation",
        "4. Professional Prompt Engineering & AI Communication",
        "5. AI Powered Data Analytics & Business Intelligence",
        "6. Python for AI & Intelligent Automation",
        "",
        "Campus: 2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road,",
        "Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035",
        "Contact: info@mindlyftai.com | +91 9960820303",
      ].join("\n");
      const blob = new Blob([syllabusText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "MindLyft-AI-Syllabus-2026.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
    if (kind !== "signin") {
      onClose();
      router.push(
        buildThankYouUrl(
          kind === "counselling" ? "Counselling request" : "Syllabus request",
          name
        )
      );
    }
  };

  const title =
    kind === "counselling"
      ? "Book a Free Counselling"
      : kind === "syllabus"
        ? "Download AI Programs Syllabus"
        : "Sign in to MindLyft AI";

  const subtitle =
    kind === "counselling"
      ? contextLabel
        ? `Schedule a 1-on-1 career roadmap session for ${contextLabel}.`
        : "Speak with an AI career advisor at our Akurdi, Pune center or online."
      : kind === "syllabus"
        ? "Get the complete 10-program curriculum, project list, and IIT Kanpur C3iHub certification details."
        : "Access your MindLyft Training Hub, live project labs, and cohort schedule.";

  const Icon =
    kind === "counselling" ? Calendar : kind === "syllabus" ? Download : LogIn;

  return (
    <motion.div
      className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200"
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 10 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
      >
        <X className="h-5 w-5" />
      </button>

      {!submitted ? (
        <>
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#003385]">
            <Icon className="h-5 w-5" />
          </div>
          <h3 id="modal-title" className="text-xl font-bold text-[#003385]">
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            {subtitle}
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {submissionError && <p className="text-sm text-rose-600" role="alert">{submissionError}</p>}
            {kind !== "signin" && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#003385] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#003385] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {kind !== "signin" ? (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 99608 20303"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#003385] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#003385] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-xl bg-black py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {submitting
                ? "Sending…"
                : kind === "counselling"
                ? "Confirm Free Session"
                : kind === "syllabus"
                  ? "Download Syllabus Now"
                  : "Sign in"}
            </button>
          </form>
        </>
      ) : (
        <div className="py-5 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
          <h4 className="mt-3 text-lg font-bold text-slate-900">
            {kind === "syllabus"
              ? "Syllabus Downloaded!"
              : kind === "signin"
                ? "Welcome Back!"
                : "Counselling Request Confirmed!"}
          </h4>
          <p className="mt-1.5 text-sm text-slate-600">
            {kind === "syllabus"
              ? "Your MindLyft AI program guide download has started."
              : kind === "signin"
                ? `Signed in preview for ${email}.`
                : `Our Akurdi academic advisor will reach out to ${phone || email} shortly.`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 rounded-lg bg-[#003385] px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-900 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      )}
    </motion.div>
  );
}
