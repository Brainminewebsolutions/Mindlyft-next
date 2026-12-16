import type { Metadata } from "next";
import AllCoursesCatalogClient from "@/components/course/AllCoursesCatalogClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "AI Courses in Pune — IIT Kanpur-Backed Certification Programs | MindLyft AI",
  description:
    "AI certification courses in Pune spanning beginner foundations to advanced Agentic AI, Machine Learning, Data Analytics, and Cybersecurity with C3iHub, IIT Kanpur.",
  path: "/courses",
  canonical: "/courses",
});

export default function CoursesPage() {
  return <AllCoursesCatalogClient />;
}
