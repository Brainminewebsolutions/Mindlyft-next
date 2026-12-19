import type { Metadata } from "next";
import { Suspense } from "react";
import ThankYouClient from "@/components/ThankYouClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Thank You | MindLyft AI",
  description:
    "Thank you for contacting MindLyft AI. Our admissions & counselling team will reach out shortly.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121033]" />}>
      <ThankYouClient />
    </Suspense>
  );
}
