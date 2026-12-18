"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Clock, Globe, Monitor, User } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import HeroBulletList from "@/components/HeroBulletList";

const CYBER_PROGRAMS = [
  {
    title: "75 Hours Course for Non-Technical",
    price: "₹50,000",
    duration: "75 h",
    language: "English",
    mode: "Online",
    instructor: "Dr. Pallavi Bangare",
    href: "/courses/75-hours-course-for-non-technical",
    description:
      "Beginner-friendly cybersecurity skilling program for students and professionals with little or no technical background, covering cyber hygiene, phishing, financial fraud, identity theft, and ransomware.",
    highlights: ["Students", "Professionals", "Career Changers"],
  },
  {
    title: "75 Hours Course for Technical",
    price: "₹40,900",
    duration: "75 h",
    language: "English",
    mode: "Online",
    instructor: "Dr. Pallavi Bangare",
    href: "/courses/75-hours-course-for-technical",
    description:
      "Comprehensive online technical cybersecurity program covering system security, network security, application security, cryptography, and operating system protection with virtual lab exercises.",
    highlights: ["Students", "Professionals", "Career Changers"],
  },
  {
    title: "Level 2 – Advanced",
    price: "₹90,000",
    duration: "60 h",
    language: "English",
    mode: "Offline",
    instructor: "Ajinkya Panday",
    href: "/courses/level-2-advanced",
    description:
      "Build industry-ready skills in Cybersecurity, AI, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a 60-hour hybrid learning experience.",
    highlights: [
      "24 Hours Classroom Training",
      "15 Hours Recorded Content",
      "12 Hours Live Online Sessions",
    ],
  },
  {
    title: "Level 1- Beginner and Intermediate",
    price: "₹60,000",
    duration: "40 h",
    language: "English",
    mode: "Offline",
    instructor: "Kuche Ganesh",
    href: "/courses/level-1-beginner-and-intermediate",
    description:
      "40-hour hybrid learning program covering IT & OS Hardening, Networking, Web & API VAPT, Cloud Computing & Security, and Incident Response & Threat Intelligence.",
    highlights: [
      "16 Hours Classroom Training",
      "10 Hours Recorded Content",
      "8 Hours Live Online Sessions",
    ],
  },
  {
    title: "100-Hour Hybrid Learning Program",
    price: "₹1,50,000",
    duration: "100 h",
    language: "English",
    mode: "Offline",
    instructor: "Aman Raj",
    href: "/courses/100-hour-hybrid-learning-program",
    description:
      "AI in Cybersecurity Professional Certification Program bridging academic learning and industry expectations across 9 modules including AI Security, OSINT, VAPT, Cloud, and Digital Forensics.",
    highlights: [
      "100-Hour Hybrid Learning",
      "Industry-Oriented Curriculum",
      "AI-Powered Cybersecurity",
    ],
  },
];

const CYBER_INSTRUCTORS = [
  {
    name: "Ajinkya Panday",
    bio: "Cybersecurity professional specializing in OT and ICS/SCADA security, with strong experience securing critical infrastructure, leading major OT security initiatives, and implementing ISO 27001 frameworks.",
  },
  {
    name: "Aman Raj",
    bio: "Cyber Security Instructor and Cloud Security Specialist who has trained professionals from the Indian Army, CID, Cyber Police, NIC, NHAI, the Ministry of Power, Bhilai Steel Plant (SAIL), and public sector organizations.",
  },
  {
    name: "Amrish Khari",
    bio: "Cyber Security Instructor at C3iHub, IIT Kanpur, with nearly 10 years of experience in Cybersecurity, Ethical Hacking, VAPT, Network Security, and Incident Response.",
  },
  {
    name: "Deexitha Valurowtu",
    bio: "Forensic Analyst at C3iHub, IIT Kanpur, specializing in Digital Forensics, Incident Response, Log Analysis, and Cyber Security Investigations. Qualified in FACTS.",
  },
  {
    name: "Kuche Ganesh",
    bio: "Cybersecurity Professional, Researcher, and Trainer holding an M.Sc in Cybersecurity and currently pursuing a Ph.D. in Cybersecurity, advancing research in cyber defense.",
  },
  {
    name: "Ivan Das",
    bio: "Cybersecurity Instructor at C3iHub, IIT Kanpur, with over 10 years of experience and Certified EC-Council Instructor (CEI) credentials specializing in Ethical Hacking and VAPT.",
  },
  {
    name: "Kuldeep Sonar",
    bio: "Senior Program Manager with 15+ years of expertise in AI Security, Cyber Security, Application Security, Supply Chain Security, ISMS, Dark Web Analysis, ZTNA, and DevSecOps.",
  },
  {
    name: "Dr. Satya Prakash",
    bio: "Senior Program Manager (Cyber Security) at C3iHub, IIT Kanpur, with prior academic appointments at NLIU Bhopal, NFSU Bhopal, and ECC Prayagraj.",
  },
  {
    name: "Shweta Verma",
    bio: "Senior Lead Cybersecurity Expert at C3iHub, IIT Kanpur with 15+ years of experience in Network Administration, Enterprise Firewalls, Ethical Hacking, Digital Forensics, and cybercrime investigation.",
  },
];

