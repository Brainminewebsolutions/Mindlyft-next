"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import {
  INTERNSHIP_HOME_STRUCTURE_ROWS,
  INTERNSHIP_KALAM_NOTE,
  INTERNSHIP_PARTNERS,
} from "@/content/indiaRussiaInternshipData";

export default function IndiaRussiaInternshipSection({
  onBookCounselling,
}: {
  onBookCounselling: (courseTitle?: string) => void;
}) {
  return (
    <section
      id="india-russia-internship"
      className="relative py-12 sm:py-16"
      aria-labelledby="india-russia-heading"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#D6D2F0] bg-[#EFEBF9]/75 p-6 sm:p-10 shadow-[0_18px_48px_rgba(49,45,99,0.08)]">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center gap-4 rounded-2xl border border-[#D6D2F0] bg-white px-5 py-2.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div className="relative h-12 w-32 shrink-0">
                <Image
                  src="/images/kalam-centre-logo.png"
                  alt="Kalam Centre"
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
              <span className="h-7 w-[1px] bg-[#D6D2F0]" aria-hidden="true" />
              <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#534C9F]">
                IN COLLABORATION WITH KALAM CENTRE
              </span>
            </div>

            <h2
              id="india-russia-heading"
              className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#312D63]"
            >
              India × Russia{" "}
              <span className="text-[#534C9F]">International Internship</span>{" "}
              Programme
            </h2>
            <p className="mt-3 max-w-[660px] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#312D63]/80">
              A 2-month, 60-hour programme with Russian industry partners.
            </p>
          </div>

          {/* Two-Box Layout */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Box 1: Programme Structure */}
            <div className="lg:col-span-5 rounded-[20px] border border-[#D6D2F0] bg-white p-6 shadow-sm">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                PROGRAMME STRUCTURE
              </p>
              <ul className="mt-4 divide-y divide-[#EAE7F8]">
                {INTERNSHIP_HOME_STRUCTURE_ROWS.map((row) => (
                  <li
                    key={row.label}
                    className={`flex items-center justify-between py-3 text-[14.5px] ${
                      row.isTotal
                        ? "font-extrabold text-[#312D63]"
                        : "font-medium text-[#312D63]/85"
                    }`}
                  >
                    <span>{row.label}</span>
                    <span
                      className={
                        row.isTotal
                          ? "font-extrabold text-[#534C9F]"
                          : "font-bold text-[#312D63]"
                      }
                    >
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 2: International Industry Partners */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-[20px] border border-[#D6D2F0] bg-white p-6 shadow-sm">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#534C9F]">
                  INTERNATIONAL INDUSTRY PARTNERS
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {INTERNSHIP_PARTNERS.map((partner) => (
                    <div
                      key={partner.id}
                      className={`flex h-20 items-center justify-center overflow-hidden rounded-xl border px-2.5 py-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                        partner.darkBg
                          ? "border-[#1B1740] bg-[#161333] hover:border-[#534C9F]"
                          : "border-[#EAE7F8] bg-[#F8F7FB] hover:border-[#534C9F]/45"
                      }`}
                    >
                      {partner.secondaryLogo ? (
                        <div className="flex h-full w-full min-w-0 items-center justify-center gap-1.5">
                          <div className="relative h-9 w-9 shrink-0">
                            <Image
                              src={partner.logo}
                              alt={partner.name}
                              fill
                              sizes="36px"
                              className="object-contain"
                            />
                          </div>
                          <div className="relative h-9 min-w-0 flex-1">
                            <Image
                              src={partner.secondaryLogo}
                              alt={partner.subtitle}
                              fill
                              sizes="84px"
                              className="object-contain"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-12 w-full">
                          <Image
                            src={partner.logo}
                            alt={partner.name}
                            fill
                            sizes="140px"
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-[#EAE7F8] pt-3.5 text-[13.5px] leading-relaxed text-[#312D63]/80">
                {INTERNSHIP_KALAM_NOTE}
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/india-russia-internship"
              className="inline-flex items-center gap-2 rounded-full bg-[#312D63] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#534C9F]"
            >
              <span>Explore Programme</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                onBookCounselling("India × Russia International Internship Programme")
              }
              className="inline-flex items-center gap-2 rounded-full border border-[#D6D2F0] bg-white px-6 py-3 text-sm font-semibold text-[#312D63] transition-colors hover:border-[#534C9F] hover:text-[#534C9F] cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#534C9F]" />
              <span>Book Free Counselling</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
