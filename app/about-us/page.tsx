import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us | MindLyft AI — AI Education & Solutions in Pune",
  description:
    "Discover MindLyft AI's story, vision, mission, IIT Kanpur C3iHub cybersecurity programmes, Kalam Centre partnership, and expert faculty team.",
  path: "/about-us",
  canonical: "/about-us",
});

export default function AboutUsPage() {
  return <AboutClient />;
}
