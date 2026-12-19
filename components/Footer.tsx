"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, Phone } from "lucide-react";

interface FooterProps {
  onOpenSignIn?: () => void;
}

const WORDMARK_CHARS = Array.from("MindLyft AI");

function AnimatedFooterWordmark() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24 });
  const glowLeft = useTransform(smoothX, [0, 1], ["15%", "85%"]);
  const glowTop = useTransform(smoothY, [0, 1], ["25%", "75%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mt-8 sm:mt-10 flex justify-center overflow-visible py-2"
    >
      {/* Ambient Breathing Violet-Cyan Aura Behind Wordmark */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.38, 0.68, 0.38], scale: [0.96, 1.05, 0.96] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[140px] w-[72%] max-w-[680px] rounded-full blur-[54px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(139, 92, 246, 0.38) 0%, rgba(56, 189, 248, 0.35) 50%, rgba(158, 134, 247, 0.38) 100%)",
        }}
      />

      {/* Interactive Cursor Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ left: glowLeft, top: glowTop }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-[130px] w-[220px] rounded-full blur-[42px] opacity-60"
      >
        <div className="h-full w-full rounded-full bg-sky-400/35" />
      </motion.div>

      {/* Staggered Kinetic Wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="MindLyft AI"
        className="relative z-10 inline-flex max-w-full items-baseline justify-center whitespace-nowrap font-[family-name:var(--font-lora)] text-[clamp(1.75rem,7.8vw,7rem)] font-normal leading-[1.2] tracking-[-0.035em] select-none pb-2"
      >
        {WORDMARK_CHARS.map((char, idx) => {
          if (char === " ") {
            return (
              <span key={`space-${idx}`} className="w-[0.28em]" aria-hidden="true">
                {" "}
              </span>
            );
          }

          return (
            <motion.span
              key={`char-${idx}`}
              initial={{ opacity: 0, y: 22, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  delay: idx * 0.14,
                  ease: "easeInOut",
                }}
                whileHover={{
                  y: -11,
                  scale: 1.09,
                  transition: { type: "spring", stiffness: 360, damping: 18 },
                }}
                className="hero-gradient-text inline-block bg-clip-text text-transparent cursor-default pb-[0.18em]"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #A78BFA 0%, #818CF8 25%, #38BDF8 52%, #E0E7FF 74%, #9E86F7 100%)",
                  backgroundSize: "260% 100%",
                  animationDelay: `${-idx * 0.32}s`,
                }}
              >
                {char}
              </motion.span>
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Footer({ onOpenSignIn }: FooterProps) {
  void onOpenSignIn;
  return (
    <footer
      id="contact"
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #161333 0%, #24204E 52%, #312D63 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[60px] pt-12 sm:pt-14 pb-12 sm:pb-16">
        {/* 4-Column Top Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo + Address + Socials */}
          <div className="lg:col-span-4">
            <div className="flex h-[68px] items-center gap-2">
              <Image
                src="/images/mindlyft-emblem.png"
                alt=""
                aria-hidden="true"
                width={58}
                height={58}
                className="h-[54px] w-[54px] object-contain"
              />
              <span className="font-[family-name:var(--font-lora)] text-[29px] font-semibold tracking-[-0.03em] text-white">
                MindLyft AI
              </span>
            </div>

            <address className="mt-6 max-w-[325px] not-italic text-[15.5px] leading-[1.55] text-white/90">
              2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road,
              Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035
            </address>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-5 text-white">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/mindlyftaiofficial"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              {/* X */}
              <a
                href="https://x.com/MindlyftAI"
                aria-label="X"
                target="_blank"
                rel="noreferrer"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/mindlyft_ai_official"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/mindlyftai"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div className="lg:col-span-2 lg:pl-4">
            <h3 className="text-[19px] font-bold tracking-wide text-white uppercase">
              QUICK LINKS
            </h3>
            <ul className="mt-5 space-y-2.5 text-[18px] text-white/90">
              <li>
                <Link href="/about-us" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  About
                </Link>
              </li>
              <li>
                <Link href="/academy" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  Academy
                </Link>
              </li>
              <li>
                <Link href="/courses" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/iit-kanpur-cyber-security-course" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  IIT Programs
                </Link>
              </li>
              <li>
                <Link href="/ai-it-solutions" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  AI &amp; IT Solutions
                </Link>
              </li>
              <li>
                <Link href="/innovation" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  Innovation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="inline-block hover:translate-x-1 hover:text-[#E7E4F6] transition-all">
                  AI Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: TERMS & CONDITIONS */}
          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="text-[19px] font-bold tracking-wide text-white uppercase">
              TERMS &amp; CONDITIONS
            </h3>
            <ul className="mt-5 space-y-2.5 text-[18px] text-white/90">
              <li>
                <Link href="/terms" className="hover:text-[#99C0FF] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#99C0FF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms#refunds" className="hover:text-[#99C0FF] transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/terms#ip" className="hover:text-[#99C0FF] transition-colors">
                  Intellectual Property
                </Link>
              </li>
              <li>
                <Link href="/terms#contact" className="hover:text-[#99C0FF] transition-colors">
                  Legal Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT */}
          <div className="lg:col-span-3">
            <h3 className="text-[19px] font-bold tracking-wide text-white uppercase">
              CONTACT
            </h3>
            <div className="mt-5 space-y-3.5 text-[17.5px] text-white/90">
              <a
                href="mailto:info@mindlyftai.com"
                className="flex items-center gap-3 hover:text-[#99C0FF] transition-colors"
              >
                <Mail className="h-5 w-5 shrink-0 text-white/85" />
                <span>info@mindlyftai.com</span>
              </a>
              <a
                href="tel:+919960820303"
                className="flex items-center gap-3 hover:text-[#99C0FF] transition-colors"
              >
                <Phone className="h-5 w-5 shrink-0 text-white/85" />
                <span>+91 9960820303</span>
              </a>
              <p className="pt-2 text-[15.5px] leading-[1.48] text-white/85 max-w-[270px]">
                Empowering careers through AI-powered education and cutting-edge
                technology solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-[16px] sm:text-[18px] text-white/90">
            © 2026 MindLyft AI. All rights reserved.
          </p>
        </div>

        {/* Oversized Animated Serif Brand Wordmark at Footer Bottom */}
        <AnimatedFooterWordmark />
      </div>

      {/* Floating WhatsApp CTA across all pages */}
      <a
        href="https://wa.me/919960820303"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MindLyft AI on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="h-7 w-7"
        >
          <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.294.602 4.534 1.744 6.508L3 29l6.654-1.718A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.168 29 16.004 29 8.832 23.176 3 16.004 3Zm0 23.62c-1.997 0-3.954-.536-5.662-1.55l-.406-.241-3.948 1.02 1.053-3.848-.264-.42a10.576 10.576 0 0 1-1.619-5.637c0-5.855 4.763-10.618 10.618-10.618 5.855 0 10.618 4.763 10.618 10.618 0 5.855-4.763 10.618-10.618 10.618Zm5.822-7.947c-.319-.16-1.888-.932-2.181-1.038-.292-.106-.505-.16-.718.16-.213.319-.824 1.038-1.01 1.251-.186.213-.372.24-.691.08-.319-.16-1.347-.497-2.566-1.584-.948-.846-1.588-1.89-1.774-2.209-.186-.319-.02-.491.14-.65.144-.143.319-.372.479-.559.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.559-.08-.16-.718-1.73-.984-2.369-.259-.622-.522-.538-.718-.548l-.612-.011c-.213 0-.559.08-.851.399-.292.319-1.117 1.091-1.117 2.66 0 1.57 1.143 3.087 1.303 3.3.16.213 2.25 3.436 5.451 4.818.762.329 1.356.525 1.82.672.765.243 1.461.209 2.011.127.614-.092 1.888-.772 2.154-1.517.266-.745.266-1.384.186-1.517-.08-.133-.292-.213-.611-.372Z" />
        </svg>
      </a>
    </footer>
  );
}
