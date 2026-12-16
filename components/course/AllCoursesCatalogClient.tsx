"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Clock,
  Globe,
  Monitor,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import CourseHeroSection from "@/components/course/CourseHeroSection";
import CourseModulesAndTech from "@/components/course/CourseModulesAndTech";
import CourseBottomSections from "@/components/course/CourseBottomSections";
import { PROGRAMS_BY_SLUG } from "@/content/programsData";

const CATALOG_COURSES = [
  {
    slug: "agentic-ai-llm-generative-ai-systems-program",
    image: "/images/course-1.jpg",
  },
  {
    slug: "advanced-artificial-intelligence-machine-learning-certification-program",
    image: "/images/course-2.jpg",
  },
  {
    slug: "75-hours-course-for-non-technical",
    image: "/images/course-3.jpg",
  },
  {
    slug: "75-hours-course-for-technical",
    image: "/images/course-4.jpg",
  },
  {
    slug: "fundamentals-of-data-analytics",
    image: "/images/course-5.jpg",
  },
  {
    slug: "ai-tool-prompt-engineering-automation",
    image: "/images/course-6.jpg",
  },
  {
    slug: "machine-learning-with-ai",
    image: "/images/course-portfolio-1.jpg",
  },
  {
    slug: "level-1-beginner-and-intermediate",
    image: "/images/course-portfolio-2.jpg",
  },
  {
    slug: "100-hour-hybrid-learning-program",
    image: "/images/course-portfolio-3.jpg",
  },
  {
    slug: "ai-assisted-software-development-automation",
    image: "/images/lab-1.jpg",
  },
  {
    slug: "professional-prompt-engineering-ai-communication",
    image: "/images/lab-2.jpg",
  },
  {
    slug: "ai-powered-data-analytics-business-intelligence",
    image: "/images/lab-3.jpg",
  },
];

