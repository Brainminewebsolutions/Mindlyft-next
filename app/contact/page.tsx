import type { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";
import { createPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us | MindLyft AI — Akurdi, Pune",
  description:
    "Have questions about admissions, courses, fees, or demo classes? Contact MindLyft AI at our Akurdi, Pimpri-Chinchwad, Pune center or reach us by phone and email.",
  path: "/contact",
  canonical: "/contact",
});

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
