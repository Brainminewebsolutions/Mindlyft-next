import type { Metadata } from "next";
import AcademyClient from "@/components/academy/AcademyClient";
import { ACADEMY_FAQS } from "@/content/academyData";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "MindLyft AI Academy | AI, Data Science & IIT Programs in Pune",
  description:
    "Structured programs in Artificial Intelligence, Data Science, Generative AI, and IIT Kanpur C3iHub tracks designed for professionals, freshers, and career switchers.",
  path: "/academy",
  canonical: "/academy",
});

export default function AcademyPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Academy", path: "/academy" },
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ACADEMY_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <AcademyClient />
    </>
  );
}
