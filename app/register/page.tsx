import type { Metadata } from "next";
import { Suspense } from "react";
import StudentAuthPage from "@/components/auth/StudentAuthPage";

export const metadata: Metadata = {
  title: "Create Student Account | MindLyft AI",
  description: "Register for a free MindLyft AI student account.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F7FB]" />}>
      <StudentAuthPage mode="register" />
    </Suspense>
  );
}
