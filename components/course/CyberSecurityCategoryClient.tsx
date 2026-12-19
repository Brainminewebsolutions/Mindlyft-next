"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, CheckCircle2, Clock, Globe, Mail, Monitor, Phone, ShieldCheck, Star, User } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import HeroBulletList from "@/components/HeroBulletList";
import { IIT_STUDENT_REVIEWS } from "@/content/programsData";
import { useRouter } from "next/navigation";
import { buildThankYouUrl, submitLead } from "@/lib/submit-lead";

const CYBER_PROGRAMS = [
  {
    title: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
    price: "₹4,499",
    duration: "75 h (60h Recorded + 15h Live)",
    language: "English",
    mode: "Online",
    instructor: "Dr. Pallavi Bangare",
    href: "/courses/ai-in-cybersecurity-non-technical-track-all-backgrounds",
    description:
      "75-hour online Cybersecurity Skilling Program for students and professionals from all backgrounds. Zero coding required, covering cyber hygiene, phishing, UPI/financial fraud, identity theft, and ransomware.",
    highlights: ["All Backgrounds", "8 Modules", "C3iHub IIT Kanpur"],
  },
  {
    title: "AI in Cybersecurity – Technical Track (Tech Background)",
    price: "₹4,499",
    duration: "75 h (60h Recorded + 15h Live)",
    language: "English",
    mode: "Online",
    instructor: "Dr. Pallavi Bangare",
    href: "/courses/ai-in-cybersecurity-technical-track-tech-background",
    description:
      "75-hour online technical cybersecurity program covering CIA Triad, cyber threat landscape, encryption, network & device security, OWASP application security, and OS hardening with live labs.",
    highlights: ["Tech Background", "6 Modules", "C3iHub IIT Kanpur"],
  },
  {
    title: "Level 2 – Advanced",
    price: "₹75,000",
    duration: "60 h",
    language: "English",
    mode: "Hybrid",
    instructor: "Ajinkya Panday",
    href: "/courses/level-2-advanced",
    description:
      "Build industry-ready skills in AI Security & Governance, OSINT & Dark Web, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations.",
    highlights: [
      "40% Classroom Training",
      "30% Recorded Content",
      "30% Live Online Sessions",
    ],
  },
  {
    title: "Level 1 – Beginner and Intermediate",
    price: "₹50,000",
    duration: "40 h",
    language: "English",
    mode: "Hybrid",
    instructor: "Kuche Ganesh",
    href: "/courses/level-1-beginner-and-intermediate",
    description:
      "40-hour hybrid learning program covering IT & OS Hardening, Networking, Governance, Web & API VAPT, and Cloud Computing & Security.",
    highlights: [
      "Foundation & Core Security",
      "Hands-on VAPT Labs",
      "C3iHub IIT Kanpur",
    ],
  },
  {
    title: "AI-Powered Cybersecurity Professional Certification (100h Combo)",
    price: "₹1,20,300",
    duration: "100 h",
    language: "English",
    mode: "Hybrid",
    instructor: "Aman Raj",
    href: "/courses/ai-powered-cybersecurity-professional-certification",
    description:
      "Complete 100-hour Hybrid Portfolio combining Level 1 & Level 2 across 9 modules including AI Security, OSINT, VAPT, Cloud Security, Incident Response, and Digital Forensics (saves ₹4,700).",
    highlights: [
      "100-Hour Hybrid Learning",
      "9 Industry Modules",
      "Save ₹4,700 Combo",
    ],
  },
];

