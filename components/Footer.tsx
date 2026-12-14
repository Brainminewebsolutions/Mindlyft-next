"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

interface FooterProps {
  onOpenSignIn: () => void;
}

export default function Footer({ onOpenSignIn }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #070709 0%, #090612 56%, #221042 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[60px] pt-16 sm:pt-20 pb-10">
        {/* 4-Column Top Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo + Address + Socials */}
          <div className="lg:col-span-4">
            <div className="relative w-[213px] h-[68px]">
              <Image
                src="/images/logo-footer.png"
                alt="MindLyft AI"
                width={213}
                height={71}
                className="h-full w-auto object-contain object-left"
              />
            </div>

            <address className="mt-6 max-w-[325px] not-italic text-[15.5px] leading-[1.55] text-white/90">
              2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road,
              Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035
            </address>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-5 text-white">
              {/* Facebook */}
              <a
                href="#contact"
                aria-label="Facebook"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              {/* X */}
              <a
                href="#contact"
                aria-label="X"
                className="transition-transform hover:scale-110 hover:text-[#99C0FF]"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#contact"
                aria-label="Instagram"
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
                href="#contact"
                aria-label="LinkedIn"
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
                <Link href="/about-us" className="hover:text-[#99C0FF] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-[#99C0FF] transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/#workshops" className="hover:text-[#99C0FF] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/#training-hub" className="hover:text-[#99C0FF] transition-colors">
                  Newsletter
                </Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="hover:text-[#99C0FF] transition-colors cursor-pointer"
                >
                  Login
                </button>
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
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Intellectual Property
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#99C0FF] transition-colors">
                  Legal Contact
                </a>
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
                href="tel:+919975670303"
                className="flex items-center gap-3 hover:text-[#99C0FF] transition-colors"
              >
                <Phone className="h-5 w-5 shrink-0 text-white/85" />
                <span>+91 9975670303</span>
              </a>
              <p className="pt-2 text-[15.5px] leading-[1.48] text-white/85 max-w-[270px]">
                Empowering careers through AI-powered education and cutting-edge
                technology solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="mt-16 border-t border-white/15 pt-7">
          <p className="text-[16px] sm:text-[18px] text-white/90">
            © 2026 MindLyft AI. All rights reserved.
          </p>
        </div>

        {/* Oversized Serif Brand Wordmark at Footer Bottom */}
        <div className="mt-10 sm:mt-12 text-center">
          <span
            className="inline-block font-[family-name:var(--font-lora)] text-[56px] sm:text-[88px] lg:text-[112px] font-normal leading-none tracking-[-0.01em] bg-clip-text text-transparent select-none"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #8F80EC 0%, #6A88F8 50%, #9E86F7 100%)",
            }}
          >
            MindLyft AI
          </span>
        </div>
      </div>
    </footer>
  );
}
