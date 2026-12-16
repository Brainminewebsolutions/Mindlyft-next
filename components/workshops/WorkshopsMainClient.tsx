"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronDown,
  Clock,
  Cpu,
  Globe,
  MapPin,
  Search,
  Sparkles,
  User,
  Users,
  Wifi,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import WorkshopNetworkCanvas from "@/components/workshops/WorkshopNetworkCanvas";
import styles from "@/components/workshops/Workshops.module.css";
import {
  WORKSHOP_FAQS,
  WORKSHOP_MAIN_MARQUEE,
  WORKSHOPS_LIST,
  type WorkshopMode,
} from "@/content/workshopsData";

function AnimatedCounter({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        if (prefersReducedMotion) {
          setValue(target);
          observer.disconnect();
          return;
        }
        const start = performance.now();
        const duration = 1200;

        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{value}</span>;
}

const FACULTY_PHOTOS: Record<string, string> = {
  "Dr. Pallavi Bangare": "/images/Pallavi Bangare.jpeg",
};

export default function WorkshopsMainClient() {
  const [filter, setFilter] = useState<"All" | WorkshopMode>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 170,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 170,
    damping: 22,
  });

  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      }
      setShowStickyBar(
        window.scrollY > window.innerHeight * 0.8 &&
          window.scrollY <
            document.documentElement.scrollHeight - window.innerHeight * 1.55
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const onlineCount = useMemo(
    () => WORKSHOPS_LIST.filter((w) => w.mode === "Online").length,
    []
  );
  const offlineCount = useMemo(
    () => WORKSHOPS_LIST.filter((w) => w.mode === "Offline").length,
    []
  );

  const filteredWorkshops = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WORKSHOPS_LIST.filter((w) => {
      const modeMatch = filter === "All" || w.mode === filter;
      const queryMatch =
        !q ||
        `${w.title} ${w.instructor} ${w.category}`.toLowerCase().includes(q);
      return modeMatch && queryMatch;
    });
  }, [filter, searchQuery]);

  const facultyList = useMemo(() => {
    const map = new Map<
      string,
      { name: string; initials: string; count: number; photo?: string }
    >();
    for (const w of WORKSHOPS_LIST) {
      const existing = map.get(w.instructor);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(w.instructor, {
          name: w.instructor,
          initials: w.instructorInitials,
          count: 1,
          photo: FACULTY_PHOTOS[w.instructor],
        });
      }
    }
    return Array.from(map.values());
  }, []);

  const marqueeRow1 = [...WORKSHOP_MAIN_MARQUEE, ...WORKSHOP_MAIN_MARQUEE];
  const marqueeRow2 = [
    "Free",
    "Hands-On",
    "In Person",
    "No Obligation",
    "Small Groups",
    "Free",
    "Hands-On",
    "In Person",
    "No Obligation",
    "Small Groups",
  ];

  return (
    <SiteLayout>
      {(actions) => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          {/* Scroll Progress Bar */}
          <div
            aria-hidden="true"
            className="fixed left-0 top-0 z-[70] h-[4px] w-full origin-left bg-gradient-to-r from-[#534C9F] to-[#E7E4F6]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />

          {/* Hero Section (Homepage Cosmic Dark + Crisp White/Gradient Typography + Full-Color Showcase) */}
          <section
            id="hero"
            ref={heroRef}
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
            className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-br from-[#09081B] via-[#121033] to-[#1B174A] pt-24 text-white"
          >
            <WorkshopNetworkCanvas />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#534C9F]/25 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-sky-500/15 blur-[130px]"
            />

            <div className="relative z-10 mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24 lg:pt-14">
              <div>
                <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13.5px] font-semibold text-slate-200 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>Akurdi, Pune · Free · In Person &amp; Online</span>
                </div>

                <h1 className="text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-[58px] lg:text-[68px]">
                  Free AI Workshops
                  <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                    In Pune.
                  </span>
                </h1>

                <p className="mt-5 max-w-[34em] text-[17.5px] leading-[1.68] text-slate-300 sm:text-[18.5px]">
                  Every few weeks we open our Akurdi classroom for a hands-on AI
                  workshop. Two to three hours, taught in person by the faculty
                  who run our full programmes, with a laptop open in front of
                  you rather than slides playing at you.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#upcoming"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15.5px] font-bold text-[#121033] shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E4F6]"
                  >
                    <Calendar className="h-4 w-4 text-[#534C9F]" />
                    See Upcoming Dates
                  </a>
                  <a
                    href="#archive"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    Browse Past Workshops
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {[
                    { icon: Cpu, label: "10+ Workshops Run" },
                    { icon: Users, label: "Small Hands-On Cohorts" },
                    { icon: Award, label: "Free Certificate" },
                  ].map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <span
                        key={pillar.label}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[13px] font-medium text-slate-200 backdrop-blur-sm"
                      >
                        <Icon className="h-3.5 w-3.5 text-sky-300" />
                        {pillar.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Clean Full-Color Glassmorphic 3D Tilt Showcase */}
              <div
                style={{ perspective: 1100 }}
                className="relative mx-auto w-full max-w-[500px]"
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative rounded-[26px] border border-white/15 bg-[#121033]/85 p-3 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px]">
                    <Image
                      src="/images/lab-3.jpg"
                      alt="A free hands-on AI workshop at the MindLyft AI Akurdi campus, Pune"
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09081B]/90 via-[#09081B]/20 to-transparent" />

                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09081B]/70 px-3.5 py-1 text-[11.5px] font-bold tracking-wider text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      AKURDI CAMPUS · LIVE LABS
                    </span>

                    <div className="absolute inset-x-4 bottom-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
                        HANDS-ON AI WORKSHOPS
                      </p>
                      <p className="mt-1 text-[17px] font-bold leading-snug text-white">
                        Learners building real AI &amp; Prompt workflows in
                        person
                      </p>
                    </div>
                  </div>

                  {/* Floating Dark Glass Radar Card */}
                  <div className="mt-3 flex items-center justify-between gap-4 rounded-[16px] border border-white/10 bg-[#09081B]/80 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-9 w-9 shrink-0">
                        <i className={styles.radarRing} />
                        <i className={styles.radarRingDelay} />
                        <b className="absolute inset-3 rounded-full bg-sky-400" />
                      </div>
                      <div>
                        <small className="block font-mono text-[10.5px] font-bold tracking-[0.1em] text-sky-300">
                          NEXT WORKSHOP
                        </small>
                        <strong className="text-[14.5px] font-bold text-white">
                          Date announcing soon
                        </strong>
                      </div>
                    </div>

                    <a
                      href="#upcoming"
                      className="rounded-full bg-white/10 px-4 py-1.5 text-[12.5px] font-bold text-white transition hover:bg-white hover:text-[#121033]"
                    >
                      Notify Me →
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Dual-Track Kinetic Marquee */}
          <section
            aria-hidden="true"
            className={`overflow-hidden bg-[#F8F7FB] py-10 ${styles.marqueeWrap}`}
          >
            <div className={styles.kineticMarquee}>
              {marqueeRow1.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className={`mx-5 text-[38px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[64px] lg:text-[78px] ${
                    idx % 3 === 2 ? "text-[#534C9F]" : styles.outlineWord
                  }`}
                >
                  {item}
                  <span className="ml-10 align-middle text-[0.4em] text-[#E7E4F6]">
                    ✦
                  </span>
                </span>
              ))}
            </div>
            <div className={`mt-2 ${styles.kineticMarqueeReverse}`}>
              {marqueeRow2.map((item, idx) => (
                <span
                  key={`${item}-r-${idx}`}
                  className={`mx-5 text-[34px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[54px] lg:text-[68px] ${
                    idx % 3 === 1 ? "text-[#534C9F]" : styles.outlineWord
                  }`}
                >
                  {item}
                  <span className="ml-10 align-middle text-[0.4em] text-[#E7E4F6]">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          </section>

          {/* 4-Card Stats Strip (Cleanly below Marquee, zero overlap) */}
          <div className="mx-auto max-w-[1180px] px-6 pt-4 pb-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              {[
                {
                  value: <AnimatedCounter target={WORKSHOPS_LIST.length} />,
                  label: "Past workshops",
                },
                {
                  value: <AnimatedCounter target={offlineCount} />,
                  label: "Offline sessions",
                },
                {
                  value: <AnimatedCounter target={onlineCount} />,
                  label: "Online sessions",
                },
                { value: "Free", label: "No fee, no obligation" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-[#E7E4F6] bg-white p-6 text-center shadow-[0_20px_50px_rgba(49,45,99,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1"
                >
                  <b className="block text-[44px] font-extrabold leading-none text-[#534C9F] sm:text-[50px]">
                    {stat.value}
                  </b>
                  <span className="mt-2 block text-[15px] text-[#403A82]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Upcoming Workshops */}
          <section id="upcoming" className="py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  Upcoming
                </p>
                <h2 className="mb-8 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  Upcoming Workshops
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[30px] bg-[#312D63] p-9 text-[#F8F7FB]"
                >
                  <svg
                    viewBox="0 0 400 400"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-[320px] w-[320px]"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="180"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeOpacity="0.3"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="120"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeOpacity="0.3"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="60"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeOpacity="0.3"
                    />
                    <circle
                      className={styles.radarExpand}
                      cx="200"
                      cy="200"
                      r="180"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeWidth="3"
                    />
                    <circle
                      className={styles.radarExpandDelay}
                      cx="200"
                      cy="200"
                      r="180"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeWidth="3"
                    />
                    <g className={styles.radarSweep}>
                      <path
                        d="M200 200L380 200A180 180 0 0 0 340 86Z"
                        fill="#E7E4F6"
                        opacity="0.22"
                      />
                    </g>
                    <circle cx="200" cy="200" r="7" fill="#E7E4F6" />
                  </svg>

                  <h3 className="relative mb-2.5 text-[28px] font-extrabold leading-tight sm:text-[38px]">
                    No Dates Announced Yet
                  </h3>
                  <p className="relative max-w-[32em] text-[#E7E4F6]">
                    Ask us to notify you and you will hear as soon as the next
                    one opens.
                  </p>
                  <p className="relative mt-4">
                    <a
                      href="#archive"
                      className="inline-flex items-center gap-1.5 font-extrabold text-[#E7E4F6] underline-offset-4 hover:underline"
                    >
                      Explore past workshops &amp; topics{" "}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-col justify-center rounded-[30px] border border-[#E7E4F6] bg-white p-9 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <h3 className="mb-3 text-[26px] font-extrabold leading-tight sm:text-[34px]">
                    Notify Me When The Next One Opens
                  </h3>
                  <p className="mb-7 text-[#403A82]">
                    Send us a message and we will tell you when the next
                    workshop date is announced.
                  </p>
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href="https://wa.me/919975670303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20free%20AI%20workshop%20opens."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-[#534C9F] px-7 py-3.5 text-[15px] font-bold text-[#F8F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E4F6] hover:text-[#312D63]"
                    >
                      Notify Me On WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        actions.openCounselling("Notify me about next AI workshop")
                      }
                      className="inline-flex items-center rounded-full bg-[#312D63] px-7 py-3.5 text-[15px] font-bold text-[#F8F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#534C9F]"
                    >
                      Notify Me By Enquiry
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Inside A Session */}
          <section className="bg-[#E7E4F6] py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  Inside a session
                </p>
                <h2 className="mb-4 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  What A Session Actually
                  <br />
                  Looks Like
                </h2>
                <p className="mb-10 max-w-[40em] text-[#403A82]">
                  Two to three hours, capped at a small group so you can
                  actually ask questions. There is no sales presentation at the
                  end.
                </p>
              </motion.div>

              <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 top-[30px] hidden h-[3px] bg-[#534C9F] md:block"
                />
                {[
                  {
                    n: 1,
                    title: "Start With The Problem",
                    desc: "What this technology is genuinely good at, and where it falls over.",
                  },
                  {
                    n: 2,
                    title: "Build Something Small",
                    desc: "Open a laptop and make something that works.",
                  },
                  {
                    n: 3,
                    title: "Leave With The File",
                    desc: "Take the steps to repeat it, and an honest answer on whether this is worth your time.",
                  },
                ].map((step, idx) => (
                  <motion.div
                    key={step.n}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className="group relative"
                  >
                    <div className="mb-4 grid h-[62px] w-[62px] place-items-center rounded-full bg-[#534C9F] text-[24px] font-extrabold text-[#F8F7FB] shadow-[0_0_0_8px_#E7E4F6] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                      {step.n}
                    </div>
                    <h3 className="mb-2 text-[24px] font-extrabold">
                      {step.title}
                    </h3>
                    <p className="text-[#403A82]">{step.desc}</p>
                  </motion.div>
                ))}
              </div>

              <p className="mt-10 max-w-[42em] text-[#403A82]">
                If you want to talk about a full programme, our counsellors are
                in the building and you can ask. If you do not, nobody will
                chase you.
              </p>
            </div>
          </section>

          {/* Who These Workshops Are For */}
          <section className="py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  Who it&apos;s for
                </p>
                <h2 className="mb-10 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  Who These Workshops
                  <br />
                  Are For
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {[
                  {
                    title: "Engineers And Developers",
                    desc: "You can already build. Find out where AI genuinely speeds you up and where it quietly introduces bugs you will find in production three weeks later.",
                    icon: (
                      <svg
                        className="mb-4 h-12 w-12 text-[#534C9F] transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#E7E4F6]"
                        viewBox="0 0 48 48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 14L6 24l10 10M32 14l10 10-10 10M28 8l-8 32" />
                      </svg>
                    ),
                  },
                  {
                    title: "Analysts And Marketers",
                    desc: "You work with data but stop at the spreadsheet. Turn a hunch into a number, and a number into something a decision-maker will act on.",
                    icon: (
                      <svg
                        className="mb-4 h-12 w-12 text-[#534C9F] transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#E7E4F6]"
                        viewBox="0 0 48 48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 40h36M12 34V22M22 34V12M32 34V26M42 34V16" />
                      </svg>
                    ),
                  },
                  {
                    title: "HR And Operations Teams",
                    desc: "You are being asked what AI means for your team. Come and see the tools working, so the answer comes from having used them.",
                    icon: (
                      <svg
                        className="mb-4 h-12 w-12 text-[#534C9F] transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#E7E4F6]"
                        viewBox="0 0 48 48"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="17" cy="16" r="7" />
                        <circle cx="33" cy="18" r="5" />
                        <path d="M4 40c1-9 7-13 13-13s12 4 13 13M30 28c7 0 12 3 14 12" />
                      </svg>
                    ),
                  },
                ].map((tile, idx) => (
                  <motion.div
                    key={tile.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group rounded-[28px] border border-[#E7E4F6] bg-white p-8 transition-all duration-300 hover:-translate-y-2.5 hover:bg-[#534C9F] hover:text-[#F8F7FB] hover:shadow-[0_24px_50px_rgba(83,76,159,0.35)]"
                  >
                    {tile.icon}
                    <h3 className="mb-2.5 text-[24px] font-extrabold">
                      {tile.title}
                    </h3>
                    <p className="text-[#403A82] transition-colors duration-300 group-hover:text-[#E7E4F6]">
                      {tile.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Past Workshops Archive (Screenshot-faithful Image Cards + Search + Filter) */}
          <section
            id="archive"
            className="bg-[#312D63] py-20 text-[#F8F7FB] sm:py-24"
          >
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#E7E4F6]">
                  Archive
                </p>
                <h2 className="mb-4 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  Past Workshops
                </h2>
                <p className="mb-8 max-w-[42em] text-[#E7E4F6]">
                  A record of sessions we have already run. Topics repeat every
                  few months. If one is what you were looking for, message us
                  and we will tell you when it comes round again.
                </p>
              </motion.div>

              {/* Filter Chips + Live Search */}
              <div className="mb-3 flex flex-wrap items-center gap-3.5">
                <div className="flex flex-wrap gap-2.5">
                  {(
                    [
                      { label: "All", count: WORKSHOPS_LIST.length },
                      { label: "Online", count: onlineCount },
                      { label: "Offline", count: offlineCount },
                    ] as const
                  ).map((chip) => {
                    const active = filter === chip.label;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(chip.label)}
                        className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2 text-[15px] font-bold transition-all duration-200 ${
                          active
                            ? "scale-105 border-[#E7E4F6] bg-[#E7E4F6] text-[#312D63]"
                            : "border-[#E7E4F6]/60 bg-transparent text-white hover:-translate-y-0.5 hover:border-[#E7E4F6]"
                        }`}
                      >
                        <span>{chip.label}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[12px] ${
                            active
                              ? "bg-[#312D63]/15 text-[#312D63]"
                              : "bg-white/15 text-white"
                          }`}
                        >
                          {chip.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative min-w-[220px] flex-1 sm:ml-auto sm:max-w-[340px]">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E7E4F6]/70" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topic or instructor"
                    aria-label="Search workshops"
                    className="w-full rounded-full border-2 border-[#E7E4F6]/45 bg-[#E7E4F6]/10 py-2.5 pl-11 pr-5 text-[15px] text-white placeholder:text-[#E7E4F6]/65 focus:border-[#E7E4F6] focus:bg-[#E7E4F6]/20 focus:outline-none"
                  />
                </div>
              </div>

              <p className="mb-6 font-mono text-[13px] text-[#E7E4F6]/85">
                Showing {filteredWorkshops.length} of {WORKSHOPS_LIST.length}{" "}
                workshops
              </p>

              {/* Workshop Cards Grid (Screenshot Image Layout Preserved) */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredWorkshops.length === 0 ? (
                  <p className="col-span-full py-10 text-center text-[#E7E4F6]">
                    No workshops match that search. Message us and we will tell
                    you when it comes round.
                  </p>
                ) : (
                  filteredWorkshops.map((w, idx) => {
                    const cardContent = (
                      <>
                        {/* Cover Image + Mode / Free Badges */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#403A82]">
                          <Image
                            src={w.image}
                            alt={w.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#312D63]/55 via-transparent to-transparent" />

                          <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#534C9F] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                            {w.mode === "Online" ? (
                              <Wifi className="h-3 w-3" />
                            ) : (
                              <MapPin className="h-3 w-3" />
                            )}
                            {w.mode}
                          </span>

                          <span className="absolute right-3.5 top-3.5 rounded-full bg-[#16A34A] px-3 py-1 text-[12px] font-bold text-white shadow">
                            {w.fee}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="relative flex flex-1 flex-col p-6">
                          <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E7E4F6] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#534C9F]">
                            <Sparkles className="h-3 w-3" />
                            {w.category}
                          </span>

                          <h3 className="mb-2 text-[21px] font-extrabold leading-snug text-[#312D63] transition-colors group-hover:text-[#534C9F]">
                            {w.title}
                          </h3>

                          <p className="flex-1 text-[14.5px] leading-relaxed text-[#403A82]">
                            {w.description}
                          </p>

                          <div className="mt-5 border-t border-[#E7E4F6] pt-4 text-[13.5px] text-[#403A82]">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-[#534C9F]" />
                                {w.date}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-[#534C9F]" />
                                {w.duration}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Globe className="h-3.5 w-3.5 text-[#534C9F]" />
                                {w.language}
                              </span>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2 font-semibold text-[#312D63]">
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#534C9F] text-[12px] font-extrabold text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                                  {w.instructorInitials}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <User className="h-3.5 w-3.5 text-[#534C9F]" />
                                  {w.instructor}
                                </span>
                              </span>

                              <span className="inline-flex items-center gap-1 font-extrabold text-[#534C9F] transition-transform duration-200 group-hover:translate-x-1.5">
                                {w.hasDetailPage ? "View Details" : "Request Next"}
                                <ArrowRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>

                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[5px] w-full origin-left scale-x-0 bg-[#534C9F] transition-transform duration-500 group-hover:scale-x-100"
                          />
                        </div>
                      </>
                    );

                    const cardClasses =
                      "group relative flex w-full flex-col overflow-hidden rounded-[26px] bg-white text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(0,0,0,0.35)]";

                    return w.hasDetailPage ? (
                      <motion.div
                        key={w.slug}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                        className="flex"
                      >
                        <Link
                          href={`/ai-workshops/${w.slug}`}
                          className={cardClasses}
                        >
                          {cardContent}
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={w.slug}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                        className="flex"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            actions.openCounselling(`Workshop: ${w.title}`)
                          }
                          className={`${cardClasses} cursor-pointer`}
                        >
                          {cardContent}
                        </button>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </section>

          {/* Meet The Faculty */}
          <section className="py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  Faculty
                </p>
                <h2 className="mb-4 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  Meet The Faculty
                </h2>
                <p className="mb-9 max-w-[40em] text-[#403A82]">
                  The same people who teach our full programmes run these
                  sessions.
                </p>
              </motion.div>

              <div className="flex flex-wrap gap-3.5">
                {facultyList.map((f) => (
                  <div
                    key={f.name}
                    className="group flex items-center gap-3 rounded-full border border-[#E7E4F6] bg-white py-2 pl-2 pr-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#534C9F] hover:text-[#F8F7FB] hover:shadow-lg"
                  >
                    {f.photo ? (
                      <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#E7E4F6]">
                        <Image
                          src={f.photo}
                          alt={f.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-[#534C9F] text-[14px] font-extrabold text-white transition-colors group-hover:bg-[#E7E4F6] group-hover:text-[#312D63]">
                        {f.initials}
                      </span>
                    )}
                    <div>
                      <strong className="block text-[15.5px] font-extrabold leading-tight">
                        {f.name}
                      </strong>
                      <small className="block text-[13px] opacity-75">
                        {f.count} {f.count > 1 ? "workshops" : "workshop"}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Common Questions */}
          <section className="bg-[#E7E4F6] py-20 sm:py-24">
            <div className="mx-auto max-w-[860px] px-6">
              <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                FAQ
              </p>
              <h2 className="mb-8 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                Common Questions
              </h2>

              <div className="space-y-4">
                {WORKSHOP_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-[20px] border border-[#E7E4F6] bg-white px-6 py-5 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left text-[19px] font-extrabold text-[#312D63]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#534C9F] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 max-w-[44em] text-[15.5px] leading-relaxed text-[#403A82]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Bottom Enquiry / CTA (Homepage Hero Cosmic Dark Aesthetic) */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#09081B] via-[#121033] to-[#1B174A] py-20 text-center text-white sm:py-24">
            <div className={styles.gridBg} aria-hidden="true" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[#534C9F]/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]"
            />

            <div className="relative z-10 mx-auto max-w-[1180px] px-6">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                Ready For The Next Step?
              </span>
              <h2 className="mb-4 text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[52px]">
                From A Workshop To
                <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                  A Full Programme.
                </span>
              </h2>
              <p className="mx-auto mb-9 max-w-[38em] text-[17px] leading-relaxed text-slate-300">
                If a session convinces you this is worth pursuing properly, our
                programmes cover the same ground in depth: generative AI and
                LLMs, machine learning, data analytics, and cybersecurity with
                C3iHub at IIT Kanpur.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15.5px] font-bold text-[#121033] shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E4F6]"
                >
                  Browse Our Programmes
                  <ArrowRight className="h-4 w-4 text-[#534C9F]" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    actions.openCounselling("AI Workshops & Programmes Enquiry")
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </section>

          {/* Floating Sticky Bottom Pill Bar */}
          <div
            className={`fixed bottom-4 left-1/2 z-[65] flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-full border border-[#E7E4F6]/35 bg-[#312D63] py-2.5 pl-6 pr-3 text-[#F8F7FB] shadow-[0_18px_50px_rgba(49,45,99,0.5)] transition-transform duration-500 ${
              showStickyBar ? "translate-y-0" : "translate-y-[160%]"
            }`}
          >
            <span className="hidden text-[14.5px] font-semibold sm:inline">
              Free AI workshops · Next date soon
            </span>
            <a
              href="https://wa.me/919975670303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20free%20AI%20workshop%20opens."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#534C9F] px-5 py-2 text-[14px] font-bold text-white transition hover:bg-[#E7E4F6] hover:text-[#312D63]"
            >
              Notify Me
            </a>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
