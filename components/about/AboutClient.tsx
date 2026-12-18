"use client";

import React from "react";
import SiteLayout from "@/components/SiteLayout";
import AboutHero from "@/components/about/AboutHero";
import AboutStoryTimeline from "@/components/about/AboutStoryTimeline";
import AboutVisionValues from "@/components/about/AboutVisionValues";
import AboutExpertisePartners from "@/components/about/AboutExpertisePartners";
import AboutChairmanAndTeam from "@/components/about/AboutChairmanAndTeam";

export default function AboutClient() {
  return (
    <SiteLayout>
      {({ openCounselling }) => (
        <div className="bg-[#F8F7FB] text-[#312D63]">
          <AboutHero
            onBookCounselling={() => openCounselling("About MindLyft AI")}
          />
          <AboutStoryTimeline />
          <AboutVisionValues />
          <AboutExpertisePartners />
          <AboutChairmanAndTeam
            onBookCounselling={() => openCounselling("Akurdi Campus Visit")}
          />
        </div>
      )}
    </SiteLayout>
  );
}
