import type { Metadata } from "next";
import CdacProgramsClient from "@/components/academy/CdacProgramsClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "C-DAC ACTS Programs | MindLyft AI Academy",
  description:
    "Explore MindLyft AI and C-DAC ACTS Advanced Certification programs in Data Analytics with AI, Cloud Computing AWS Core, Agentic AI & Intelligent Automation, and Deep Learning.",
  path: "/c-dac-acts-programs",
  canonical: "/c-dac-acts-programs",
});

export default function CdacActsProgramsPage() {
  return <CdacProgramsClient />;
}
