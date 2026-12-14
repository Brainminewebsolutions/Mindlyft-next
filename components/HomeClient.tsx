"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import CompaniesSection from "@/components/CompaniesSection";
import TrainingHubSection from "@/components/TrainingHubSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import ExperienceSection from "@/components/ExperienceSection";
import MentorsSection from "@/components/MentorsSection";
import Footer from "@/components/Footer";
import ActionModal, { ModalKind } from "@/components/ActionModal";

export default function HomeClient() {
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(
    undefined
  );

  const openCounselling = (context?: string) => {
    setModalContext(context);
    setModalKind("counselling");
  };

  const openSyllabus = () => {
    setModalContext(undefined);
    setModalKind("syllabus");
  };

  const openSignIn = () => {
    setModalContext(undefined);
    setModalKind("signin");
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-hidden">
      <Navbar onOpenSignIn={openSignIn} />

      <main>
        <HeroSection
          onBookCounselling={() => openCounselling()}
          onDownloadSyllabus={openSyllabus}
        />

        {/* Continuous Ice-Blue to Lavender Atmospheric Canvas Matching Figma PDF */}
        <div
          className="relative"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #E1F2FF 4%, #CBE8FD 18%, #DDECFF 45%, #E3E7FF 72%, #EBE8FF 96%, #ECEBFF 100%)",
          }}
        >
          <CoursesSection onBookCounselling={openCounselling} />
          <CompaniesSection />
          <TrainingHubSection />
        </div>

        <TestimonialsSection />
        <WorkshopsSection />
        <ExperienceSection />
        <MentorsSection />
      </main>

      <Footer onOpenSignIn={openSignIn} />

      <ActionModal
        kind={modalKind}
        contextLabel={modalContext}
        onClose={() => setModalKind(null)}
      />
    </div>
  );
}
