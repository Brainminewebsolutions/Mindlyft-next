import type { Metadata } from "next";
import InnovationClient from "@/components/solutions/InnovationClient";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Innovation & AI Products | MindLyft AI",
  description:
    "AI products built to solve real business challenges — Cloud Architecture, Cybersecurity, Automation, SentixAI, DocuMind AI, HireGenius AI, Prep Smart AI, and OptiCore AI.",
  path: "/innovation",
  canonical: "/innovation",
});

export default function InnovationPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Innovation", path: "/innovation" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <InnovationClient />
    </>
  );
}
