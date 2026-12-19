"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, BookOpen, Briefcase, Calendar } from "lucide-react";
import SiteLayout from "@/components/SiteLayout";
import FAQSection from "@/components/FAQSection";
import CompaniesSection from "@/components/CompaniesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnerLogos from "@/components/PartnerLogos";
import HeroBulletList from "@/components/HeroBulletList";
import CourseHeroBackdrop from "@/components/course/CourseHeroBackdrop";
import { MENTORS } from "@/content/homepageData";
import type { CourseProgramData } from "@/content/programsData";
import styles from "@/components/course/MotionCourse.module.css";
import { useRouter } from "next/navigation";
import { buildThankYouUrl, submitLead } from "@/lib/submit-lead";

interface MotionCourseClientProps {
  program: CourseProgramData;
}

function SplitHeading({
  as: Tag = "h2",
  text,
  className = "",
}: {
  as?: "h1" | "h2";
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag aria-label={text} className={`js-split ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className={styles.w} aria-hidden="true">
          {word}
        </span>
      ))}
    </Tag>
  );
}

const DEFAULT_BUILDER_STEPS: string[][] = [
  ["Python", "Machine Learning & NLP", "RAG", "Agentic AI projects"],
  [
    "Transformers",
    "Hugging Face fine-tuning",
    "LangChain & LlamaIndex",
    "LangGraph agents",
  ],
  [
    "Python foundations",
    "120 hours in person",
    "PhD mentorship",
    "Deployed AI systems",
  ],
];

const DEFAULT_TECH_STACK = [
  { icon: "/images/course-tech-python.png", name: "Python" },
  { icon: "/images/course-tech-openai.png", name: "OpenAI" },
  { icon: "/images/course-tech-llama.png", name: "Llama" },
  { icon: "/images/course-tech-mistral.png", name: "Mistral" },
  { icon: "/images/course-tech-langchain.png", name: "LangChain" },
  { icon: "/images/course-tech-langgraph.png", name: "LangGraph" },
  { icon: "/images/course-tech-huggingface.png", name: "Hugging Face" },
  { icon: "/images/course-tech-faiss.png", name: "FAISS", hideLabel: true },
  { icon: "/images/course-tech-fastapi.png", name: "FastAPI", hideLabel: true },
  { icon: "/images/course-tech-streamlit.png", name: "Streamlit" },
  { icon: "/images/course-tech-docker.png", name: "Docker" },
  { icon: "/images/course-tech-github.png", name: "Git & GitHub" },
];

function getCourseVisualTheme(program: CourseProgramData): {
  nodes: string[];
  ribbonA: string[];
} {
  const s = program.slug.toLowerCase();
  if (s.includes("agentic-ai")) {
    return {
      nodes: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Transformers",
        "RAG",
        "Fine-tuning",
        "AI Agents",
      ],
      ribbonA: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Transformers",
        "RAG",
        "Agentic AI",
      ],
    };
  }
  if (s.includes("advanced-artificial-intelligence")) {
    return {
      nodes: [
        "Python",
        "Statistics",
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "AI Agents",
        "Cloud MLOps",
      ],
      ribbonA: [
        "AI & ML",
        "Statistics",
        "Deep Learning",
        "NLP",
        "Generative AI",
        "MLOps",
      ],
    };
  }
  if (
    s.includes("cyber") ||
    s.includes("75-hours") ||
    s.includes("level-1") ||
    s.includes("level-2") ||
    s.includes("100-hour")
  ) {
    return {
      nodes: [
        "IT Hardening",
        "Networking",
        "Encryption",
        "Cloud Security",
        "VAPT",
        "Threat Intel",
        "SOC Ops",
      ],
      ribbonA: [
        "C3iHub IIT Kanpur",
        "Cyber Security",
        "Threat Intelligence",
        "Cloud Security",
        "VAPT",
        "Digital Forensics",
      ],
    };
  }
  if (s.includes("data-analytics")) {
    return {
      nodes: [
        "Analytics",
        "SQL & Data",
        "Excel",
        "Data Cleaning",
        "Power BI",
        "Dashboards",
        "Insights",
      ],
      ribbonA: [
        "Excel",
        "SQL",
        "Power BI",
        "Data Cleaning",
        "Dashboards",
        "GenAI Tools",
      ],
    };
  }
  if (s.includes("prompt-engineering") || s.includes("ai-tool")) {
    return {
      nodes: [
        "GenAI Basics",
        "Prompting",
        "Gemini Studio",
        "Productivity",
        "Content AI",
        "n8n Flows",
        "Capstone",
      ],
      ribbonA: [
        "Prompt Engineering",
        "Google AI Studio",
        "Gemini",
        "AI Productivity",
        "n8n Automation",
        "Capstone",
      ],
    };
  }
  if (s.includes("machine-learning")) {
    return {
      nodes: [
        "ML Basics",
        "Python & EDA",
        "Regression",
        "Classification",
        "Clustering",
        "AI-Assisted ML",
        "Capstone",
      ],
      ribbonA: [
        "Python",
        "EDA",
        "Regression",
        "Classification",
        "Unsupervised ML",
        "AI-Assisted ML",
      ],
    };
  }
  if (s.includes("software-development") || s.includes("python-for-ai")) {
    return {
      nodes: [
        "Python Core",
        "AI Coding",
        "APIs & Tools",
        "Automation",
        "Testing",
        "CI/CD",
        "Deployment",
      ],
      ribbonA: [
        "Python",
        "AI Coding",
        "Automation",
        "APIs",
        "Workflows",
        "Deployment",
      ],
    };
  }
  return {
    nodes: [
      "AI Strategy",
      "Prompting",
      "Productivity",
      "Automation",
      "Analytics",
      "Governance",
      "Business ROI",
    ],
    ribbonA: [
      "AI Strategy",
      "Automation",
      "Decision Intelligence",
      "Prompting",
      "Business Growth",
    ],
  };
}

function getInitials(name: string): string {
  const parts = name.replace(/Dr\.|Mr\.|Ms\./gi, "").trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");
}

function parseNumericStat(val: string): {
  num: number | null;
  pre: string;
  suf: string;
} {
  const match = val.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) return { num: null, pre: "", suf: "" };
  const n = Number(match[2].replace(/,/g, ""));
  if (!Number.isFinite(n) || n <= 0) return { num: null, pre: "", suf: "" };
  return { num: n, pre: match[1] || "", suf: match[3] || "" };
}

function splitCourseHeadline(title: string): {
  top: string;
  accent: string;
} {
  const ampIdx = title.indexOf("&");
  if (ampIdx > 0 && ampIdx < title.length - 1) {
    return {
      top: title.slice(0, ampIdx + 1).trim(),
      accent: title.slice(ampIdx + 1).trim(),
    };
  }
  const words = title.trim().split(/\s+/);
  if (words.length <= 2) {
    return { top: words[0] ?? title, accent: words.slice(1).join(" ") };
  }
  const splitAt = Math.ceil(words.length / 2);
  return {
    top: words.slice(0, splitAt).join(" "),
    accent: words.slice(splitAt).join(" "),
  };
}

export default function MotionCourseClient({ program }: MotionCourseClientProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [batch, setBatch] = useState("Weekday");
  const [formSent, setFormSent] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const brochure = program.brochure;
  const selectedBatch = brochure
    ? `${brochure.upcomingBatch.days} · ${brochure.upcomingBatch.time}`
    : batch;
  const hasOutcomes = Boolean(program.outcomes && program.outcomes.length > 0);
  const hasBuilders = Boolean(
    program.builderCards && program.builderCards.length > 0
  );
  const hasSyllabus = Boolean(
    program.syllabusModules && program.syllabusModules.length > 0
  );
  const techItems =
    program.techStack && program.techStack.length > 0
      ? program.techStack
      : hasSyllabus && !brochure?.toolsCategories.length
        ? DEFAULT_TECH_STACK
        : [];
  const hasTools =
    techItems.length > 0 || Boolean(brochure?.toolsCategories.length);
  const hasCareers = Boolean(
    program.careerRoles && program.careerRoles.length > 0
  );
  const hasWhy = Boolean(program.whyMindLyft && program.whyMindLyft.length > 0);
  const hasInstructor = Boolean(program.instructor);
  const hasFaqs = Boolean(program.faqs && program.faqs.length > 0);

  const navTabs = useMemo(
    () => [
      ...(hasOutcomes ? [{ id: "outcomes", label: "Outcomes" }] : []),
      ...(brochure ? [{ id: "program-highlights", label: "Program" }] : []),
      ...(hasSyllabus && brochure ? [{ id: "curriculum", label: "Curriculum" }] : []),
      ...(hasSyllabus ? [{ id: "syllabus", label: "Syllabus" }] : []),
      ...(hasTools ? [{ id: "tools", label: "Tools" }] : []),
      ...(brochure ? [{ id: "methodology", label: "Methodology" }] : []),
      ...(hasInstructor ? [{ id: "instructor", label: "Instructor" }] : []),
      ...(brochure ? [{ id: "placement", label: "Placement" }] : []),
      ...(hasWhy ? [{ id: "why", label: "Why Us" }] : []),
      { id: "fees", label: "Fees" },
      ...(brochure ? [{ id: "batches", label: "Batch" }] : []),
      { id: "enquire", label: "Enquire" },
      ...(hasFaqs ? [{ id: "faq", label: "FAQ" }] : []),
    ],
    [
      brochure,
      hasOutcomes,
      hasSyllabus,
      hasTools,
      hasWhy,
      hasInstructor,
      hasFaqs,
    ]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover)").matches;

    const tabs = root.querySelector<HTMLElement>(".js-tabs");
    const tabsIn = root.querySelector<HTMLElement>(".js-tabs-in");
    const ind = root.querySelector<HTMLElement>(".js-ind");
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(".js-tabs a"));
    const bar = root.querySelector<HTMLElement>(".js-bar");
    let lastOn: HTMLAnchorElement | undefined;

    const spy = () => {
      let id = "";
      root.querySelectorAll<HTMLElement>("[data-spy],[data-spy-as]").forEach((s) => {
        if (s.getBoundingClientRect().top < window.innerHeight / 3) {
          id = s.dataset.spyAs || s.id;
        }
      });
      if (tabs) {
        const navTop = parseFloat(getComputedStyle(tabs).top) || 0;
        tabs.classList.toggle(
          styles.tabsStuck,
          tabs.getBoundingClientRect().top <= navTop + 1
        );
      }
      if (bar) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        bar.style.scale = `${window.scrollY / maxScroll} 1`;
      }
      const on = links.find((a) => a.hash === `#${id}`) || links[0];
      links.forEach((a) => a.classList.toggle(styles.on, a === on));
      if (ind) {
        ind.style.width = on ? `${on.offsetWidth}px` : "0";
        if (on) {
          ind.style.translate = `${on.offsetLeft}px 0`;
          if (on !== lastOn && tabsIn) {
            tabsIn.scrollTo({
              left: on.offsetLeft - tabsIn.clientWidth / 2 + on.offsetWidth / 2,
              behavior: "smooth",
            });
          }
        }
      }
      lastOn = on;
    };

    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    document.fonts?.ready.then(spy);
    spy();

    const cleanups: Array<() => void> = [];
    if (fine && !calm) {
      root.querySelectorAll<HTMLElement>(".js-glow, .js-who").forEach((c) => {
        const onMove = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty("--mx", `${e.clientX - r.left}px`);
          c.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        c.addEventListener("pointermove", onMove);
        cleanups.push(() => c.removeEventListener("pointermove", onMove));
      });

      root.querySelectorAll<HTMLElement>(".js-tilt").forEach((c) => {
        const onMove = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          c.style.transform = `perspective(900px) rotateX(${
            (0.5 - (e.clientY - r.top) / r.height) * 7
          }deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 7}deg)`;
        };
        const onLeave = () => {
          c.style.transform = "";
        };
        c.addEventListener("pointermove", onMove);
        c.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          c.removeEventListener("pointermove", onMove);
          c.removeEventListener("pointerleave", onLeave);
        });
      });

      root.querySelectorAll<HTMLElement>(".js-mag").forEach((b) => {
        const onMove = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${
            (e.clientY - r.top - r.height / 2) * 0.25
          }px`;
        };
        const onLeave = () => {
          b.style.translate = "";
        };
        b.addEventListener("pointermove", onMove);
        b.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          b.removeEventListener("pointermove", onMove);
          b.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    if (calm) {
      return () => {
        window.removeEventListener("scroll", spy);
        window.removeEventListener("resize", spy);
        cleanups.forEach((fn) => fn());
      };
    }

    const rows = Array.from(root.querySelectorAll<HTMLElement>(".js-mq")).map(
      (m) => {
        const t = m.firstElementChild as HTMLElement;
        return {
          m,
          t,
          dir: Number(m.dataset.dir || -1),
          x: 0,
          half: t ? t.scrollWidth / 2 : 0,
          speed: 1,
          hover: false,
        };
      }
    );

    rows.forEach((r) => {
      const enter = () => {
        r.hover = true;
      };
      const leave = () => {
        r.hover = false;
      };
      r.m.addEventListener("pointerenter", enter);
      r.m.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        r.m.removeEventListener("pointerenter", enter);
        r.m.removeEventListener("pointerleave", leave);
      });
    });

    const measure = () => {
      rows.forEach((r) => {
        if (r.t) r.half = r.t.scrollWidth / 2;
      });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);

    let prev = performance.now();
    let boost = 0;
    let py = window.scrollY;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - prev, 50) / 1000;
      prev = now;
      boost = Math.min(boost * 0.92 + Math.abs(window.scrollY - py) * 0.03, 5);
      py = window.scrollY;
      rows.forEach((r) => {
        if (!r.t || !r.half) return;
        r.speed += ((r.hover ? 0.15 : 1) - r.speed) * 0.08;
        r.x =
          (r.x +
            (r.m.classList.contains(styles.tools) ? 70 : 45) *
              dt *
              r.speed *
              (1 + boost)) %
          r.half;
        r.t.style.transform = `translate3d(${
          r.dir < 0 ? -r.x : r.x - r.half
        }px,0,0)`;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>(".js-split").forEach((h) => {
        gsap.from(h.children, {
          yPercent: 90,
          opacity: 0,
          rotate: 6,
          duration: 0.8,
          stagger: 0.06,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: h, start: "top 90%", once: true },
        });
      });

      gsap.from(".js-hero-lead, .js-hero-btns", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.35,
      });

      gsap.from(".js-node-inner", {
        scale: 0,
        opacity: 0,
        transformOrigin: "center",
        duration: 0.6,
        stagger: 0.14,
        delay: 0.25,
        ease: "back.out(2)",
      });

      root.querySelectorAll<HTMLElement>(".js-stag, .js-stats").forEach((g) => {
        gsap.from(g.children, {
          y: 56,
          opacity: 0,
          scale: 0.92,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,translate,scale,rotate,opacity",
          scrollTrigger: { trigger: g, start: "top 88%", once: true },
        });
      });

      root.querySelectorAll<SVGPathElement>(".js-ck-path").forEach((p, i) => {
        gsap.fromTo(
          p,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.6,
            delay: i * 0.08,
            scrollTrigger: { trigger: ".js-outs", start: "top 75%", once: true },
          }
        );
      });

      root.querySelectorAll<HTMLElement>(".js-who-ol").forEach((o) => {
        gsap.from(o.children, {
          x: -20,
          opacity: 0,
          stagger: 0.18,
          delay: 0.3,
          scrollTrigger: { trigger: o, start: "top 85%", once: true },
        });
      });

      if (root.querySelector(".js-mods")) {
        gsap.fromTo(
          ".js-spine",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".js-mods",
              start: "top 70%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );

        gsap.from(".js-mod-item", {
          x: 70,
          opacity: 0,
          stagger: 0.1,
          clearProps: "transform,opacity,translate",
          scrollTrigger: { trigger: ".js-mods", start: "top 85%", once: true },
        });
      }

      root
        .querySelectorAll<HTMLElement>(".js-price, .js-who-i, .js-form-card")
        .forEach((el) => {
          gsap.from(el, {
            y: 60,
            opacity: 0,
            duration: 0.85,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

      root.querySelectorAll<HTMLElement>("[data-n]").forEach((el) => {
        const o = { v: 0 };
        const n = Number(el.dataset.n || 0);
        const pre = el.dataset.pre || "";
        const suf = el.dataset.suf || "";
        const fmt = (v: number) =>
          `${pre}${Math.round(v).toLocaleString("en-IN")}${suf}`;
        gsap.to(o, {
          v: n,
          duration: 1.5,
          ease: "power2.out",
          onStart: () => {
            el.textContent = fmt(0);
          },
          onUpdate: () => {
            el.textContent = fmt(o.v);
          },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.to(".js-graph", {
        y: 60,
        ease: "none",
        scrollTrigger: {
          trigger: ".js-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    const detailsEls = Array.from(
      root.querySelectorAll<HTMLDetailsElement>("details")
    );
    detailsEls.forEach((d) => {
      const onToggle = () => {
        if (d.open) {
          gsap.from(d.querySelectorAll(".js-mb li"), {
            y: 14,
            opacity: 0,
            stagger: 0.04,
            duration: 0.35,
          });
        }
        ScrollTrigger.refresh();
      };
      d.addEventListener("toggle", onToggle);
      cleanups.push(() => d.removeEventListener("toggle", onToggle));
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
      window.removeEventListener("resize", measure);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    try {
      await submitLead({
        formName: `${program.title} demo enquiry`,
        name,
        phone: mobile,
        email: String(formData.get("Email") ?? ""),
        message: `Batch: ${String(formData.get("Batch") ?? batch)}\nRole: ${String(formData.get("Role") ?? "")}`,
      });
      setFormSent(true);
      router.push(buildThankYouUrl(`${program.title} demo enquiry`, name));
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We couldn't send your enquiry. Please try again.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const feeParsed = parseNumericStat(program.feeAmount);
  const hasPlusGst = program.feeDetails.some((d) =>
    d.value.includes("+ GST")
  );
  const feeDetailCount = program.feeDetails.filter(
    (d) =>
      d.label.trim().toLowerCase() !== "fees" &&
      !d.label.toLowerCase().includes("instructor")
  );
  const visibleProgramStats = program.stats.filter(
    (stat) =>
      !["english", "classroom instruction"].some(
        (value) =>
          stat.value.trim().toLowerCase() === value ||
          stat.label.trim().toLowerCase() === value
      )
  );
  const statsGridColumns =
    visibleProgramStats.length >= 4
      ? "lg:grid-cols-4"
      : visibleProgramStats.length === 3
        ? "lg:grid-cols-3"
        : visibleProgramStats.length === 2
          ? "lg:grid-cols-2"
          : "lg:grid-cols-1";
  const instructorPhoto = program.instructor
    ? MENTORS.find(
        (mentor) =>
          mentor.name.replace(/^(Dr\.|Mr\.|Ms\.)\s*/i, "").toLowerCase() ===
          program.instructor!.name
            .replace(/^(Dr\.|Mr\.|Ms\.)\s*/i, "")
            .replace(/,?\s*phd$/i, "")
            .trim()
            .toLowerCase()
      )?.image
    : undefined;

  const toolsRow1 = techItems.slice(0, Math.ceil(techItems.length / 2));
  const toolsRow2 = techItems.slice(Math.ceil(techItems.length / 2));
  const visualTheme = useMemo(() => getCourseVisualTheme(program), [program]);
  const graphCoords = [
    { x: 70, y: 330, delay: "0s" },
    { x: 190, y: 230, delay: "0.3s" },
    { x: 90, y: 130, delay: "0.6s" },
    { x: 260, y: 70, delay: "0.9s" },
    { x: 400, y: 150, delay: "1.2s" },
    { x: 300, y: 270, delay: "1.5s" },
    { x: 440, y: 340, delay: "1.8s" },
  ];

  const headline = splitCourseHeadline(program.title);
  const milestoneSummary = visualTheme.nodes.slice(0, 4).join(" → ");

  return (
    <SiteLayout>
      {({ openCounselling, openSyllabus }) => (
        <div ref={rootRef} className={styles.ml}>
          <div className={`${styles.bar} js-bar`} aria-hidden="true" />

          {/* HERO SECTION */}
          <section
            id="top"
            className="js-hero relative overflow-hidden bg-gradient-to-br from-[#09081B] via-[#121033] to-[#1B174A] !pt-16 !pb-16 text-white sm:!pt-20 sm:!pb-20"
          >
            <CourseHeroBackdrop />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#534C9F]/25 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-sky-500/15 blur-[130px]"
            />

            <div className="relative z-10 mx-auto max-w-[1180px]">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
                <div>
                  <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] font-semibold text-slate-200 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    <span>
                      {program.heroBadge ??
                        "Akurdi, Pune · Joint Certification With C3iHub, IIT Kanpur"}
                    </span>
                  </div>

                  <h1 className="!text-[28px] font-extrabold !leading-[1.12] tracking-[-0.025em] text-white sm:!text-[40px] lg:!text-[46px] xl:!text-[52px]">
                    {headline.top}
                    {headline.accent && (
                      <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                        {headline.accent}
                      </span>
                    )}
                  </h1>

                  <div className="js-hero-lead !mt-5">
                    <HeroBulletList
                      className="max-w-[590px] text-[14.5px] font-normal leading-[1.6] text-slate-300/95 sm:text-[16px] xl:text-[17px]"
                      items={program.description}
                    />
                  </div>

                  <div className="js-hero-btns mt-8 flex flex-wrap lg:flex-nowrap items-center gap-2.5">
                    <a
                      href="#enquire"
                      className="cta-gradient inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[14px] font-bold shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <Calendar className="h-4 w-4 text-[#534C9F]" />
                      {program.primaryCtaLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        openCounselling(`Enquiry, ${program.title}`)
                      }
                      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-5 py-3 text-[14px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                    >
                      {program.secondaryCtaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    {hasSyllabus && (
                      <a
                        href="#syllabus"
                        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[14px] font-bold text-slate-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
                      >
                        <BookOpen className="h-4 w-4 text-sky-300" />
                        Syllabus
                      </a>
                    )}
                  </div>

                  {!program.hidePartnerLogos && (
                    <PartnerLogos dark className="mt-8 pb-1 justify-start" />
                  )}
                </div>

                {/* Dark Glass Curriculum Constellation Stage */}
                <div className="relative mx-auto w-full max-w-[520px]">
                  <div className="rounded-[26px] border border-white/15 bg-[#121033]/80 p-5 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md">
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-sky-300">
                        <span className="h-2 w-2 rounded-full bg-sky-400" />
                        Curriculum Architecture
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-0.5 text-[11.5px] font-semibold text-slate-200">
                        {visualTheme.nodes.length} Core Milestones
                      </span>
                    </div>

                    <svg
                      className={`${styles.graph} js-graph`}
                      viewBox="0 0 520 400"
                      role="img"
                      aria-label="Program learning path"
                    >
                      <g className={styles.edges}>
                        <path id="e0" d="M70 315 Q160 235 190 215" />
                        <path id="e1" d="M190 215 Q170 135 90 115" />
                        <path id="e2" d="M90 115 Q205 55 260 55" />
                        <path id="e3" d="M260 55 Q360 65 400 135" />
                        <path id="e4" d="M400 135 Q380 165 300 255" />
                        <path id="e5" d="M300 255 Q400 260 440 325" />
                      </g>
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <circle key={idx} className={styles.pulse} r="5">
                          <animateMotion
                            dur="2.4s"
                            begin={`${idx * 0.4}s`}
                            repeatCount="indefinite"
                          >
                            <mpath href={`#e${idx}`} />
                          </animateMotion>
                        </circle>
                      ))}
                      {graphCoords.map((coord, idx) => {
                        const label = visualTheme.nodes[idx] ?? "";
                        return (
                          <g
                            key={label}
                            className={styles.node}
                            transform={`translate(${coord.x} ${coord.y - 15})`}
                          >
                            <g className={`${styles.nodeInner} js-node-inner`}>
                              <circle
                                className={styles.halo}
                                r="24"
                                style={{ animationDelay: coord.delay }}
                              />
                              <circle r="10" />
                              <text y="40">{label}</text>
                            </g>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-white/10 bg-[#09081B]/75 px-4 py-2.5 text-[12.5px] text-slate-300">
                      <span>{milestoneSummary}</span>
                      <span className="font-bold text-sky-300">
                        Project-Based Learning
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Animated Counter Stats */}
              <div
                className={`js-stats mt-7 grid grid-cols-2 gap-4 ${statsGridColumns}`}
              >
                {visibleProgramStats.map((st) => {
                  const hasGst = /\+\s*GST/i.test(st.value);
                  const baseValue = hasGst
                    ? st.value.replace(/\s*\+\s*GST/i, "").trim()
                    : st.value;
                  const parsed = parseNumericStat(baseValue);
                  return (
                    <div
                      key={st.value + st.label}
                      className="flex min-w-0 flex-col justify-between rounded-[20px] border border-white/15 bg-white/[0.06] p-4 sm:p-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 hover:border-white/25"
                    >
                      <div className="flex w-full min-w-0 flex-wrap items-baseline gap-x-1.5">
                        {parsed.num !== null ? (
                          <b
                            className="min-w-0 max-w-full whitespace-normal break-words text-[clamp(1rem,5vw,1.75rem)] font-extrabold leading-tight text-white sm:text-[32px]"
                            data-n={parsed.num}
                            data-pre={parsed.pre}
                            data-suf={parsed.suf}
                          >
                            {baseValue}
                          </b>
                        ) : (
                          <b className="min-w-0 max-w-full whitespace-normal break-words text-[clamp(1rem,5vw,1.75rem)] font-extrabold leading-tight text-white sm:text-[32px]">
                            {baseValue}
                          </b>
                        )}
                        {hasGst && (
                          <span className="shrink-0 text-[13px] font-semibold text-slate-300 sm:text-[14px]">
                            + GST
                          </span>
                        )}
                      </div>
                      <span className="mt-1.5 w-full whitespace-normal break-words text-[14px] text-slate-300">
                        {st.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FLOATING STICKY SCROLL-SPY PILL TABS */}
          <nav className={`${styles.tabs} js-tabs`} aria-label="Page sections">
            <div className={`${styles.tabsIn} js-tabs-in`}>
              <span className={`${styles.ind} js-ind`} />
              {navTabs.map((t) => (
                <a key={t.id} href={`#${t.id}`}>
                  {t.label}
                </a>
              ))}
            </div>
          </nav>

          {/* OUTCOMES */}
          {hasOutcomes && (
            <section id="outcomes" data-spy>
              <div className={styles.rib} aria-hidden="true">
                <div className={`${styles.mq} js-mq`} data-dir="-1">
                  <div className={styles.mqT}>
                    {[0, 1, 2].map((dup) => (
                      <React.Fragment key={dup}>
                        {visualTheme.ribbonA.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className={`${styles.mq} js-mq`} data-dir="1">
                  <div className={styles.mqT}>
                    {[0, 1, 2].map((dup) => (
                      <React.Fragment key={dup}>
                        {[...visualTheme.ribbonA].reverse().map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading
                    text={`${program.outcomesHeading ?? "What You Will Be Able To"} ${program.outcomesHighlight ?? "Build And Deploy."}`}
                  />
                  {program.outcomesSubtext && <p>{program.outcomesSubtext}</p>}
                </header>
                <ul className={`${styles.outs} js-stag js-outs`}>
                  {program.outcomes!.map((item) => (
                    <li
                      key={item}
                      className={`${styles.card} ${styles.glow} js-glow`}
                    >
                      <svg
                        className={styles.ck}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path
                          className="js-ck-path"
                          pathLength="1"
                          d="M7.5 12.5l3 3 6-6.5"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* BUILT FOR THREE KINDS OF BUILDERS */}
          {hasBuilders && (
            <section
              className={styles.soft}
              id="builders"
              data-spy-as={hasOutcomes ? "outcomes" : undefined}
            >
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Built For Three Kinds Of Builders" />
                </header>
                <div className={`${styles.g3} js-stag`}>
                  {program.builderCards!.map((b, idx) => (
                    <article
                      key={b.title}
                      tabIndex={0}
                      className={`${styles.card} ${styles.glow} ${styles.who} js-glow js-tilt js-who`}
                    >
                      <h3>{b.title}</h3>
                      <p>{b.description}</p>
                      <ol className="js-who-ol">
                        {(DEFAULT_BUILDER_STEPS[idx] ?? DEFAULT_BUILDER_STEPS[0]).map(
                          (s) => (
                            <li key={s}>{s}</li>
                          )
                        )}
                      </ol>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {brochure && (
            <section id="program-highlights" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Program Highlights & Target Audience" />
                  <p>
                    A practical program for learners at different stages of
                    their AI journey.
                  </p>
                </header>
                <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 items-stretch gap-6 max-w-[1080px] mx-auto js-stag">
                  <article className={`${styles.card} ${styles.glow} js-glow !p-7 sm:!p-8 flex flex-col`}>
                    <h3 className="mb-5 pb-3 border-b border-[#EAE7F8] text-xl font-bold text-[#312D63]">
                      Program Highlights
                    </h3>
                    <ul
                      className={`grid grid-cols-1 ${
                        brochure.highlights.length > 6 ? "sm:grid-cols-2 gap-x-5" : ""
                      } gap-y-3.5`}
                    >
                      {brochure.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-[15px] leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[8px] h-2 w-2 shrink-0 rounded-full bg-[#534C9F]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className={`${styles.card} ${styles.glow} js-glow !p-7 sm:!p-8 flex flex-col`}>
                    <h3 className="mb-5 pb-3 border-b border-[#EAE7F8] text-xl font-bold text-[#312D63]">
                      Who This Is For
                    </h3>
                    <ul className="flex flex-wrap gap-3">
                      {brochure.targetAudience.map((audience) => (
                        <li
                          key={audience}
                          className="rounded-full border border-[#D6D2F0] bg-[#F8F7FB] px-4 py-2 text-sm font-semibold text-[#312D63]"
                        >
                          {audience}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
            </section>

          )}

          {brochure && hasSyllabus && (
            <section className={styles.soft} id="curriculum" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Curriculum At A Glance" />
                  <p>
                    Five modules build from programming foundations to
                    Generative AI systems and deployment.
                  </p>
                </header>
                <div className={`${styles.g3} js-stag`}>
                  {program.syllabusModules!.map((module) => (
                    <article
                      key={module.id}
                      className={`${styles.card} ${styles.glow} js-glow`}
                    >
                      <span className="text-sm font-bold tracking-[0.12em] text-[#534C9F]">
                        MODULE {module.number}
                      </span>
                      <h3 className="mt-2 text-lg font-bold">{module.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed">
                        {module.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* COURSE SYLLABUS */}
          {hasSyllabus && (
            <section id="syllabus" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Course Syllabus" />
                  {program.syllabusSubtitle && <p>{program.syllabusSubtitle}</p>}
                </header>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-5 lg:sticky lg:top-[84px]">
                    <div
                      className={`${styles.card} ${styles.glow} js-glow js-tilt p-3 group`}
                    >
                      <div className="relative h-[260px] sm:h-[330px] w-full overflow-hidden rounded-[16px]">
                        <Image
                          src="/images/course-module-1.jpg"
                          alt={`${program.title} curriculum`}
                          fill
                          loading="eager"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-4 flex justify-center">
                        <button
                          type="button"
                          onClick={() => openSyllabus(program.title)}
                          className={`${styles.btn} ${styles.btnSolid} js-mag`}
                        >
                          <span>Get The Detailed Syllabus (PDF)</span>
                          <ArrowDown className="h-4 w-4 shrink-0" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className={`${styles.mods} js-mods`}>
                      <span
                        className={`${styles.spine} js-spine`}
                        aria-hidden="true"
                      />
                      {program.syllabusModules!.map((m, idx) => (
                        <details
                          key={m.id}
                          name="course-syllabus"
                          className={`${styles.mod} ${styles.glow} js-glow js-mod-item`}
                          open={idx === 0}
                        >
                          <summary>
                            <b>{m.number}</b>
                            <h3>{m.title}</h3>
                            <em>{m.lessonsLabel}</em>
                            <i aria-hidden="true" />
                          </summary>
                          <div className={`${styles.mb} js-mb`}>
                            {m.description && (
                              <p className="mb-4 text-[14.5px] leading-relaxed text-[#403A82]/90">
                                {m.description}
                              </p>
                            )}
                            {m.units.length > 0 && (
                              <ul className={m.units.length === 1 ? "!grid-cols-1" : undefined}>
                                {m.units.map((unit, unitIndex) => {
                                  const title =
                                    typeof unit === "string" ? unit : unit.title;
                                  return (
                                    <li key={`${m.id}-${unitIndex}`}>
                                      <strong>{title}</strong>
                                      {typeof unit !== "string" &&
                                        unit.topics.length > 0 && (
                                          <div className="mt-2 space-y-1 text-[13px] font-normal">
                                            {unit.topics.map((topic) => (
                                              <p key={topic}>
                                                <span aria-hidden="true">• </span>
                                                {topic}
                                              </p>
                                            ))}
                                          </div>
                                        )}
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* C-DAC CONDUCTED MODULES SECTION */}
          {program.cdacSection && (
            <section className={styles.soft} id="cdac-modules" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  {program.cdacSection.badge && (
                    <span className="mb-3 inline-flex items-center rounded-full border border-[#D6D2F0] bg-[#F0EEFA] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                      {program.cdacSection.badge}
                    </span>
                  )}
                  <SplitHeading text={program.cdacSection.title} />
                  {program.cdacSection.subtitle && (
                    <p>{program.cdacSection.subtitle}</p>
                  )}
                </header>

                <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1120px] mx-auto js-stag">
                  {program.cdacSection.items.map((item) => (
                    <article
                      key={item.title}
                      className={`${styles.card} ${styles.glow} js-glow !p-6 sm:!p-7 flex flex-col`}
                    >
                      {item.badge && (
                        <span className="mb-2.5 inline-flex self-start rounded-full bg-[#F0EEFA] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#534C9F]">
                          {item.badge}
                        </span>
                      )}
                      <h3 className="mb-4 pb-3 border-b border-[#EAE7F8] text-lg sm:text-xl font-bold text-[#312D63]">
                        {item.title}
                      </h3>
                      <ul className="flex flex-col gap-2.5">
                        {item.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#312D63]/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#534C9F]"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* PHASE-WISE DETAILED MODULE MATRIX (120-HOUR PROGRAMMES) */}
          {program.phasedCurriculum && program.phasedCurriculum.length > 0 && (
            <section className={styles.soft} id="detailed-module-structure" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <span className="mb-3 inline-flex items-center rounded-full border border-[#D6D2F0] bg-[#F0EEFA] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                    Detailed Module Structure
                  </span>
                  <SplitHeading text="120-Hour Phase-Wise Syllabus Breakdown" />
                  <p>
                    Module-by-module hours, detailed technical coverage, and assessed deliverables across Phase 1 and Phase 2.
                  </p>
                </header>

                <div className="mt-8 sm:mt-10 space-y-8 max-w-[1040px] mx-auto">
                  {program.phasedCurriculum.map((phase) => (
                    <div key={phase.phaseTitle} className="space-y-4">
                      <div
                        className={`${styles.card} ${styles.glow} js-glow !p-5 sm:!p-6 flex flex-wrap items-center justify-between gap-3`}
                      >
                        <h3 className="text-base sm:text-lg font-bold text-[#312D63]">
                          {phase.phaseTitle}
                        </h3>
                        <span className="rounded-full border border-[#D6D2F0] bg-[#F0EEFA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#534C9F]">
                          {phase.totalHours}
                        </span>
                      </div>

                      <div className={`${styles.mods} js-mods`}>
                        {phase.modules.map((row, idx) => (
                          <details
                            key={row.module}
                            className={`${styles.mod} ${styles.glow} js-glow`}
                            open={idx === 0}
                          >
                            <summary>
                              <div className={styles.mnum}>
                                {String(idx + 1).padStart(2, "0")}
                              </div>
                              <h3>{row.module}</h3>
                              <em>{row.hours} Hours</em>
                              <i aria-hidden="true" />
                            </summary>
                            <div className={styles.mbody}>
                              <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.85fr] gap-4 pt-2">
                                <div className="rounded-xl border border-[#EAE7F8] bg-[#F8F7FB] p-4">
                                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
                                    Detailed Coverage
                                  </div>
                                  <p className="text-sm leading-relaxed text-[#312D63]/90">
                                    {row.coverage}
                                  </p>
                                </div>
                                <div className="rounded-xl border border-[#D6D2F0] bg-white p-4">
                                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
                                    Module Deliverable
                                  </div>
                                  <p className="text-sm font-medium leading-relaxed text-[#312D63]">
                                    {row.deliverable}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </details>
                        ))}
                      </div>

                      {phase.summary && (
                        <div className="rounded-2xl border border-[#D6D2F0] bg-[#F0EEFA]/70 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#312D63] flex flex-wrap items-center justify-between gap-2">
                          <span>TOTAL: 120 Hours</span>
                          <span className="text-[#534C9F]">{phase.summary}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TOOLS & TECHNOLOGIES COVERED */}
          {hasTools && (
            <section
              className={styles.dark}
              id="tools"
              data-spy
            >
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Tools & Technologies Covered" />
                </header>
              </div>
              {brochure ? (
                <div className={`${styles.wrap} ${styles.g2} gap-6`}>
                  {brochure.toolsCategories.map((category) => (
                    <article
                      key={category.title}
                      className={`${styles.card} ${styles.glow} js-glow p-6 sm:p-7`}
                    >
                      <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                        {category.title}
                      </h3>
                      <ul className="flex flex-wrap gap-2.5">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-[#F0EEFA] px-3 py-1.5 text-sm font-medium"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                  <article
                    className={`${styles.card} ${styles.glow} js-glow p-6 sm:p-7 ${
                      brochure.toolsCategories.length % 2 === 0 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                      Recommended Software & Platforms
                    </h3>
                    <ul className="flex flex-wrap gap-2.5">
                      {brochure.recommendedPlatforms.map((platform) => (
                        <li
                          key={platform}
                          className="rounded-full border border-[#D6D2F0] px-3 py-1.5 text-sm font-medium"
                        >
                          {platform}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              ) : (
                <>
                  <div
                    className={`${styles.mq} ${styles.tools} js-mq`}
                    data-dir="-1"
                  >
                    <div className={styles.mqT}>
                      {[...toolsRow1, ...toolsRow1, ...toolsRow1].map((t, idx) => (
                        <span
                          key={`t1-${t.name}-${idx}`}
                          className={`${styles.tool} ${styles.glow} js-glow`}
                        >
                          <span className={`${styles.toolLogo} h-8 w-8`}>
                            <Image
                              src={t.icon}
                              alt={t.name}
                              fill
                              loading="eager"
                              className="object-contain"
                            />
                          </span>
                          <span>{t.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  {toolsRow2.length > 0 && (
                    <div
                      className={`${styles.mq} ${styles.tools} js-mq`}
                      data-dir="1"
                    >
                      <div className={styles.mqT}>
                        {[...toolsRow2, ...toolsRow2, ...toolsRow2].map(
                          (t, idx) => (
                            <span
                              key={`t2-${t.name}-${idx}`}
                              className={`${styles.tool} ${styles.glow} js-glow`}
                            >
                              <span
                                className={`${styles.toolLogo} ${
                                  t.hideLabel ? "h-8 w-24" : "h-8 w-8"
                                }`}
                              >
                                <Image
                                  src={t.icon}
                                  alt={t.name}
                                  fill
                                  loading="eager"
                                  className="object-contain"
                                />
                              </span>
                              {!t.hideLabel && <span>{t.name}</span>}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {brochure && (
            <section className={styles.soft} id="methodology" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Teaching Methodology" />
                </header>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-[1140px] mx-auto js-stag">
                  {brochure.teachingMethodology.map((method, idx) => (
                    <li
                      key={method}
                      className={`${styles.card} ${styles.glow} js-glow flex items-center gap-3.5 !p-4 sm:!p-5 text-left`}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0EEFA] text-xs font-extrabold text-[#534C9F]"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold leading-snug text-[#312D63]">
                        {method}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* YOUR INSTRUCTOR */}
          {hasInstructor && (
            <section id="instructor" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Your Instructor" />
                </header>
                <div
                  className={`${styles.card} ${styles.glow} ${styles.whoI} js-glow js-who-i group`}
                >
                  <div className="relative h-[220px] w-[220px] shrink-0 overflow-hidden rounded-[22px] border-2 border-[#E7E4F6] shadow-md mx-auto">
                    <Image
                      src={instructorPhoto ?? "/images/course-instructor.jpg"}
                      alt={program.instructor!.name}
                      fill
                      loading="eager"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3>{program.instructor!.name}</h3>
                    <p className="mt-2">{program.instructor!.bio}</p>
                    <ul className={styles.facts}>
                      <li>
                        <b>{getInitials(program.instructor!.name)}</b>{" "}
                        {program.instructor!.teachingBadge}
                      </li>
                    </ul>
                    <div className={styles.btns}>
                      <a
                        className={`${styles.btn} ${styles.btnSolid} js-mag`}
                        href="#enquire"
                      >
                        {program.primaryCtaLabel}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          openCounselling(
                            `Talk to a Counsellor, ${program.title}`
                          )
                        }
                        className={`${styles.btn} js-mag`}
                      >
                        Talk To A Counsellor
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {brochure && (
            <section className={styles.soft} id="placement" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Placement Support" />
                </header>
                <div className={`${styles.g2} js-stag`}>
                  <article className={`${styles.card} ${styles.glow} js-glow`}>
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                      Placement Assistance
                    </h3>
                    <p className="mt-3 text-lg font-semibold">
                      {brochure.placementSupport.assistance}
                    </p>
                  </article>
                  <article className={`${styles.card} ${styles.glow} js-glow`}>
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                      Placement Commitment
                    </h3>
                    <p className="mt-3 text-lg font-semibold">
                      {brochure.placementSupport.commitment}
                    </p>
                  </article>
                </div>
                <div className="mt-6 rounded-xl border border-[#D6D2F0] border-l-4 border-l-[#534C9F] bg-white px-5 py-4 text-[14.5px] leading-relaxed shadow-[0_8px_24px_rgba(49,45,99,0.05)]">
                  <strong className="text-[#312D63]">Note:</strong>{" "}
                  {brochure.placementSupport.note}
                </div>
              </div>
            </section>
          )}

          <CompaniesSection />

          {/* CAREER OPPORTUNITIES (IF PRESENT) */}
          {hasCareers && (
            <section id="careers" data-spy>
              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading
                    text={program.careerRolesTitle ?? "Career Opportunities"}
                  />
                  <p>
                    {brochure
                      ? "After completion, students can apply for:"
                      : "Roles employers are actively recruiting for:"}
                  </p>
                </header>
                <div className={`${styles.g3} js-stag`}>
                  {program.careerRoles!.map((roleName) => (
                    <div
                      key={roleName}
                      className={`${styles.card} ${styles.glow} js-glow flex items-center gap-3`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E7E4F6] text-[#403A82]">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-[16px]">
                        {roleName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* WHY LEARN AT MINDLYFT AI */}
          {hasWhy && (
            <section className={styles.dark} id="why" data-spy>
              <div className={styles.rib} aria-hidden="true">
                <div className={`${styles.mq} js-mq`} data-dir="-1">
                  <div className={styles.mqT}>
                    {[0, 1, 2].map((dup) => (
                      <React.Fragment key={dup}>
                        <span>Real Data</span>
                        <span>Real Projects</span>
                        <span>Guest Lectures</span>
                        <span>Live Teaching</span>
                        <span>Industry Tools</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className={`${styles.mq} js-mq`} data-dir="1">
                  <div className={styles.mqT}>
                    {[0, 1, 2].map((dup) => (
                      <React.Fragment key={dup}>
                        <span>Industry Tools</span>
                        <span>Live Teaching</span>
                        <span>Guest Lectures</span>
                        <span>Real Projects</span>
                        <span>Real Data</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.wrap}>
                <header className={styles.hd}>
                  <SplitHeading text="Why Learn At MindLyft AI" />
                </header>
                <div className={`${styles.why} js-stag`}>
                  {program.whyMindLyft!.map((item) => (
                    <article
                      key={item.number}
                      className={`${styles.card} ${styles.glow} js-glow js-tilt`}
                    >
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* FEES, DURATION & BATCH DETAILS */}
          <section className={styles.soft} id="fees" data-spy>
            <div className={styles.wrap}>
              <header className={styles.hd}>
                <SplitHeading text="Fees, Duration And Batch Details" />
              </header>
              <div className={`${styles.two} ${styles.twoTop}`}>
                <dl className="js-stag">
                  {feeDetailCount.map((row) => (
                    <div
                      key={row.label}
                      className={`${styles.card} ${styles.glow} js-glow`}
                    >
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className={`${styles.price} js-tilt js-price`}>
                  <div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <h3>Programme Fee</h3>
                      {program.feeBadge && (
                        <span className="rounded-full bg-amber-300 px-3 py-0.5 text-[11.5px] font-extrabold uppercase tracking-wide text-[#1D1A42] shadow-sm">
                          ({program.feeBadge})
                        </span>
                      )}
                    </div>
                    {feeParsed.num !== null ? (
                      <b
                        data-n={feeParsed.num}
                        data-pre={feeParsed.pre}
                        data-suf={feeParsed.suf}
                      >
                        {program.feeAmount}
                      </b>
                    ) : (
                      <b>{program.feeAmount}</b>
                    )}
                    {hasPlusGst && <span>+ GST</span>}
                    <p>{program.feeNote}</p>
                    <a
                      className={`${styles.btn} ${styles.btnSolid} js-mag`}
                      href="#enquire"
                    >
                      {program.primaryCtaLabel}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        openCounselling(`Fee & Batch Enquiry, ${program.title}`)
                      }
                      className={`${styles.btn} js-mag w-full`}
                    >
                      {program.secondaryCtaLabel}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHOOSE A BATCH */}
          <section
            className={styles.soft}
            id="batches"
            data-spy-as={hasInstructor ? "instructor" : "fees"}
          >
            <div className={styles.wrap}>
              <header className={styles.hd}>
                <SplitHeading
                  text={
                    brochure
                      ? "Upcoming Batch Details"
                      : "Choose A Batch That Fits Your Week"
                  }
                />
                <p>
                  {brochure
                    ? "Schedule and trainer for the upcoming program batch."
                    : "Weekday and Weekend batches with live mentor guidance."}
                </p>
              </header>
              {brochure ? (
                <dl className={`${styles.g3} js-stag`}>
                  {[
                    ["Start Date", brochure.upcomingBatch.startDate],
                    ["Days", brochure.upcomingBatch.days],
                    ["Time", brochure.upcomingBatch.time],
                    ["Duration", brochure.upcomingBatch.duration],
                    ["Trainer", brochure.upcomingBatch.trainer],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className={`${styles.card} ${styles.glow} js-glow`}
                    >
                      <dt className="text-sm font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                        {label}
                      </dt>
                      <dd className="mt-2 text-base font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className={`${styles.g2} js-stag`}>
                <article
                  className={`${styles.card} ${styles.glow} js-glow js-tilt group p-5`}
                >
                  <div className="relative h-[220px] w-full overflow-hidden rounded-[14px] bg-[#EEF2FF] mb-5">
                    <Image
                      src="/images/course-batch-weekday.jpg"
                      alt="Weekday batch at Akurdi campus"
                      fill
                      loading="eager"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3>Weekday Batch</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E10500] inline-block" />
                        Structured weekday schedule.
                      </p>
                    </div>
                    <a
                      className={`${styles.btn} ${styles.btnSolid} js-mag`}
                      href="#enquire"
                      onClick={() => setBatch("Weekday")}
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </article>
                <article
                  className={`${styles.card} ${styles.glow} js-glow js-tilt group p-5`}
                >
                  <div className="relative h-[220px] w-full overflow-hidden rounded-[14px] bg-[#EEF2FF] mb-5">
                    <Image
                      src="/images/course-batch-weekend.jpg"
                      alt="Weekend batch at Akurdi campus"
                      fill
                      loading="eager"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3>Weekend Batch</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#14AE00] inline-block" />
                        Ideal for working professionals &amp; students.
                      </p>
                    </div>
                    <a
                      className={`${styles.btn} ${styles.btnSolid} js-mag`}
                      href="#enquire"
                      onClick={() => setBatch("Weekend")}
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </article>
              </div>
                )}
            </div>
          </section>

          <TestimonialsSection />
          {/* BOOK FREE DEMO & ENQUIRE */}
          <section className={styles.soft} id="enquire" data-spy>
            <div className={`${styles.wrap} ${styles.two}`}>
              <header className={styles.hd}>
                <SplitHeading
                  text={
                    brochure
                      ? "Enquire About This Program"
                      : "Book A Free Demo & Enquire"
                  }
                />
                <p>
                  {brochure
                    ? "Share your details and our team will contact you about the upcoming batch."
                    : "Tell us a little about yourself and the batch you prefer."}
                </p>
              </header>
              <form
                onSubmit={handleFormSubmit}
                className={`${styles.card} ${styles.glow} ${styles.form} js-glow js-form-card`}
              >
                <label>
                  Full Name
                  <input
                    name="Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Enter your full name"
                  />
                </label>
                <label>
                  Mobile (WhatsApp)
                  <input
                    name="Mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    autoComplete="tel"
                    placeholder="Enter your mobile number"
                  />
                </label>
                <label>
                  Email
                  <input
                    name="Email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Enter your email address"
                  />
                </label>
                <label>
                  I Am A…
                  <select name="Role">
                    {(brochure?.targetAudience ?? [
                      "Final-year student / Fresher",
                      "Working developer",
                      "Career switcher",
                      "Business / Non-Tech professional",
                    ]).map((audience) => (
                      <option key={audience}>{audience}</option>
                    ))}
                  </select>
                </label>
                <label className={styles.full}>
                  {brochure ? "Upcoming Batch Schedule" : "Preferred Batch"}
                  {brochure ? (
                    <input name="Batch" value={selectedBatch} readOnly />
                  ) : (
                    <select
                      name="Batch"
                      value={batch}
                      onChange={(e) => setBatch(e.target.value)}
                    >
                      <option value="Weekday">Weekday</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                  )}
                </label>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className={`${styles.btn} ${styles.btnSolid} ${styles.full} js-mag`}
                >
                  {formSubmitting
                    ? "Sending…"
                    : brochure
                      ? "Send Enquiry"
                      : "Book My Free Demo"}
                </button>
                {formError && <p className={`${styles.note} ${styles.full}`} role="alert">{formError}</p>}
                <p className={`${styles.note} ${styles.full}`} role="status">
                  {formSent
                    ? `Thank you, ${name}! Our admissions mentor will reach out on ${mobile} regarding ${program.title} (${selectedBatch}).`
                    : ""}
                </p>
              </form>
            </div>
          </section>

          {/* FINAL DARK CTA */}
          <section
            data-spy-as={hasFaqs ? "faq" : "fees"}
            className="relative overflow-hidden bg-gradient-to-br from-[#09081B] via-[#121033] to-[#1B174A] !py-10 text-white sm:!py-12"
          >
            <CourseHeroBackdrop />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#534C9F]/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]"
            />

            <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-sky-300">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  Admissions &amp; Counselling
                </span>

                <h2 className="!text-[34px] font-extrabold !leading-[1.08] tracking-[-0.025em] text-white sm:!text-[46px]">
                  Enquire About
                  <span className="mt-1 block bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                    The Next Batch
                  </span>
                </h2>

                <p className="mt-4 max-w-[36em] text-[16.5px] leading-[1.7] text-slate-300">
                  {brochure
                    ? `Talk to our team about registration and the upcoming batch starting ${brochure.upcomingBatch.startDate}.`
                    : "Talk to a counsellor about dates, fees and whether this programme fits where you are now. Visit our Akurdi campus or book a free live demo."}
                </p>

                <div className="mt-6 flex flex-wrap lg:flex-nowrap items-center gap-2.5">
                  <a
                    href="#enquire"
                    className="cta-gradient inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[14px] font-bold shadow-[0_14px_34px_rgba(255,255,255,0.2)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Calendar className="h-4 w-4 text-[#534C9F]" />
                    {brochure ? "Enquire About This Batch" : "Book A Free Demo"}
                  </a>
                  <a
                    href="tel:+919960820303"
                    className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-5 py-3 text-[14px] font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                  >
                    +91 99608 20303
                  </a>
                  <a
                    href="mailto:education@mindlyftai.com"
                    className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-3 text-[14px] font-bold text-slate-200 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
                  >
                    education@mindlyftai.com
                  </a>
                </div>
              </div>

              <div className="group rounded-[26px] border border-white/15 bg-[#121033]/80 p-3 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md">
                <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] sm:h-[310px]">
                  <Image
                    src="/images/course-campus.jpg"
                    alt={
                      brochure
                        ? "MindLyft AI course learning environment"
                        : "MindLyft AI Akurdi campus classroom"
                    }
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09081B]/90 via-[#09081B]/25 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09081B]/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      {brochure ? "MindLyft AI Course" : "Akurdi Campus · Pune"}
                    </span>
                    <span className="text-xs font-semibold text-sky-300">
                      {brochure ? "Upcoming Batch" : "In-Person & Hybrid"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          {hasFaqs && (
            <FAQSection
              id="faq"
              dataSpy
              items={program.faqs}
              style={{ padding: "64px 24px" }}
            />
          )}
        </div>
      )}
    </SiteLayout>
  );
}
