"use client";

import React, { useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import ProgramHeroSection from "@/components/course/ProgramHeroSection";
import ProgramOutcomesAndBuilders from "@/components/course/ProgramOutcomesAndBuilders";
import ProgramCurriculumAndTech from "@/components/course/ProgramCurriculumAndTech";
import ProgramFeesWhyInstructor from "@/components/course/ProgramFeesWhyInstructor";
import type { CourseProgramData } from "@/content/programsData";

interface ProgramDetailClientProps {
  program: CourseProgramData;
}

export default function ProgramDetailClient({
  program,
}: ProgramDetailClientProps) {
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
          <ProgramHeroSection
            program={program}
            selectedBatch={selectedBatch}
            onChangeBatch={setSelectedBatch}
            highlightFormKey={highlightFormKey}
            onDownloadSyllabus={openSyllabus}
            onOpenCounselling={openCounselling}
          />
          <ProgramOutcomesAndBuilders program={program} />
          <ProgramCurriculumAndTech
            program={program}
            onDownloadSyllabus={openSyllabus}
          />
          <ProgramFeesWhyInstructor
            program={program}
            selectedBatch={selectedBatch}
            onReserveBatch={handleReserveBatch}
            onOpenCounselling={openCounselling}
          />
        </>
      )}
    </SiteLayout>
  );
}