const SPECIALISATIONS = [
  {
    title: "Generative AI Courses in Pune",
    description:
      "Learn to build with large language models, design effective prompts and ship GenAI applications. Suits engineers, product teams and marketers alike.",
    href: "/courses/ai-tool-prompt-engineering-automation",
  },
  {
    title: "Agentic AI & LLM Courses in Pune",
    description:
      "Go beyond chat interfaces to systems that plan, use tools and complete multi-step tasks independently.",
    href: "/courses/agentic-ai-llm-generative-ai-systems-program",
  },
  {
    title: "Data Analytics Courses in Pune",
    description:
      "Python, SQL, Power BI and AI-assisted analysis built for business, reporting and analyst roles with immediate hiring demand.",
    href: "/courses/fundamentals-of-data-analytics",
  },
  {
    title: "Cyber Security Courses in Pune",
    description:
      "Threat intelligence, cloud security, digital forensics and security operations developed with C3iHub, IIT Kanpur.",
    href: "/course-categories/ai-in-cyber-security-1",
  },
  {
    title: "AI Foundation & Python Courses",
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

export default function AllCoursesCatalogClient() {
  const [selectedBatch, setSelectedBatch] = useState("");
  const [highlightFormKey, setHighlightFormKey] = useState(0);

  const handleReserveBatch = (batchName: string) => {
    setSelectedBatch(batchName);
    setHighlightFormKey((k) => k + 1);
    document.getElementById("demo-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    const nameInput = document.getElementById("demo-full-name");
    setTimeout(() => nameInput?.focus(), 400);
  };

  return (
    <SiteLayout>
      {({ openCounselling, openSyllabus }) => (
        <>
          {/* Hero Section + Book Demo Form + 4-Stat Strip (Exact Screenshot Style) */}
          <CourseHeroSection
            selectedBatch={selectedBatch}
            onChangeBatch={setSelectedBatch}
            highlightFormKey={highlightFormKey}
            onDownloadSyllabus={openSyllabus}
          />

          {/* Market Need Section */}
          <section className="bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.3] tracking-[-0.015em] text-[#8E8E8E]">
                    AI is moving from chatbots to agents.{" "}
                    <span className="text-[#003385]">
                      Companies need people
                    </span>{" "}
                    who can build them.
                  </h2>

                  <p className="mt-6 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#111827]">
                    Explore 15+ project-based AI, Data Analytics, Machine
                    Learning, and C3iHub IIT Kanpur Cybersecurity certification
                    programs in Pune — available in offline, hybrid, and online
                    formats.
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  {[
                    {
                      boldPart: "AI is Pune's fastest-growing job segment",
                      restPart: " in LinkedIn's 2026 jobs report.",
                      icon: TrendingUp,
                    },
                    {
                      boldPart: "Demand for GenAI and LLM skills rose 58%",
                      restPart: " year on year in 2025.",
                      icon: Brain,
                    },
                    {
                      boldPart: "Joint C3iHub, IIT Kanpur certification",
                      restPart: " and live in-person mentorship at Akurdi.",
                      icon: Users,
                    },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.boldPart}
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                        className="flex items-center gap-5 rounded-[14px] bg-[#F6F6F6] px-6 py-5 transition-shadow hover:shadow-md"
                      >
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                          style={{
                            background:
                              "linear-gradient(150deg, #5F9BFF 0%, #6D60E0 100%)",
                          }}
                        >
                          <Icon className="h-6 w-6 stroke-[1.9]" />
                        </div>

                        <p className="text-[16px] sm:text-[17.5px] leading-[1.48] text-[#111827]">
                          <strong className="font-bold text-[#0F172A]">
                            {item.boldPart}
                          </strong>
                          {item.restPart}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Browse by Track Band */}
          <section
            className="py-14 sm:py-18"
            style={{
              background:
                "linear-gradient(180deg, #CCE7FF 0%, #D9E4FF 55%, #DDD5FF 100%)",
            }}
          >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="text-center"
              >
                <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  Browse AI Courses by Specialisation
                </h2>
                <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
                  Not sure where to start? Pick the track that matches where you
                  want to end up.
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SPECIALISATIONS.map((card, idx) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="flex flex-col justify-between rounded-[14px] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <h3 className="text-[19px] sm:text-[20px] font-bold leading-[1.32] text-[#0F172A]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.55] text-[#1E293B]">
                        {card.description}
                      </p>
                    </div>

                    <Link
                      href={card.href}
                      className="mt-6 self-start text-[15.5px] font-medium text-[#1072D8] hover:underline"
                    >
                      Explore track →
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* The Trail Ahead (01 - 06) */}
          <section className="bg-white py-14 sm:py-18">
            <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="text-center"
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                  The Trail Ahead
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  From trailhead to summit
                </h2>
                <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
                  Six waypoints, one route. Every cohort climbs the same trail —
                  from first step to first offer.
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {TRAIL_STEPS.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="rounded-[16px] border border-[#E5E9F6] bg-[#F8FAFF] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6D60E0]/40 hover:shadow-md"
                  >
                    <span className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-[12.5px] font-bold text-[#003385]">
                      {item.step}
                    </span>
                    <h3 className="mt-3 text-[19px] font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-[#334155]">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* All AI Certification Courses Grid with Images */}
          <section id="all-courses" className="bg-white py-14 sm:py-20">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  All AI Certification Courses in Pune
                </h2>
                <p className="mt-2.5 text-[15.5px] sm:text-[16px] text-[#111827]">
                  Offline, online and hybrid formats · Click any program to view
                  full syllabus, fees, and batch details.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CATALOG_COURSES.map(({ slug, image }, idx) => {
                  const course = PROGRAMS_BY_SLUG[slug];
                  if (!course) return null;
                  const mode =
                    course.feeDetails.find(
                      (d) => d.label.toLowerCase() === "mode"
                    )?.value || "Hybrid";
                  const duration = course.stats[0]?.value || "Flexible";

                  return (
                    <motion.article
                      key={slug}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                      className="group flex flex-col justify-between rounded-[22px] bg-[#EBF4FF] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(0,51,133,0.12)]"
                    >
                      <div>
                        <div className="relative h-[185px] w-full overflow-hidden rounded-[14px] bg-white">
                          <Image
                            src={image}
                            alt={course.title}
                            fill
                            loading="eager"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3.5 py-1 text-[13px] font-bold text-[#003385] shadow-sm">
                            {course.feeAmount}
                          </span>
                          {course.launchingSoon && (
                            <span className="absolute top-3 right-3 rounded-full bg-amber-100 px-3 py-1 text-[11.5px] font-semibold text-amber-900 shadow-sm">
                              Launching Soon
                            </span>
                          )}
                        </div>

                        <h3 className="mt-4 text-[19px] sm:text-[20px] font-bold leading-snug text-[#0F172A]">
                          {course.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-[14.5px] leading-[1.55] text-[#1E293B]">
                          {course.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-medium text-[#0F172A]">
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
                          <div className="mt-2.5 flex items-center gap-1.5 text-[13.5px] font-medium text-[#003385]">
                            <User className="h-3.5 w-3.5 shrink-0" />
                            <span>{course.instructor.name}</span>
                          </div>
                        )}
                      </div>

                      <Link
                        href={`/courses/${course.slug}`}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:brightness-105"
                        style={{
                          background:
                            "linear-gradient(90deg, #3B82F6 0%, #7C5CFA 100%)",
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

          {/* Curriculum Zigzag Photos + Tech Stack */}
          <CourseModulesAndTech onDownloadSyllabus={openSyllabus} />

          {/* Instructor, Certificate, Batch Cards, Akurdi Bento, and FAQs */}
          <CourseBottomSections
            selectedBatch={selectedBatch}
            onReserveBatch={handleReserveBatch}
            onOpenCounselling={openCounselling}
          />
        </>
      )}
    </SiteLayout>
  );
}
