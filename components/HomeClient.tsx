"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import CdacCoursesHighlight from "@/components/CdacCoursesHighlight";
import IitKanpurCoursesHighlight from "@/components/IitKanpurCoursesHighlight";
import CompaniesSection from "@/components/CompaniesSection";
import TrainingHubSection from "@/components/TrainingHubSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import HomeEnquiryPopup from "@/components/HomeEnquiryPopup";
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
