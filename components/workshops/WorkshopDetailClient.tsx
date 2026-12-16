"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Sparkles,
  Tag,
  User,
  Wifi,
} from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import WorkshopNetworkCanvas from "@/components/workshops/WorkshopNetworkCanvas";
import styles from "@/components/workshops/Workshops.module.css";
import {
  WORKSHOPS_LIST,
  type WorkshopDetailData,
} from "@/content/workshopsData";

interface WorkshopDetailClientProps {
  workshop: WorkshopDetailData;
}

function AnimatedStatNumber({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || doneRef.current) return;
        doneRef.current = true;
        if (prefersReducedMotion || target === 0) {
          setVal(target);
          observer.disconnect();
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1100, 1);
          setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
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

  return <span ref={ref}>{val}</span>;
}

export default function WorkshopDetailClient({
  workshop,
}: WorkshopDetailClientProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [labTouched, setLabTouched] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const labRef = useRef<HTMLDivElement | null>(null);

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
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Hero mini prompt typing loop
  useEffect(() => {
    const miniLines = workshop.terminalLines.slice(0, 3);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const runLoop = async () => {
      if (prefersReducedMotion) {
        await sleep(0);
        if (cancelled) return;
        setTypedLines(miniLines.map((l) => l.text));
        setActiveLineIdx(-1);
        return;
      }

      await sleep(1100);
      while (!cancelled) {
        setTypedLines([]);
        for (let i = 0; i < miniLines.length; i++) {
          if (cancelled) return;
          const full = miniLines[i].text;
          setActiveLineIdx(i);
          for (let c = 1; c <= full.length; c++) {
            if (cancelled) return;
            const slice = full.slice(0, c);
            setTypedLines((prev) => {
              const next = [...prev];
              next[i] = slice;
              return next;
            });
            await sleep(36);
          }
          await sleep(260);
        }
        if (cancelled) return;
        setActiveLineIdx(-1);
        await sleep(3200);
      }
    };

    runLoop();
    return () => {
      cancelled = true;
    };
  }, [workshop.terminalLines]);

  // Prompt Lab auto-demo on scroll into view
  useEffect(() => {
    const el = labRef.current;
    if (!el || labTouched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        let i = 0;
        intervalId = setInterval(() => {
          if (i >= workshop.labLayers.length) {
            if (intervalId) clearInterval(intervalId);
            return;
          }
          const keyToAdd = workshop.labLayers[i++].key;
          setSelectedLayers((prev) =>
            prev.includes(keyToAdd) ? prev : [...prev, keyToAdd]
          );
        }, 1050);
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, [labTouched, workshop.labLayers]);

  const toggleLayer = (key: string) => {
    setLabTouched(true);
    setSelectedLayers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const layerCount = selectedLayers.length;
  const promptPct = 15 + layerCount * 17;
  const outputTier =
    layerCount < 1 ? 0 : layerCount < 3 ? 1 : layerCount < 5 ? 2 : 3;
  const ringOffset = 314.16 - (314.16 * promptPct) / 100;

  const dateParts = workshop.date.split(" ");
  const ticketDay = dateParts[0] ?? "28";
  const ticketMonthYear = dateParts.slice(1).join(" ").toUpperCase() || "MAR 2026";

  const marqueeRow1 = [...workshop.marqueeItems, ...workshop.marqueeItems];
  const marqueeRow2 = [
    ...workshop.marqueeSubItems,
    ...workshop.marqueeSubItems,
  ];

  const relatedWorkshops = workshop.relatedSlugs
    .map((slug) => WORKSHOPS_LIST.find((w) => w.slug === slug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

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

            <div className="relative z-10 mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24 lg:pt-12">
              <div>
                <Link
                  href="/ai-workshops"
                  className="mb-5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-slate-300 transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back To Workshops
                </Link>

                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[13.5px] font-semibold text-slate-200 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    Completed · {workshop.date}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[13.5px] font-semibold text-slate-200">
                    {workshop.fee}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[13.5px] font-semibold text-slate-200">
                    {workshop.mode}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[13.5px] font-semibold text-slate-200">
                    {workshop.durationHours} hrs
                  </span>
                </div>

                <h1 className="text-[44px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-[62px] lg:text-[74px]">
                  {workshop.heroTitleStart}
                  <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                    {workshop.heroTitleHighlight}
                  </span>
                </h1>

                <p className="mt-5 max-w-[34em] text-[17.5px] leading-[1.68] text-slate-300 sm:text-[18.5px]">
                  {workshop.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={workshop.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15.5px] font-bold text-[#121033] shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E4F6]"
                  >
                    <Calendar className="h-4 w-4 text-[#534C9F]" />
                    Ask About The Next Date
                  </a>
                  <a
                    href="#lab"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    Try The Prompt Lab
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <span
                    className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full text-[17px] font-extrabold text-[#121033] ${styles.avatarRing}`}
                  >
                    {workshop.instructorInitials}
                  </span>
                  <div>
                    <strong className="block text-[18px] font-extrabold text-white">
                      {workshop.instructor}
                    </strong>
                    <span className="text-[14px] text-slate-300">
                      Instructor · MindLyft AI
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Full-Color Glassmorphic 3D Tilt Card + Floating Prompt Terminal */}
              <div
                style={{ perspective: 1100 }}
                className="relative mx-auto w-full max-w-[500px]"
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative rounded-[26px] border border-white/15 bg-[#121033]/85 p-3 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px]">
                    <Image
                      src={workshop.image}
                      alt={`${workshop.title} workshop`}
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09081B]/90 via-[#09081B]/20 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09081B]/70 px-3.5 py-1 text-[11.5px] font-bold tracking-wider text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      {workshop.category} · {workshop.mode.toUpperCase()}
                    </span>
                  </div>

                  {/* Embedded Live Typing Prompt Terminal */}
                  <div
                    aria-label="Illustrative prompt example"
                    className="mt-3 overflow-hidden rounded-[16px] border border-white/10 bg-[#09081B]/90"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#121033] px-4 py-2">
                      <div className="flex gap-1.5">
                        <i className="h-2.5 w-2.5 rounded-full bg-white/30" />
                        <i className="h-2.5 w-2.5 rounded-full bg-white/30" />
                        <i className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-sky-300">
                        {workshop.terminalTitle}
                      </span>
                    </div>
                    <div className="min-h-[108px] space-y-1.5 p-4 font-mono text-[12.5px] leading-[1.7] text-slate-200">
                      {workshop.terminalLines.slice(0, 3).map((line, idx) => {
                        const text = typedLines[idx];
                        if (text === undefined && idx > activeLineIdx) {
                          return null;
                        }
                        return (
                          <div
                            key={line.label}
                            className={
                              activeLineIdx === idx ? styles.caret : ""
                            }
                          >
                            <b className="mr-2 rounded-[5px] bg-[#534C9F] px-2 py-0.5 font-sans text-[11px] font-bold text-white">
                              {line.label}
                            </b>
                            <span>{text ?? ""}</span>
                          </div>
                        );
                      })}
                    </div>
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

          {/* 4-Card Stats Strip */}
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
                  val: <AnimatedStatNumber target={workshop.durationHours} />,
                  label: "Hours, hands-on",
                },
                {
                  val: (
                    <>
                      ₹<AnimatedStatNumber target={0} />
                    </>
                  ),
                  label: "Fee. Free session",
                },
                {
                  val: <AnimatedStatNumber target={1} />,
                  label: "Expert instructor",
                },
                { val: "Pune", label: "Akurdi campus" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[24px] border border-[#E7E4F6] bg-white p-6 text-center shadow-[0_20px_50px_rgba(49,45,99,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1"
                >
                  <b className="block text-[44px] font-extrabold leading-none text-[#534C9F] sm:text-[50px]">
                    {stat.val}
                  </b>
                  <span className="mt-2 block text-[15px] text-[#403A82]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Boarding Pass Ticket + Bento Session Info */}
          <section id="info" className="py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                  Session info
                </p>
                <h2 className="mb-8 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                  Your Boarding Pass
                  <br />
                  To Better Prompts
                </h2>
              </motion.div>

              {/* Boarding Pass Ticket */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative grid grid-cols-1 overflow-visible rounded-[30px] bg-[#312D63] text-[#F8F7FB] shadow-[0_30px_70px_rgba(49,45,99,0.25)] transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-[1fr_280px]"
              >
                <i
                  aria-hidden="true"
                  className="absolute -top-[15px] right-[265px] hidden h-[30px] w-[30px] rounded-full bg-[#F8F7FB] lg:block"
                />
                <i
                  aria-hidden="true"
                  className="absolute -bottom-[15px] right-[265px] hidden h-[30px] w-[30px] rounded-full bg-[#F8F7FB] lg:block"
                />

                <div className="p-8 sm:p-10">
                  <span className="inline-block rounded-full bg-[#E7E4F6] px-3.5 py-1 text-[12px] font-extrabold tracking-[0.06em] text-[#312D63]">
                    SESSION COMPLETED
                  </span>
                  <h3 className="mt-3 mb-3 text-[32px] font-extrabold leading-tight sm:text-[46px]">
                    {workshop.title}
                  </h3>
                  <p className="mb-6 max-w-[30em] text-[#E7E4F6]">
                    Precise, creative, high-quality outputs for real-world
                    applications.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      workshop.fee,
                      workshop.mode,
                      workshop.language,
                      `Category: ${workshop.category}`,
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E7E4F6]/45 px-3.5 py-1 text-[13.5px] text-[#E7E4F6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t-[3px] border-dashed border-[#E7E4F6]/40 p-8 text-center lg:border-l-[3px] lg:border-t-0">
                  <div>
                    <div className="text-[56px] font-extrabold leading-[0.9]">
                      {ticketDay}
                      <small className="mt-1 block text-[19px] tracking-[0.2em] text-[#E7E4F6]">
                        {ticketMonthYear}
                      </small>
                    </div>
                  </div>
                  <div className="font-mono text-[15px]">
                    {workshop.time} · {workshop.durationHours} HRS
                  </div>
                  <div
                    aria-hidden="true"
                    className={`relative h-[52px] overflow-hidden rounded-[4px] ${styles.barcodeScan}`}
                    style={{
                      background:
                        "repeating-linear-gradient(90deg,#E7E4F6 0 2px,transparent 2px 5px,#E7E4F6 5px 6px,transparent 6px 10px,#E7E4F6 10px 13px,transparent 13px 16px)",
                    }}
                  />
                  <div className="font-mono text-[12px] opacity-75">
                    By {workshop.instructor}
                  </div>
                </div>
              </motion.div>

              {/* Bento Grid with Icons & Animated Akurdi Campus Map */}
              <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { icon: Calendar, label: "Date", value: workshop.date },
                  { icon: Clock, label: "Time", value: workshop.time },
                  { icon: MapPin, label: "Mode", value: workshop.mode },
                  { icon: Globe, label: "Language", value: workshop.language },
                ].map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div
                      key={tile.label}
                      className="group rounded-[26px] border border-[#E7E4F6] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#534C9F] hover:text-[#F8F7FB] hover:shadow-[0_24px_50px_rgba(83,76,159,0.35)]"
                    >
                      <Icon className="mb-4 h-9 w-9 text-[#534C9F] transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#E7E4F6]" />
                      <small className="block font-mono text-[12px] font-bold uppercase tracking-[0.1em] opacity-65">
                        {tile.label}
                      </small>
                      <b className="mt-1 block text-[22px] font-extrabold leading-tight sm:text-[24px]">
                        {tile.value}
                      </b>
                    </div>
                  );
                })}

                {/* 2x2 Venue Map Card */}
                <div className="relative col-span-2 row-span-2 flex min-h-[290px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#312D63] p-7 text-[#F8F7FB]">
                  <svg
                    viewBox="0 0 400 300"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                  >
                    <g stroke="#E7E4F6" strokeOpacity="0.12" strokeWidth="1">
                      <path d="M0 60H400M0 130H400M0 200H400M0 260H400M70 0V300M160 0V300M260 0V300M340 0V300" />
                    </g>
                    <path
                      className={styles.mapRoute}
                      d="M0 230C100 220 130 150 220 140S330 90 400 60"
                      fill="none"
                      stroke="#E7E4F6"
                      strokeWidth="3"
                      strokeOpacity="0.7"
                    />
                    <circle
                      className={styles.mapPinPulse}
                      cx="220"
                      cy="140"
                      r="12"
                      fill="#E7E4F6"
                    />
                    <circle
                      cx="220"
                      cy="140"
                      r="9"
                      fill="#534C9F"
                      stroke="#E7E4F6"
                      strokeWidth="3"
                    />
                  </svg>

                  <div className="relative z-10">
                    <small className="block font-mono text-[12px] font-bold uppercase tracking-[0.1em] opacity-70">
                      Venue
                    </small>
                    <b className="mt-1 block text-[24px] font-extrabold leading-tight">
                      {workshop.venueName}
                    </b>
                    <p className="mt-2 mb-4 text-[15px] text-[#E7E4F6]">
                      {workshop.venueAddress}
                    </p>
                    <a
                      href={workshop.venueMapsUrl}
                      target={workshop.mode === "Offline" ? "_blank" : undefined}
                      rel={
                        workshop.mode === "Offline"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#534C9F] px-5 py-2.5 text-[14.5px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#E7E4F6] hover:text-[#312D63]"
                    >
                      {workshop.mode === "Offline"
                        ? "Open In Maps"
                        : "View Workshops"}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {[
                  {
                    icon: User,
                    label: "Instructor",
                    value: workshop.instructor,
                  },
                  { icon: Tag, label: "Category", value: workshop.category },
                ].map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div
                      key={tile.label}
                      className="group rounded-[26px] border border-[#E7E4F6] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#534C9F] hover:text-[#F8F7FB] hover:shadow-[0_24px_50px_rgba(83,76,159,0.35)]"
                    >
                      <Icon className="mb-4 h-9 w-9 text-[#534C9F] transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#E7E4F6]" />
                      <small className="block font-mono text-[12px] font-bold uppercase tracking-[0.1em] opacity-65">
                        {tile.label}
                      </small>
                      <b className="mt-1 block text-[22px] font-extrabold leading-tight sm:text-[24px]">
                        {tile.value}
                      </b>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Prompt Lab */}
          <section
            id="lab"
            className="bg-[#312D63] py-20 text-[#F8F7FB] sm:py-24"
          >
            <div ref={labRef} className="mx-auto max-w-[1180px] px-6">
              <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#E7E4F6]">
                {workshop.labEyebrow}
              </p>
              <h2 className="mb-4 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                {workshop.labTitleLine1}
                <br />
                {workshop.labTitleLine2}
              </h2>
              <p className="mb-9 max-w-[40em] text-[#E7E4F6]">
                {workshop.labSubtitle}
              </p>

              <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2">
                <div>
                  <div className="mb-6 flex flex-wrap gap-2.5">
                    {workshop.labLayers.map((layer) => {
                      const active = selectedLayers.includes(layer.key);
                      return (
                        <button
                          key={layer.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleLayer(layer.key)}
                          className={`rounded-full border-2 px-5 py-2.5 text-[15px] font-bold transition-all duration-200 ${
                            active
                              ? "scale-105 border-[#E7E4F6] bg-[#E7E4F6] text-[#312D63]"
                              : "border-[#E7E4F6]/65 bg-transparent text-white hover:-translate-y-0.5 hover:border-[#E7E4F6]"
                          }`}
                        >
                          {layer.chip}
                        </button>
                      );
                    })}
                  </div>

                  <div className="min-h-[260px] space-y-2 rounded-[22px] border border-[#E7E4F6]/25 bg-[#312D63]/90 p-6 font-mono text-[14px] leading-[1.85] text-[#E7E4F6] shadow-inner">
                    <div>
                      <b className="mr-2 rounded-[6px] bg-[#534C9F] px-2 py-0.5 font-sans text-[12px] font-bold text-white">
                        {workshop.labBaseLabel}
                      </b>
                      {workshop.labBaseText}
                    </div>
                    {workshop.labLayers
                      .filter((l) => selectedLayers.includes(l.key))
                      .map((layer) => (
                        <motion.div
                          key={layer.key}
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <b className="mr-2 rounded-[6px] bg-[#534C9F] px-2 py-0.5 font-sans text-[12px] font-bold text-white">
                            {layer.label}
                          </b>
                          {layer.text}
                        </motion.div>
                      ))}
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#E7E4F6] p-7 text-[#312D63]">
                  <div className="mb-5 flex items-center gap-5">
                    <svg
                      viewBox="0 0 120 120"
                      className="h-28 w-28 shrink-0 -rotate-90"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="rgba(83,76,159,0.2)"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke="#534C9F"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray="314.16"
                        strokeDashoffset={ringOffset}
                        style={{
                          transition:
                            "stroke-dashoffset 0.9s cubic-bezier(0.2,0.9,0.2,1)",
                        }}
                      />
                    </svg>
                    <div>
                      <strong className="block text-[44px] font-extrabold leading-none">
                        {promptPct}%
                      </strong>
                      <span className="font-bold text-[#403A82]">
                        {workshop.labLabels[outputTier]}
                      </span>
                    </div>
                  </div>

                  <div className="min-h-[155px] whitespace-pre-line rounded-[16px] bg-white p-5 text-[15.5px] leading-relaxed text-[#312D63] shadow-sm">
                    {workshop.labOutputs[outputTier]}
                  </div>
                  <p className="mt-3 text-[13px] opacity-75">
                    Illustrative preview. Real results depend on the tools and
                    data used in the session.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Your Instructor */}
          <section className="py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <p className="mb-4 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                Your instructor
              </p>
              <div className="grid grid-cols-1 items-center gap-8 rounded-[34px] bg-[#E7E4F6] p-8 sm:p-11 md:grid-cols-[auto_1fr]">
                <span
                  className={`grid h-[140px] w-[140px] shrink-0 place-items-center rounded-full text-[46px] font-extrabold text-[#312D63] sm:h-[170px] sm:w-[170px] sm:text-[54px] ${styles.avatarRing}`}
                >
                  {workshop.instructorInitials}
                </span>
                <div>
                  <h3 className="mb-3 text-[28px] font-extrabold leading-tight sm:text-[42px]">
                    {workshop.instructor}
                  </h3>
                  <p className="mb-6 max-w-[34em] text-[#403A82]">
                    {workshop.instructorBio}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      actions.openCounselling(
                        "Smart AI Systems using LLM + RAG Workshop"
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#312D63] px-7 py-3.5 text-[15px] font-bold text-[#F8F7FB] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#534C9F]"
                  >
                    Ask About Next Session
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* More Free Workshops (With Cover Images) */}
          <section className="bg-[#E7E4F6] py-20 sm:py-24">
            <div className="mx-auto max-w-[1180px] px-6">
              <p className="mb-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-[#534C9F]">
                Keep exploring
              </p>
              <h2 className="mb-9 text-[34px] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-[52px]">
                More Free Workshops
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {relatedWorkshops.map((w) => (
                  <Link
                    key={w.slug}
                    href={`/ai-workshops/${w.slug}`}
                    className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#E7E4F6] bg-white text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(49,45,99,0.2)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#403A82]">
                      <Image
                        src={w.image}
                        alt={w.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#534C9F] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                        {w.mode === "Online" ? (
                          <Wifi className="h-3 w-3" />
                        ) : (
                          <MapPin className="h-3 w-3" />
                        )}
                        {w.mode}
                      </span>
                      <span className="absolute right-3.5 top-3.5 rounded-full bg-[#16A34A] px-3 py-1 text-[12px] font-bold text-white">
                        {w.fee}
                      </span>
                    </div>

                    <div className="relative flex flex-1 flex-col p-6">
                      <h3 className="mb-2 text-[21px] font-extrabold text-[#312D63]">
                        {w.title}
                      </h3>
                      <p className="flex-1 text-[14.5px] text-[#403A82]">
                        {w.description} {w.date} · {w.instructor}.
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 font-extrabold text-[#534C9F] transition-transform duration-200 group-hover:translate-x-1.5">
                        View Details <ArrowRight className="h-4 w-4" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[5px] w-full origin-left scale-x-0 bg-[#534C9F] transition-transform duration-500 group-hover:scale-x-100"
                      />
                    </div>
                  </Link>
                ))}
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
                Next Cohort Alert
              </span>
              <h2 className="mb-4 text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[52px]">
                Catch The
                <span className="ml-3 bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                  Next One.
                </span>
              </h2>
              <p className="mx-auto mb-9 max-w-[34em] text-[17px] leading-relaxed text-slate-300">
                Message us and we will tell you when the next {workshop.title}{" "}
                workshop opens. No fee, no obligation.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={workshop.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15.5px] font-bold text-[#121033] shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E4F6]"
                >
                  <Calendar className="h-4 w-4 text-[#534C9F]" />
                  Notify Me On WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() =>
                    actions.openCounselling(`Workshop: ${workshop.title}`)
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[15.5px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  Notify Me By Enquiry
                  <ArrowRight className="h-4 w-4" />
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
              {workshop.title} · Completed
            </span>
            <a
              href={workshop.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#534C9F] px-5 py-2 text-[14px] font-bold text-white transition hover:bg-[#E7E4F6] hover:text-[#312D63]"
            >
              Ask About Next Date
            </a>
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
