import type { Metadata } from "next";
import WorkshopsMainClient from "@/components/workshops/WorkshopsMainClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Free AI Workshops in Pune | MindLyft AI",
  description:
    "Join free hands-on AI workshops in Akurdi, Pune and online. Learn Prompt Engineering, Python Using AI, Data Analytics, LLMs, and RAG from MindLyft AI faculty.",
  path: "/ai-workshops",
  canonical: "/ai-workshops",
});

export default function AiWorkshopsPage() {
  return <WorkshopsMainClient />;
}
