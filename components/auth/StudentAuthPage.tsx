"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  LoaderCircle,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { FormEvent, useState } from "react";
import PartnerLogos from "@/components/PartnerLogos";
import {
  registerStudent,
  signInStudent,
} from "@/lib/studentAuth";
import type { StudentRegistration } from "@/lib/studentAuth";

type AuthMode = "login" | "register";

const COURSE_INTERESTS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Cyber Security",
  "Web Development",
  "Cloud Computing",
  "DevOps",
  "Blockchain",
];

function safeInternalPath(value: string | null): string | null {
  return value?.startsWith("/") && !value.startsWith("//") ? value : null;
}

function AuthBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,181,253,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.13) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at 38% 42%, black 4%, transparent 76%)",
        }}
      />
      <motion.div
        animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#534C9F]/45 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -18, 0], y: [0, 22, 0], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 right-[-4rem] h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#09081B]/70 to-transparent" />
    </div>
  );
}

export default function StudentAuthPage({ mode }: { mode: AuthMode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [courseInterest, setCourseInterest] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(
    searchParams.get("registered") === "1"
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        const details: StudentRegistration = {
          name: name.trim(),
          email: email.trim(),
          password,
          ...(phone.trim() ? { phone: phone.trim() } : {}),
          ...(courseInterest ? { courseInterest } : {}),
        };
        await registerStudent(details);
        const next = safeInternalPath(searchParams.get("next")) ??
          safeInternalPath(searchParams.get("from"));
        const loginUrl = new URL("/login", window.location.origin);
        loginUrl.searchParams.set("registered", "1");
        if (next) loginUrl.searchParams.set("next", next);
        router.replace(`${loginUrl.pathname}${loginUrl.search}`);
        return;
      }

      const result = await signInStudent(email.trim(), password);
      const next = safeInternalPath(searchParams.get("next")) ??
        safeInternalPath(searchParams.get("from"));
      const roleDestination =
        result.role?.toUpperCase() === "STUDENT" || !result.role
          ? "/student/courses"
          : "/";
      router.replace(next ?? roleDestination);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "We couldn't complete your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClassName =
    "h-11 w-full min-w-0 rounded-xl border border-[#E1E5F0] bg-[#F8FAFD] px-3.5 text-[14px] text-[#18203B] outline-none transition placeholder:text-[#A4AEC3] focus:border-[#7770E8] focus:ring-4 focus:ring-[#7770E8]/10 disabled:opacity-60";
  const accountSwitchHref = (() => {
    const path = isRegister ? "/login" : "/register";
    const next = safeInternalPath(searchParams.get("next")) ??
      safeInternalPath(searchParams.get("from"));
    return next ? `${path}?next=${encodeURIComponent(next)}` : path;
  })();

  return (
    <main className="grid min-h-screen bg-[#F8F7FB] text-[#312D63] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="relative isolate flex min-h-[300px] flex-col overflow-hidden bg-[#080B21] px-5 py-5 text-white sm:min-h-[330px] sm:px-8 sm:py-7 lg:min-h-screen lg:px-10 lg:py-9 xl:px-16">
        <AuthBackdrop />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="MindLyft AI home"
            className="inline-flex items-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
          >
            <Image
              src="/images/mindlyft-emblem.png"
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
              loading="eager"
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
            <span className="ml-2 font-[family-name:var(--font-lora)] text-[21px] font-semibold tracking-[-0.03em] text-white sm:text-[24px]">
              MindLyft AI
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-xs font-semibold text-white/85 backdrop-blur transition hover:border-white/30 hover:bg-white/[0.12]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden min-[360px]:inline">Back to website</span>
            <span className="min-[360px]:hidden">Back</span>
          </Link>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[650px] flex-1 flex-col justify-center py-7 text-center lg:py-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-sky-200 shadow-[0_0_32px_rgba(96,165,250,0.18)] sm:h-14 sm:w-14">
              {isRegister ? (
                <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
              ) : (
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
              )}
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-200 sm:text-xs">
              MindLyft AI learner portal
            </p>
            <h1 className="mx-auto mt-2 max-w-[17ch] text-[25px] font-extrabold leading-tight tracking-tight text-white sm:text-[34px] lg:text-[42px]">
              {isRegister
                ? "Create your account"
                : "Pick up where your next career begins."}
            </h1>
            <p className="mx-auto mt-2 max-w-[42ch] text-[13px] leading-5 text-slate-300 sm:mt-3 sm:text-[15px] sm:leading-6">
              {isRegister
                ? "Free student registration — start learning with a community built for what comes next."
                : "Sign in to continue learning, explore your courses, and keep building practical skills."}
            </p>
          </motion.div>

          <div className="mt-6 sm:mt-8 lg:mt-12">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-300/80 sm:mb-3 sm:text-[11px]">
              Learning with trusted collaborators
            </p>
            <PartnerLogos dark className="gap-2 sm:gap-3" />
          </div>
        </div>

        <p className="relative z-10 hidden text-center text-xs text-slate-400 lg:block">
          Learn by building. Grow with expert guidance.
        </p>
      </section>

      <section className="relative flex items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-10 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="w-full max-w-[480px]"
        >
          <div className="mb-5 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7770E8]">
              {isRegister ? "Start learning" : "Welcome back"}
            </p>
            <h2 className="mt-1 text-[26px] font-extrabold tracking-tight text-[#25234F] sm:text-[32px]">
              {isRegister ? "Join MindLyft AI" : "Sign in to your account"}
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-[#74738C]">
              {isRegister
                ? "Create a student account to access your learning journey."
                : "Enter your learner account details to continue."}
            </p>
          </div>

          <div className="rounded-[22px] border border-[#E8E8F0] bg-white p-5 shadow-[0_18px_55px_rgba(49,45,99,0.10)] sm:p-7">
            {registered && !isRegister && (
              <div
                className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-800"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Your account is ready. Sign in to continue.</span>
              </div>
            )}

            {error && (
              <div
                className="mb-4 rounded-xl border border-rose-100 bg-rose-50 px-3.5 py-3 text-sm leading-5 text-rose-700"
                role="alert"
              >
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {isRegister && (
                <label className="block space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                    Full name
                  </span>
                  <input
                    autoComplete="name"
                    className={inputClassName}
                    maxLength={150}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Jane Doe"
                    required
                    value={name}
                  />
                </label>
              )}

              <label className="block space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                  Email
                </span>
                <input
                  autoComplete="email"
                  className={inputClassName}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setRegistered(false);
                  }}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </label>

              {isRegister && (
                <>
                  <label className="block space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                      Phone <span className="font-medium normal-case tracking-normal text-[#9A9EB0]">(optional)</span>
                    </span>
                    <input
                      autoComplete="tel"
                      className={inputClassName}
                      maxLength={40}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+91 98765 43210"
                      type="tel"
                      value={phone}
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                      Course interest <span className="font-medium normal-case tracking-normal text-[#9A9EB0]">(optional)</span>
                    </span>
                    <select
                      className={`${inputClassName} appearance-auto`}
                      onChange={(event) => setCourseInterest(event.target.value)}
                      value={courseInterest}
                    >
                      <option value="">Select a course...</option>
                      {COURSE_INTERESTS.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                  <span>Password</span>
                  {!isRegister && (
                    <Link
                      href="/contact"
                      className="normal-case tracking-normal text-[#6258DA] hover:underline"
                    >
                      Need help signing in?
                    </Link>
                  )}
                </span>
                <span className="relative block">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A4AEC3]" />
                  <input
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    className={`${inputClassName} pl-10 pr-11`}
                    minLength={isRegister ? 8 : undefined}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={isRegister ? "At least 8 characters" : "Enter your password"}
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9299AD] transition hover:text-[#534C9F]"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </span>
              </label>

              {isRegister && (
                <label className="block space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#777C91]">
                    Confirm password
                  </span>
                  <span className="relative block">
                    <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A4AEC3]" />
                    <input
                      autoComplete="new-password"
                      className={`${inputClassName} pl-10 pr-11`}
                      minLength={8}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      placeholder="Re-enter your password"
                      required
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                    />
                    <button
                      aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9299AD] transition hover:text-[#534C9F]"
                      onClick={() => setShowConfirmPassword((visible) => !visible)}
                      type="button"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </span>
                </label>
              )}

              <button
                className="group mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B42E8] via-[#534CDB] to-[#3679F6] px-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(83,76,219,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(83,76,219,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#534C9F] disabled:cursor-wait disabled:opacity-70"
                disabled={submitting}
                type="submit"
              >
                {submitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    {isRegister ? "Creating account..." : "Signing in..."}
                  </>
                ) : (
                  <>
                    {isRegister ? "Create Student Account" : "Sign In"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            <div className="my-4 flex items-center gap-3 text-xs text-[#A4A7B8]">
              <span className="h-px flex-1 bg-[#ECECF2]" />
              or
              <span className="h-px flex-1 bg-[#ECECF2]" />
            </div>

            <Link
              href={accountSwitchHref}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#E2E5EF] bg-[#F9FAFC] px-4 text-sm font-semibold text-[#4C4D67] transition hover:border-[#C8C5F1] hover:bg-[#F2F1FF] hover:text-[#534C9F]"
            >
              {isRegister
                ? "Sign in to an existing account"
                : "Create a student account"}
            </Link>
          </div>
          <p className="mt-5 text-center text-xs leading-5 text-[#8B8DA1]">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="font-semibold text-[#6258DA] hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-semibold text-[#6258DA] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </motion.div>
      </section>
    </main>
  );
}
