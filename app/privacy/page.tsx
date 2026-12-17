import type { Metadata } from "next";
import LegalPageClient from "@/components/legal/LegalPageClient";
import { PRIVACY_PAGE_CONTENT } from "@/content/legalData";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | MindLyft AI",
  description:
    "Privacy Policy for MindLyft AI detailing how personal information is collected, used, protected, and your rights under Indian law, GDPR, and CCPA.",
  path: "/privacy",
  canonical: "/privacy",
});

export default function PrivacyPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LegalPageClient content={PRIVACY_PAGE_CONTENT} />
    </>
  );
}
