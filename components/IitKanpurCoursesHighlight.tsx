"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const IIT_HOME_COURSES = [
  {
    slug: "ai-powered-cybersecurity-professional-certification",
    category: "Flagship Programme",
    title: "AI-Powered Cybersecurity Professional Certification Program",
    badge: "Hybrid • Level 1 + Level 2",
    duration: "100 Hours • Hybrid",
    summary:
      "Complete flagship certification with C3iHub, IIT Kanpur covering cyber defence, AI-driven threat detection, incident response and real-world security labs.",
    href: "/courses/ai-powered-cybersecurity-professional-certification",
  },
  {
    slug: "ai-in-cybersecurity-technical-track-tech-background",
    category: "Capsule Programme",
    title: "AI in Cybersecurity - Technical Track (Tech Background)",
    badge: "60h Recorded + 15h Live",
    duration: "75 Hours • Online",
    summary:
      "Designed for developers, sysadmins and tech graduates focusing on network security, vulnerability assessment, malware analysis and AI security automation.",
    href: "/courses/ai-in-cybersecurity-technical-track-tech-background",
  },
  {
    slug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
    category: "Capsule Programme",
    title: "AI in Cybersecurity - Non-Technical Track (All Backgrounds)",
    badge: "60h Recorded + 15h Live",
    duration: "75 Hours • Online",
    summary:
      "Beginner-friendly track for students, managers and professionals from all backgrounds covering cyber hygiene, fraud prevention and AI-era digital safety.",
    href: "/courses/ai-in-cybersecurity-non-technical-track-all-backgrounds",
  },
];

export default function IitKanpurCoursesHighlight({
  onBookCounselling,
}: {
  onBookCounselling: (courseTitle?: string) => void;
}) {
  return (
    <section
      id="iit-kanpur-courses"
      className="relative py-12 sm:py-16"
      aria-labelledby="iit-courses-heading"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-[#D6D2F0] bg-white px-4 py-2 shadow-sm">
            <div className="relative h-9 w-24 shrink-0">
              <Image
                src="/images/c3ihub.webp"
                alt="C3iHub, IIT Kanpur"
                fill
                sizes="96px"
                className="object-contain"
              />
            </div>
            <span className="h-5 w-[1px] bg-[#D6D2F0]" aria-hidden="true" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
              Joint Certification with C3iHub, IIT Kanpur
            </span>
          </div>

          <h2
            id="iit-courses-heading"
            className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]"
          >
            Courses Offered at MindLyft AI by{" "}
            <span className="text-[#534C9F]">C3iHub, IIT Kanpur</span>
          </h2>
          <p className="mt-3 max-w-[660px] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#312D63]/80">
            Three joint cybersecurity certification programmes developed with
            C3iHub, IIT Kanpur, spanning our Flagship Programme and Capsule
            Programmes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {IIT_HOME_COURSES.map((course) => (
            <article
              key={course.slug}
              className="group flex flex-col justify-between rounded-[22px] border border-[#D6D2F0] bg-white/95 p-6 sm:p-7 shadow-[0_14px_38px_rgba(49,45,99,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#534C9F]/45 hover:shadow-[0_22px_50px_rgba(83,76,159,0.16)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#F0EEFA] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#534C9F]">
                    {course.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#312D63]/75">
                    <Clock className="h-3.5 w-3.5 text-[#534C9F]" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-[18px] sm:text-[19.5px] font-bold leading-snug text-[#312D63] group-hover:text-[#534C9F] transition-colors">
                  <Link href={course.href}>{course.title}</Link>
                </h3>

                <p className="mt-2.5 text-[14px] leading-relaxed text-[#312D63]/80">
                  {course.summary}
                </p>

                <div className="mt-4 inline-flex items-center rounded-lg border border-[#EAE7F8] bg-[#F8F7FB] px-3 py-1.5 text-xs font-semibold text-[#403A82]">
                  {course.badge}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#EAE7F8] pt-4">
                <Link
                  href={course.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#534C9F] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-[#403A82]"
                >
                  <span>Explore Programme</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onBookCounselling(course.title)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D6D2F0] bg-[#F8F7FB] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#312D63] transition-colors hover:border-[#534C9F] hover:text-[#534C9F]"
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