const FEE_COMPARISON_ROWS = [
  { program: "Level 1 – Foundation & Core Security", duration: "40 Hours", mode: "Hybrid", fee: "₹50,000/-", focus: "IT Hardening, Networking, VAPT & Cloud" },
  { program: "Level 2 – Advanced, AI & Cloud Security", duration: "60 Hours", mode: "Hybrid", fee: "₹75,000/-", focus: "AI Security, OSINT, SOC, IR & Forensics" },
  { program: "Complete Combo (Level 1 + Level 2)", duration: "100 Hours", mode: "Hybrid", fee: "₹1,20,300/-", focus: "Full Mastery across all 9 Modules (Save ₹4,700)" },
  { program: "Technical Track Capsule Course", duration: "75 Hours", mode: "Online", fee: "₹4,499/-", focus: "60h Recorded + 15h Live Daily Labs (6 Modules)" },
  { program: "Non-Technical Track Capsule Course", duration: "75 Hours", mode: "Online", fee: "₹4,499/-", focus: "60h Recorded + 15h Live Sessions (8 Modules)" },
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
  const router = useRouter();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [track, setTrack] = useState("100h Professional Certification Combo");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!name.trim() || !mobile.trim()) {
      setErr("Please enter your name and mobile number.");
      return;
    }
    setSending(true);
    try {
      await submitLead({
        formName: "AI-Powered Cybersecurity Professional Certification",
        name: name.trim(),
        phone: mobile.trim(),
        message: `Preferred track: ${track}`,
      });
      setSent(true);
      router.push(
        buildThankYouUrl("AI-Powered Cybersecurity Professional Certification", name)
      );
    } catch {
      setErr("Could not submit enquiry. Please call +91 99608 20303.");
    } finally {
      setSending(false);
    }
  };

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
                    C3iHub IIT KANPUR · CYBERSECURITY COURSE PORTFOLIO
                  </p>

                  <h1 className="mt-2 text-[30px] sm:text-[42px] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#003181]">
                    AI-Powered Cybersecurity Professional Certification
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
                          "Cyber Security Program Comparison, C3iHub IIT Kanpur"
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

          {/* Course & Fee Comparison (From Cybersecurity Portfolio PDF) */}
          <section className="bg-[#F8F7FB] py-12 sm:py-16">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  COURSE &amp; FEE COMPARISON
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#312D63]">
                  Compare Levels, Tracks &amp; Fee Structure
                </h2>
              </div>

              <div className="mt-8 overflow-x-auto rounded-[20px] border border-[#534C9F]/15 bg-white shadow-[0_12px_32px_rgba(49,45,99,0.06)]">
                <table className="w-full min-w-[680px] text-left text-[14.5px]">
                  <thead className="bg-[#312D63] text-white">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Program / Level</th>
                      <th className="px-6 py-4 font-semibold">Duration</th>
                      <th className="px-6 py-4 font-semibold">Mode</th>
                      <th className="px-6 py-4 font-semibold">Fees</th>
                      <th className="px-6 py-4 font-semibold">Focus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E4F6] text-[#1E293B]">
                    {FEE_COMPARISON_ROWS.map((row) => (
                      <tr key={row.program} className="hover:bg-[#F8F7FB]">
                        <td className="px-6 py-4 font-bold text-[#312D63]">{row.program}</td>
                        <td className="px-6 py-4">{row.duration}</td>
                        <td className="px-6 py-4">{row.mode}</td>
                        <td className="px-6 py-4 font-bold text-[#534C9F]">{row.fee}</td>
                        <td className="px-6 py-4 text-[#475569]">{row.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Enquire About This Program */}
          <section id="enquire-program" className="bg-white py-12 sm:py-16">
            <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[24px] border border-[#534C9F]/20 bg-[#F8F7FB] p-6 sm:p-10 shadow-[0_14px_36px_rgba(49,45,99,0.08)]">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E7E4F6] px-3.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#312D63]">
                    <ShieldCheck className="h-4 w-4 text-[#534C9F]" />
                    Admissions Open
                  </span>
                  <h2 className="mt-3 text-[26px] sm:text-[32px] font-extrabold text-[#312D63]">
                    Enquire About This Program
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#403A82]">
                    Get the complete Cybersecurity Course Portfolio brochure, batch schedule, and guidance on choosing Level 1, Level 2, 100h Combo, or the 75-hour Technical / Non-Technical Track.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[14.5px] font-medium text-[#312D63]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#534C9F]" />
                      Co-branded MindLyft AI &amp; C3iHub, IIT Kanpur Certification
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#534C9F]" />
                      Hands-on labs: Burp Suite, Wireshark, Nmap, Splunk &amp; Autopsy
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-6 rounded-[18px] bg-white p-6 border border-[#534C9F]/15 shadow-sm">
                  {sent ? (
                    <div className="py-8 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                      <h3 className="mt-3 text-[19px] font-bold text-[#312D63]">
                        Enquiry Received
                      </h3>
                      <p className="mt-1.5 text-[14px] text-[#475569]">
                        Our admissions counsellor will reach out shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquiry} className="space-y-4">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#312D63]">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="mt-1 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-[#0F172A] outline-none focus:border-[#534C9F]"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#312D63]">
                          Mobile Number
                        </label>
                        <input
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="mt-1 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-[#0F172A] outline-none focus:border-[#534C9F]"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#312D63]">
                          Preferred Track
                        </label>
                        <select
                          value={track}
                          onChange={(e) => setTrack(e.target.value)}
                          className="mt-1 w-full rounded-[10px] border border-[#CBD5E1] px-3.5 py-2.5 text-[14.5px] text-[#0F172A] outline-none focus:border-[#534C9F]"
                        >
                          <option>100h Professional Certification Combo</option>
                          <option>Level 1 – Foundation &amp; Core Security (40h)</option>
                          <option>Level 2 – Advanced, AI &amp; Cloud Security (60h)</option>
                          <option>Technical Track (75h Online)</option>
                          <option>Non-Technical Track (75h Online)</option>
                        </select>
                      </div>
                      {err && <p className="text-[13px] font-medium text-red-600">{err}</p>}
                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full rounded-[12px] bg-[#534C9F] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#403A82] disabled:opacity-60 cursor-pointer"
                      >
                        {sending ? "Submitting..." : "Enquire About This Program"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section className="bg-[#F8F7FB] py-12 sm:py-16">
            <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#534C9F]">
                  TESTIMONIALS
                </p>
                <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#312D63]">
                  What Our Learners Say
                </h2>
              </div>
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {IIT_STUDENT_REVIEWS.slice(0, 3).map((review) => (
                  <div
                    key={review.name}
                    className="rounded-[18px] border border-[#534C9F]/15 bg-white p-6 shadow-[0_8px_24px_rgba(49,45,99,0.05)]"
                  >
                    <div className="flex items-center gap-1 text-amber-500">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7E4F6] text-[13px] font-bold text-[#312D63]">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-[14.5px] font-bold text-[#312D63]">{review.name}</p>
                        <p className="text-[12.5px] text-[#64748B]">{review.role}</p>
                      </div>
                    </div>
                  </div>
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

          {/* Admissions & Counselling / Enquire About The Next Batch */}
          <section className="relative overflow-hidden bg-[#121033] py-14 sm:py-16 text-white">
            <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-[640px]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#E7E4F6]">
                    Admissions &amp; Counselling
                  </span>
                  <h2 className="mt-3 text-[28px] sm:text-[38px] font-extrabold leading-[1.15]">
                    Enquire About The Next Batch
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-white/80">
                    Talk to our admissions team about registration, upcoming batch schedules, and choosing the right MindLyft AI &amp; C3iHub, IIT Kanpur cybersecurity certification.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      openCounselling("AI-Powered Cybersecurity Professional Certification")
                    }
                    className="inline-flex items-center gap-2 rounded-[12px] bg-[#534C9F] px-6 py-3.5 text-[15.5px] font-semibold text-white shadow-lg transition hover:bg-[#403A82] cursor-pointer"
                  >
                    <span>Enquire About This Batch</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="tel:+919960820303"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+91 99608 20303</span>
                  </a>
                  <a
                    href="mailto:education@mindlyftai.com"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/20"
                  >
                    <Mail className="h-4 w-4" />
                    <span>education@mindlyftai.com</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteLayout>
  );
}
