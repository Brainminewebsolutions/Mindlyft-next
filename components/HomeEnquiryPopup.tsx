"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  X,
} from "lucide-react";
import PartnerLogos from "@/components/PartnerLogos";
import { submitLead } from "@/lib/submit-lead";

const LEARNER_TYPES = [
  "Fresher / Undergraduate",
  "Working Professional",
  "Career Switcher",
  "Business Owner",
];

export default function HomeEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [learnerType, setLearnerType] = useState(LEARNER_TYPES[0]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const workshopsSection = document.getElementById("workshops");
    if (!workshopsSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(workshopsSection);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await submitLead({
        formName: "Homepage career counselling enquiry",
        name,
        phone,
        message: `Learner type: ${learnerType}`,
      });
      setSubmitted(true);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "We couldn't send your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-enquiry-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className="home-enquiry-dialog relative grid w-full max-w-[1080px] grid-cols-1 overflow-hidden rounded-[24px] border border-[#E7E4F6] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.3)] sm:rounded-[28px] lg:grid-cols-[1fr_0.92fr]"
          >
            <button
              aria-label="Close counselling popup"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition hover:bg-black/55"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="home-enquiry-dialog__visual relative flex min-h-0 flex-col justify-between overflow-hidden bg-[#121033] p-6 text-white sm:p-9 lg:p-12">
              <Image
                src="/images/course-campus.jpg"
                alt="Learners working together at the MindLyft AI campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#09081B]/95 via-[#121033]/80 to-[#312D63]/70" />
              <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(231,228,246,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(231,228,246,.13)_1px,transparent_1px)] [background-size:42px_42px]" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#C4B5FD] backdrop-blur">
                  <GraduationCap className="h-4 w-4" />
                  Career counselling
                </span>
                <h2
                  id="home-enquiry-title"
                  className="mt-5 max-w-[12ch] text-3xl font-extrabold leading-[1.08] tracking-tight sm:mt-7 sm:text-4xl lg:text-5xl"
                >
                  Make your next move in{" "}
                  <span className="bg-gradient-to-r from-[#C4B5FD] to-sky-300 bg-clip-text text-transparent">
                    AI.
                  </span>
                </h2>
                <p className="mt-4 max-w-[38em] text-sm leading-6 text-slate-200 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
                  Tell us where you are in your journey. Our team can help you
                  explore practical AI, data, and cybersecurity learning options.
                </p>
              </div>

              <div className="relative z-10 mt-6 grid gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-3">
                {[
                  "Hands-on learning",
                  "Mentor-led guidance",
                  "Projects for your portfolio",
                  "Akurdi campus and online options",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white backdrop-blur-sm sm:py-3 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="home-enquiry-dialog__form flex min-h-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-8 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="mt-4 text-2xl font-bold text-[#312D63]">
                    Thanks, {name}!
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#625F86]">
                    Our counselling team will contact you about your learning
                    options.
                  </p>
                </div>
              ) : (
                <>
                  <p className="home-enquiry-dialog__eyebrow text-sm font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                    Start a conversation
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#312D63] sm:text-3xl">
                    Talk to our counsellor
                  </h3>
                  <p className="home-enquiry-dialog__form-description mt-2 text-sm leading-6 text-[#625F86]">
                    Share your details and we’ll help you find a suitable next step.
                  </p>

                  <form className="home-enquiry-dialog__form-fields mt-5 space-y-3" onSubmit={handleSubmit}>
                    <label className="block">
                      <span className="sr-only">Full name</span>
                      <input
                        autoComplete="name"
                        className="home-enquiry-dialog__field h-11 w-full rounded-xl border border-[#DAD7EB] bg-white px-4 text-sm text-[#312D63] outline-none transition placeholder:text-[#8581A1] focus:border-[#534C9F] focus:ring-4 focus:ring-[#534C9F]/10"
                        maxLength={150}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter your full name"
                        required
                        value={name}
                      />
                    </label>

                    <label className="block">
                      <span className="sr-only">I am a</span>
                      <select
                        className="home-enquiry-dialog__field h-11 w-full rounded-xl border border-[#DAD7EB] bg-white px-4 text-sm text-[#312D63] outline-none transition focus:border-[#534C9F] focus:ring-4 focus:ring-[#534C9F]/10"
                        onChange={(event) => setLearnerType(event.target.value)}
                        value={learnerType}
                      >
                        {LEARNER_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="sr-only">Contact number</span>
                      <input
                        autoComplete="tel"
                        className="home-enquiry-dialog__field h-11 w-full rounded-xl border border-[#DAD7EB] bg-white px-4 text-sm text-[#312D63] outline-none transition placeholder:text-[#8581A1] focus:border-[#534C9F] focus:ring-4 focus:ring-[#534C9F]/10"
                        inputMode="tel"
                        maxLength={40}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="Contact number"
                        required
                        type="tel"
                        value={phone}
                      />
                    </label>

                    {error && (
                      <p className="text-sm text-red-700" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      className="home-enquiry-dialog__field cta-gradient inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold shadow-[0_12px_28px_rgba(83,76,159,0.24)] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                      disabled={submitting}
                      type="submit"
                    >
                      {submitting ? "Sending..." : "Talk to our counsellor"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>

                  <div className="home-enquiry-dialog__partners mt-5 border-t border-[#E7E4F6] pt-4">
                    <div className="mb-1 flex items-center justify-center gap-2 text-xs font-semibold text-[#625F86]">
                      <ShieldCheck className="h-4 w-4 text-[#534C9F]" />
                      Institutional collaborators
                    </div>
                    <PartnerLogos className="mt-2 gap-2" />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
