"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const CDAC_HOME_COURSES = [
  {
    slug: "advanced-certification-in-data-analytics-with-ai",
    title: "Advanced Certification in Data Analytics with AI",
    badge: "PySpark, ML, Stats & ETL",
    duration: "120+ Hours • 4-5 Months",
    summary:
      "End-to-end Excel, SQL, Power BI, Tableau, Python & Generative AI paired with C-DAC conducted PySpark, Machine Learning, Forecasting & Data Pipelines.",
    href: "/courses/advanced-certification-in-data-analytics-with-ai",
  },
  {
    slug: "advanced-certification-in-cloud-computing-aws-core",
    title: "Advanced Certification in Cloud Computing AWS Core",
    badge: "IAM, VPC, RDS & Serverless",
    duration: "120+ Hours • 4-5 Months",
    summary:
      "Cloud fundamentals, Linux, Networking, AWS Core, Multi-Cloud, Docker, Kubernetes & Terraform with 4 C-DAC conducted AWS specialization tracks.",
    href: "/courses/advanced-certification-in-cloud-computing-aws-core",
  },
  {
    slug: "advanced-certification-in-agentic-ai-intelligent-automation",
    title: "Advanced Certification in Agentic AI & Intelligent Automation",
    badge: "80h Foundation + 40h Agentic AI",
    duration: "120 Hours • 17 Modules",
    summary:
      "From Python, ML, NLP & LLM foundations to tool-calling agents, LangChain, LangGraph workflows, n8n automations and MCP integrations.",
    href: "/courses/advanced-certification-in-agentic-ai-intelligent-automation",
  },
  {
    slug: "advanced-certification-in-deep-learning-neural-network-applications",
    title: "Advanced Certification in Deep Learning & Neural Network Applications",
    badge: "80h ML + 40h Deep Learning",
    duration: "120 Hours • 13 Modules",
    summary:
      "Python and ML mathematics progressing into neural network optimization, CNNs for computer vision, RNN/LSTM/GRU sequence models and API deployment.",
    href: "/courses/advanced-certification-in-deep-learning-neural-network-applications",
  },
];

export default function CdacCoursesHighlight({
  onBookCounselling,
}: {
  onBookCounselling: (courseTitle?: string) => void;
}) {
  return (
    <section
      id="cdac-courses"
      className="relative py-10 sm:py-12"
      aria-labelledby="cdac-courses-heading"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-[#D6D2F0] bg-white px-4 py-2 shadow-sm">
            <div className="relative h-9 w-24 shrink-0">
              <Image
                src="/images/cdaclogo.jpeg"
                alt="C-DAC ACTS"
                fill
                sizes="96px"
                className="object-contain"
              />
            </div>
            <span className="h-5 w-[1px] bg-[#D6D2F0]" aria-hidden="true" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
              Courses Offered at MindLyft AI by C&#8209;DAC ACTS
            </span>
          </div>

          <h2
            id="cdac-courses-heading"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]"
          >
            C&#8209;DAC ACTS{" "}
            <span className="text-[#534C9F]">Advanced Certification</span>{" "}
            Programs
          </h2>
          <p className="mt-3 max-w-[660px] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#312D63]/80">
            Four specialized 120-hour certification programs combining MindLyft AI
            classroom labs with C&#8209;DAC ACTS conducted modules and assessed
            capstones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CDAC_HOME_COURSES.map((course, idx) => (
            <article
              key={course.slug}
              className="group flex flex-col justify-between rounded-[22px] border border-[#D6D2F0] bg-white/95 p-6 sm:p-7 shadow-[0_14px_38px_rgba(49,45,99,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/45 hover:shadow-[0_22px_50px_rgba(83,76,159,0.16)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#F0EEFA] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#534C9F]">
                    Program 0{idx + 1} • C&#8209;DAC ACTS
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#312D63]/75">
                    <Clock className="h-3.5 w-3.5 text-[#534C9F]" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-[19px] sm:text-[21px] font-bold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                  <Link href={course.href}>{course.title}</Link>
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#312D63]/80">
                  {course.summary}
                </p>

                <div className="mt-4 inline-flex items-center rounded-lg border border-[#EAE7F8] bg-[#F8F7FB] px-3 py-1.5 text-xs font-semibold text-[#403A82]">
                  {course.badge}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#EAE7F8] pt-4">
                <Link
                  href={course.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#534C9F] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-[#403A82]"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onBookCounselling(course.title)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D2F0] bg-[#F8F7FB] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#312D63] transition-colors hover:border-[#534C9F] hover:text-[#534C9F]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#534C9F]" />
                  <span>Book Demo</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
