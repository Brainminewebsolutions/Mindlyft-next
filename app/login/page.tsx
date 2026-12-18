import type { Metadata } from "next";
import { Suspense } from "react";
import StudentAuthPage from "@/components/auth/StudentAuthPage";

export const metadata: Metadata = {
  title: "Sign In | MindLyft AI",
  description: "Sign in to your MindLyft AI student account.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F7FB]" />}>
      <StudentAuthPage mode="login" />
    </Suspense>
  );
}