export default function CyberSecurityCategoryClient() {
  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <>
          {/* Hero */}
          <section className="bg-white pt-4 pb-8 sm:pt-7 sm:pb-12">
            <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
              <div
                className="rounded-[22px] sm:rounded-[28px] border border-[#E7EBFF] p-7 sm:p-12 shadow-[0_14px_42px_rgba(109,96,224,0.08)]"
                style={{
                  background:
                    "linear-gradient(142deg, #ECF4FF 0%, #E7EEFF 52%, #DFD8FF 100%)",
                }}
              >
                <div className="max-w-[820px]">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-[#003385] shadow-sm">
                    <Award className="h-4 w-4 text-[#6D60E0]" />
                    <span>MindLyft AI × C3iHub, IIT Kanpur</span>
                  </div>

                  <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                    AI IN CYBER SECURITY
                  </p>

                  <h1 className="mt-2 text-[30px] sm:text-[42px] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#003181]">
                    Future-Proof Your Career with AI-Powered Cybersecurity
                  </h1>

                  <HeroBulletList
                    className="mt-4 text-[15.5px] leading-[1.6] text-[#111827] sm:text-[17px]"
                    items="Build industry-ready skills in Cybersecurity, Artificial Intelligence, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a comprehensive hybrid learning experience designed for the digital age."
                  />

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#cyber-programs"
                      className="rounded-[12px] px-6 py-3.5 text-[16.5px] font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.28)] transition hover:brightness-105"
                      style={{
                        background:
                          "linear-gradient(90deg, #A155FF 0%, #5075FF 55%, #006CFF 100%)",
                      }}
                    >
                      Explore Our Courses
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        openCounselling(
                          "Cyber Security Program Comparison — C3iHub IIT Kanpur"
                        )
                      }
                      className="rounded-[12px] border border-[#0F172A] bg-white/80 px-6 py-3.5 text-[16px] font-medium text-[#0F172A] transition hover:bg-white cursor-pointer"
                    >
                      Book a free counselling call
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5 Programs Grid */}
          <section id="cyber-programs" className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                  Find your next skill
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  5 C3iHub IIT Kanpur × MindLyft AI Programmes
                </h2>
                <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
                  Compare levels, formats, hours, and fees to choose the right
                  cybersecurity track.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CYBER_PROGRAMS.map((prog, idx) => (
                  <motion.article
                    key={prog.href}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="flex flex-col justify-between rounded-[20px] border border-[#E5E9F6] bg-[#F8FAFF] p-6 sm:p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#EEF2FF] px-3.5 py-1 text-[13px] font-bold text-[#003385]">
                          {prog.price}
                        </span>
                        <span className="text-[13px] font-medium text-[#64748B]">
                          {prog.mode}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[20px] font-bold leading-snug text-[#0F172A]">
                        {prog.title}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#334155]">
                        {prog.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-3 text-[13.5px] font-medium text-[#1E293B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-[#007CFF]" />
                          {prog.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="h-4 w-4 text-[#007CFF]" />
                          {prog.language}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Monitor className="h-4 w-4 text-[#007CFF]" />
                          {prog.mode}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-[14px] font-medium text-[#003385]">
                        <User className="h-4 w-4 shrink-0" />
                        <span>{prog.instructor}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {prog.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#334155] border border-[#E2E8F0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={prog.href}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:brightness-105"
                      style={{
                        background:
                          "linear-gradient(90deg, #3B82F6 0%, #7C5CFA 100%)",
                      }}
                    >
                      <span>View Program</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* Meet Your Instructors */}
          <section
            className="py-14 sm:py-18"
            style={{
              background:
                "linear-gradient(180deg, #ECE8FF 0%, #F4F1FF 65%, #FFFFFF 100%)",
            }}
          >
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6D60E0]">
                  Faculty &amp; C3iHub Mentors
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#003385]">
                  Meet Your Instructors
                </h2>
                <p className="mt-2 text-[15.5px] sm:text-[16px] text-[#1E293B]">
                  Learn from industry experts with real-world cybersecurity
                  experience.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CYBER_INSTRUCTORS.map((inst) => (
                  <div
                    key={inst.name}
                    className="rounded-[18px] border border-[#E5E9F6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                  >
                    <h3 className="text-[18.5px] font-bold text-[#003385]">
                      {inst.name}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#334155]">
                      {inst.bio}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}
