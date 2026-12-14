import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "MindLyft AI | Learn AI by Building It. Launch a Career That Lasts.",
  description:
    "Master Data Analytics, Generative AI, Agentic AI & Cybersecurity through hands-on projects, expert mentorship, and IIT Kanpur's C3iHub joint certification in Akurdi, Pune.",
  path: "/",
  canonical: "/",
});

export default function HomePage() {
  return <HomeClient />;
}
