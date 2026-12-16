"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Monitor,
  User,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import { PROGRAMS_BY_SLUG } from "@/content/programsData";

const CATALOG_SLUGS = [
  "agentic-ai-llm-generative-ai-systems-program",
  "advanced-artificial-intelligence-machine-learning-certification-program",
  "ai-assisted-software-development-automation",
  "professional-prompt-engineering-ai-communication",
  "ai-powered-data-analytics-business-intelligence",
  "python-for-ai-intelligent-automation",
  "artificial-intelligence-for-business-non-technical-professionals",
  "fundamentals-of-data-analytics",
  "ai-tool-prompt-engineering-automation",
  "machine-learning-with-ai",
  "75-hours-course-for-non-technical",
  "75-hours-course-for-technical",
  "level-1-beginner-and-intermediate",
  "level-2-advanced",
  "100-hour-hybrid-learning-program",
];

const SPECIALISATIONS = [
  {
    title: "Generative AI Courses in Pune",
    description:
      "Learn to build with large language models, design effective prompts and ship GenAI applications. Our Gen AI course in Pune suits engineers, product teams and marketers alike.",
    href: "/courses/ai-tool-prompt-engineering-automation",
  },
  {
    title: "Agentic AI and LLM Courses in Pune",
    description:
      "Go beyond chat interfaces to systems that plan, use tools and complete multi-step tasks independently. The most advanced Agentic AI course in Pune available locally.",
    href: "/courses/agentic-ai-llm-generative-ai-systems-program",
  },
  {
    title: "Data Analytics Courses in Pune",
    description:
      "Python, SQL, Power BI and AI-assisted analysis. Built for business, reporting and analyst roles with immediate hiring demand.",
    href: "/courses/fundamentals-of-data-analytics",
  },
  {
    title: "Cyber Security Courses in Pune",
    description:
      "Threat intelligence, cloud security, digital forensics and security operations developed with C3iHub, IIT Kanpur.",
    href: "/course-categories/ai-in-cyber-security-1",
  },
  {
    title: "AI Foundation and Python Courses",
    description:
      "No background required. Start with Python, core machine learning and your first end-to-end project before moving into any specialisation.",
    href: "/courses/python-for-ai-intelligent-automation",
  },
];

const TRAIL_STEPS = [
  {
    step: "01",
    title: "Discover",
    desc: "Explore programs mapped to real industry roles.",
  },
  {
    step: "02",
    title: "Enroll",
    desc: "Pick a flexible cohort that fits your schedule.",
  },
  {
    step: "03",
    title: "Learn",
    desc: "Live sessions and self-paced modules with mentors.",
  },
  {
    step: "04",
    title: "Build Projects",
    desc: "Apply every concept to portfolio-ready builds.",
  },
  {
    step: "05",
    title: "Earn Certification",
    desc: "Validate skills with an industry-recognized credential.",
  },
  {
    step: "06",
    title: "Career Growth",
    desc: "Get matched with placement support and hiring partners.",
  },
];

const ALL_COURSES_FAQS = [
  {
    q: "What formats are available for AI courses in Pune?",
    a: "We offer Offline classroom batches at our Akurdi campus (opposite Akurdi Railway Station), as well as Hybrid and Online formats built around a working week.",
  },
  {
    q: "Are fees published openly for every course?",
    a: "Yes. Full program fees are published openly on every course page — starting from ₹4,999 + GST for focused 30-hour tracks and ₹40,900–₹1,50,000 across full certification & IIT Kanpur joint programmes.",
  },
  {
    q: "Is no-cost EMI available?",
    a: "Yes. No-cost EMI is available across all programs, along with early-enrolment and group offers on selected batches.",
  },
  {
    q: "Do I get placement assistance?",
    a: "Placement support is included in every program: ATS-friendly resume and LinkedIn optimisation, GitHub portfolio reviews, and technical & HR mock interviews.",
  },
];

