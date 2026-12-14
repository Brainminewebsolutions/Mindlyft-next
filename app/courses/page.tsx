import type { Metadata } from "next";
import CourseClient from "@/components/course/CourseClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Agentic AI, LLMs & Generative AI Course in Pune | MindLyft AI Akurdi",
  description:
    "120-hour live, PhD-led Agentic AI, LLMs, RAG, LangChain, LangGraph and Fine-Tuning certification at MindLyft AI's Akurdi campus in Pune.",
  path: "/courses",
  canonical: "/courses",
});

export default function CoursesPage() {
  return <CourseClient />;
}
