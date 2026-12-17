import type { Metadata } from "next";
import IitKanpurClient from "@/components/academy/IitKanpurClient";
import { IIT_FAQS } from "@/content/iitKanpurData";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "IIT Kanpur Cyber Security Course in Pune | C3iHub Certified",
  description:
    "Cyber security and AI programs in Pune delivered with C3iHub, IIT Kanpur. Five tracks from beginner to advanced, with a joint IIT Kanpur certification.",
  path: "/iit-kanpur-cyber-security-course",
  canonical: "/iit-kanpur-cyber-security-course",
});

export default function IitKanpurCyberSecurityPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Academy", path: "/academy" },
    {
      name: "IIT Kanpur Cyber Security Course",
      path: "/iit-kanpur-cyber-security-course",
    },
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: IIT_FAQS.map((faq) => ({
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
      <IitKanpurClient />
    </>
  );
}
