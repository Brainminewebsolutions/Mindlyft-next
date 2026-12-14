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
      {() => (
        <>
          <AboutHero />
          <AboutStoryTimeline />
          <AboutVisionValues />
          <AboutExpertisePartners />
          <AboutChairmanAndTeam />
        </>
      )}
    </SiteLayout>
  );
}
