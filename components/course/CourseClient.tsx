"use client";

import React, { useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import CourseHeroSection from "@/components/course/CourseHeroSection";
import CourseMarketAndBuilders from "@/components/course/CourseMarketAndBuilders";
import CourseModulesAndTech from "@/components/course/CourseModulesAndTech";
import CourseBottomSections from "@/components/course/CourseBottomSections";

export default function CourseClient() {
  const [selectedBatch, setSelectedBatch] = useState("");
  const [highlightFormKey, setHighlightFormKey] = useState(0);

  const handleReserveBatch = (batchName: string) => {
    setSelectedBatch(batchName);
    setHighlightFormKey((k) => k + 1);
    document.getElementById("demo-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    const nameInput = document.getElementById("demo-full-name");
    setTimeout(() => nameInput?.focus(), 400);
  };

  return (
    <SiteLayout>
      {({ openCounselling, openSyllabus }) => (
        <>
          <CourseHeroSection
            selectedBatch={selectedBatch}
            onChangeBatch={setSelectedBatch}
            highlightFormKey={highlightFormKey}
            onDownloadSyllabus={openSyllabus}
          />
          <CourseMarketAndBuilders />
          <CourseModulesAndTech onDownloadSyllabus={openSyllabus} />
          <CourseBottomSections
            selectedBatch={selectedBatch}
            onReserveBatch={handleReserveBatch}
            onOpenCounselling={openCounselling}
          />
        </>
      )}
    </SiteLayout>
  );
}
