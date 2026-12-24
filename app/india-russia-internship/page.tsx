import type { Metadata } from "next";
import IndiaRussiaInternshipClient from "@/components/academy/IndiaRussiaInternshipClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "India × Russia International Internship Programme | MindLyft AI",
  description:
    "A 2-month, 60-hour live online India × Russia International Internship Programme with Russian industry partners, in collaboration with Kalam Centre.",
  path: "/india-russia-internship",
  canonical: "/india-russia-internship",
});

export default function IndiaRussiaInternshipPage() {
  return <IndiaRussiaInternshipClient />;
}
