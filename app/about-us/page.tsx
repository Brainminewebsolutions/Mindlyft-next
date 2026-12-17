import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us & Our Journey | MindLyft AI — Pune",
  description:
    "Discover MindLyft AI's story, journey, impact metrics, vision, mission, IIT Kanpur C3iHub cybersecurity faculty, leadership chaired by Mr. Srijan Pal Singh, and Akurdi Pune campus.",
  path: "/about-us",
  canonical: "/about-us",
});

export default function AboutUsPage() {
  return <AboutClient />;
}
