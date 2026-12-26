import type { Metadata } from "next";
import CyberSecurityCategoryClient from "@/components/course/CyberSecurityCategoryClient";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

const PAGE_PATH = "/course-categories/ai-in-cyber-security-1";

export const metadata: Metadata = createPageMetadata({
  title:
    "AI-Powered Cybersecurity Professional Certification Program | MindLyft AI & C3iHub IIT Kanpur",
  description:
    "AI-Powered Cybersecurity Professional Certification Program and Capsule Courses offered by MindLyft AI and C3iHub, IIT Kanpur, from 75-hour Technical & Non-Technical tracks to 100-hour Hybrid Learning.",
  path: PAGE_PATH,
  canonical: PAGE_PATH,
});

export default function CyberSecurityCategoryPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "AI in Cyber Security", path: PAGE_PATH },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CyberSecurityCategoryClient />
    </>
  );
}
