import type { Metadata } from "next";
import AiItSolutionsClient from "@/components/solutions/AiItSolutionsClient";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "AI & IT Solutions | MindLyft AI",
  description:
    "Discover MindLyft AI's services and solutions across AI & Advanced Intelligence, Data & Analytics, Software Engineering, Process Automation, and Cybersecurity.",
  path: "/ai-it-solutions",
  canonical: "/ai-it-solutions",
});

export default function AiItSolutionsPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "AI & IT Solutions", path: "/ai-it-solutions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiItSolutionsClient />
    </>
  );
}
