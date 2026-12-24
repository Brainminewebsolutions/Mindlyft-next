"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import type { ModalKind } from "@/components/ActionModal";

const CoursesSection = dynamic(() => import("@/components/CoursesSection"));
const CdacCoursesHighlight = dynamic(() => import("@/components/CdacCoursesHighlight"));
const IitKanpurCoursesHighlight = dynamic(() => import("@/components/IitKanpurCoursesHighlight"));
const IndiaRussiaInternshipSection = dynamic(() => import("@/components/IndiaRussiaInternshipSection"));
const CompaniesSection = dynamic(() => import("@/components/CompaniesSection"));
const TrainingHubSection = dynamic(() => import("@/components/TrainingHubSection"));
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"));
const WorkshopsSection = dynamic(() => import("@/components/WorkshopsSection"));
const HomeEnquiryPopup = dynamic(() => import("@/components/HomeEnquiryPopup"), { ssr: false });
const ExperienceSection = dynamic(() => import("@/components/ExperienceSection"));
const MentorsSection = dynamic(() => import("@/components/MentorsSection"));
const Footer = dynamic(() => import("@/components/Footer"));
const ActionModal = dynamic(() => import("@/components/ActionModal"), { ssr: false });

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
    <div className="min-h-screen w-full bg-[#F8F7FB] text-[#312D63] overflow-x-clip">
      <Navbar onOpenSignIn={openSignIn} />

      <main>
        <HeroSection
          onBookCounselling={() => openCounselling()}
          onDownloadSyllabus={openSyllabus}
        />

        {/* Continuous #F8F7FB to #E7E4F6 Atmospheric Canvas */}
        <div
          className="relative"
          style={{
            background:
              "linear-gradient(180deg, #F8F7FB 0%, #EFEBF9 12%, #E7E4F6 36%, #EFEBF9 70%, #E7E4F6 92%, #F8F7FB 100%)",
          }}
        >
          <CoursesSection onBookCounselling={openCounselling} />
          <CdacCoursesHighlight onBookCounselling={openCounselling} />
          <IitKanpurCoursesHighlight onBookCounselling={openCounselling} />
          <IndiaRussiaInternshipSection onBookCounselling={openCounselling} />
          <CompaniesSection />
          <TrainingHubSection />
        </div>

        <TestimonialsSection />
        <WorkshopsSection />
        <HomeEnquiryPopup />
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
