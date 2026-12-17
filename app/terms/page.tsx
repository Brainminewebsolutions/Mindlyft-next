import type { Metadata } from "next";
import LegalPageClient from "@/components/legal/LegalPageClient";
import { TERMS_PAGE_CONTENT } from "@/content/legalData";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions | MindLyft AI",
  description:
    "Terms & Conditions for MindLyft AI covering acceptance of terms, use of services, intellectual property, payments & refunds, limitation of liability, and legal contact.",
  path: "/terms",
  canonical: "/terms",
});

export default function TermsPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalPageClient content={TERMS_PAGE_CONTENT} />
    </>
  );
}