export default function AllCoursesCatalogClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const courses = CATALOG_SLUGS.map((slug) => PROGRAMS_BY_SLUG[slug]).filter(
    Boolean
  );

  return (
    <SiteLayout>
      {({ openCounselling, openSyllabus }) => (
        <>
          {/* Hero */}
          <section className="bg-white pt-4 pb-10 sm:pt-7 sm:pb-12">
            <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
              <div
                className="rounded-[22px] sm:rounded-[28px] border border-[#E7EBFF] p-7 sm:p-12 shadow-[0_14px_42px_rgba(109,96,224,0.08)]"
                style={{
                  background:
                    "linear-gradient(142deg, #ECF4FF 0%, #E7EEFF 52%, #DFD8FF 100%)",
                }}
              >
                <div className="max-w-[900px]">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-[#003385] shadow-sm">
                    <Award className="h-4 w-4 text-[#534C9F]" />
                    <span>Joint certification with C3iHub, IIT Kanpur</span>
                  </div>

                  <h1 className="mt-4 text-[30px] sm:text-[42px] xl:text-[46px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#002878]">
                    AI Courses in Pune — IIT Kanpur-Backed Certification
                    Programs
                  </h1>

                  <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.62] text-[#111827]">
                    AI certification courses in Pune spanning beginner
                    foundations to advanced Agentic AI and AI Engineering. Every
                    program is project-based, taught by practising industry
                    professionals, and carries joint certification with C3iHub,
                    IIT Kanpur. Fees are published openly on every course page —
                    choose offline batches at our Akurdi campus, or hybrid and
                    online formats built around a working week.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openCounselling("Free Demo Class — AI Courses in Pune")
                      }
                      className="rounded-[12px] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition hover:brightness-105 cursor-pointer"
                      style={{
                        background:
                          "linear-gradient(90deg, #A155FF 0%, #5075FF 55%, #006CFF 100%)",
                      }}
                    >
                      Book a Free Demo Class
                    </button>

                    <button
                      type="button"
                      onClick={openSyllabus}
                      className="inline-flex items-center gap-2 rounded-[12px] border border-slate-200 bg-white/90 px-5 py-3.5 text-[15.5px] font-medium text-[#0F172A] shadow-sm transition hover:bg-white cursor-pointer"
                    >
                      <span>Download Syllabus</span>
                      <ArrowDown className="h-4 w-4 stroke-[2]" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openCounselling("Talk to a Counsellor — Courses")
                      }
                      className="rounded-[12px] border border-[#1E293B] bg-transparent px-5 py-3.5 text-[15.5px] font-medium text-[#0F172A] transition hover:bg-white/70 cursor-pointer"
                    >
                      Talk to a Counsellor
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Learn With Us */}
          <section className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-[760px] mx-auto">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  Why Learn With Us
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  Built like a university. Run like a startup.
                </h2>
                <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] text-[#334155]">
                  The structure of academic rigor, the speed of an applied lab.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    title: "Industry-Relevant Curriculum",
                    desc: "Built with practitioners and updated every cohort to track what employers actually hire for.",
                  },
                  {
                    title: "Hands-On Projects",
                    desc: "Every module ends in a real build — not a quiz — so your portfolio grows as you learn.",
                  },
                  {
                    title: "Expert Mentors",
                    desc: "Learn directly from engineers and researchers working in AI and security today.",
                  },
                  {
                    title: "Career-Focused Learning",
                    desc: "Resume reviews, mock interviews, and hiring-partner intros built into every track.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[18px] border border-[#E7E4F6] bg-[#F8F7FB] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <CheckCircle2 className="h-6 w-6 text-[#534C9F]" />
                    <h3 className="mt-3.5 text-[18px] font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.58] text-[#334155]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* All AI Certification Courses Grid */}
          <section
            id="all-courses"
            className="py-14 sm:py-18"
            style={{
              background:
                "linear-gradient(180deg, #F8F7FB 0%, #EEF4FF 55%, #FFFFFF 100%)",
            }}
          >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  Explore Our Courses
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  All AI Certification Courses in Pune
                </h2>
                <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#334155]">
                  Offline, online and hybrid formats · {courses.length} courses
                  available
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, idx) => {
                  const mode =
                    course.feeDetails.find(
                      (d) => d.label.toLowerCase() === "mode"
                    )?.value || "Hybrid";
                  const duration = course.stats[0]?.value || "Flexible";
                  return (
                    <motion.article
                      key={course.slug}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                      className="flex flex-col justify-between rounded-[20px] border border-[#E5E9F6] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/40 hover:shadow-[0_18px_36px_rgba(83,76,159,0.12)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#EEF2FF] px-3.5 py-1 text-[13.5px] font-bold text-[#003385]">
                            {course.feeAmount}
                          </span>
                          {course.launchingSoon && (
                            <span className="rounded-full bg-amber-100 px-3 py-0.5 text-[12px] font-semibold text-amber-900">
                              Launching Soon
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 text-[19.5px] font-bold leading-snug text-[#0F172A]">
                          {course.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-[1.6] text-[#334155]">
                          {course.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-medium text-[#1E293B]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#007CFF]" />
                            {duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Globe className="h-3.5 w-3.5 text-[#007CFF]" />
                            English
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Monitor className="h-3.5 w-3.5 text-[#007CFF]" />
                            {mode.split(" ")[0]}
                          </span>
                        </div>

                        {course.instructor && (
                          <div className="mt-3 flex items-center gap-1.5 text-[13.5px] font-medium text-[#003385]">
                            <User className="h-3.5 w-3.5 shrink-0" />
                            <span>{course.instructor.name}</span>
                          </div>
                        )}
                      </div>

                      <Link
                        href={`/courses/${course.slug}`}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:brightness-105"
                        style={{
                          background:
                            "linear-gradient(90deg, #3B82F6 0%, #534C9F 100%)",
                        }}
                      >
                        <span>View Course</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Specialisations */}
          <section className="bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  Specialisations
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  Browse AI Courses by Specialisation
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SPECIALISATIONS.map((spec) => (
                  <Link
                    key={spec.title}
                    href={spec.href}
                    className="group flex flex-col justify-between rounded-[18px] border border-[#E5E9F6] bg-[#F8FAFF] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/40 hover:shadow-md"
                  >
                    <div>
                      <h3 className="text-[19px] font-bold text-[#003385] group-hover:text-[#534C9F] transition-colors">
                        {spec.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#334155]">
                        {spec.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#006CFF]">
                      Explore track <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* The Trail Ahead */}
          <section
            className="py-14 sm:py-18"
            style={{
              background:
                "linear-gradient(180deg, #CCE7FF 0%, #D9E4FF 55%, #DDD5FF 100%)",
            }}
          >
            <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#403A82]">
                  The Trail Ahead
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  From trailhead to summit
                </h2>
                <p className="mt-2 text-[15.5px] text-[#1E293B]">
                  Six waypoints, one route. Every cohort climbs the same trail —
                  from first step to first offer.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {TRAIL_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[16px] bg-white p-6 shadow-sm"
                  >
                    <span className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-[12.5px] font-bold text-[#534C9F]">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-[19px] font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-[#334155]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Fees & EMI + FAQs */}
          <section className="bg-white py-14 sm:py-18">
            <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
              <div className="rounded-[22px] border border-[#E7EBFF] bg-[#F8F7FB] p-7 sm:p-10 text-center">
                <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#003385]">
                  Course Fees, EMI Options and Scholarships
                </h2>
                <p className="mx-auto mt-3 max-w-[740px] text-[15.5px] leading-[1.6] text-[#334155]">
                  We publish AI course fees in Pune openly on every course page
                  rather than holding them behind an enquiry form. No-cost EMI
                  is available across all programs, along with early-enrolment
                  and group offers.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openCounselling("Fees & EMI Counselling")}
                    className="rounded-[12px] bg-black px-6 py-3.5 text-[15.5px] font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
                  >
                    Book Free Counselling
                  </button>
                </div>
              </div>

              <h2 className="mt-14 text-center text-[26px] sm:text-[32px] font-extrabold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
              <div className="mt-8 space-y-3.5">
                {ALL_COURSES_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-[12px] border border-[#E5E9F6] bg-white p-5 sm:p-6 shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left font-bold text-[17px] text-[#0F172A] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <span className="text-[#534C9F]">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-[15px] leading-[1.6] text-[#334155]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}
