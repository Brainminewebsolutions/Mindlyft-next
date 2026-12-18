import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StudentDashboard, {
  type StudentSection,
} from "@/components/student/StudentDashboard";

const STUDENT_SECTIONS = new Set([
  "courses",
  "workshops",
  "webinars",
  "profile",
]);

export function generateStaticParams() {
  return [...STUDENT_SECTIONS].map((section) => ({ section }));
}

function isStudentSection(section: string): section is StudentSection {
  return STUDENT_SECTIONS.has(section);
}

export const metadata: Metadata = {
  title: "Student Dashboard | MindLyft AI",
  description: "Manage your MindLyft AI learning account.",
  robots: { index: false, follow: false },
};

export default async function StudentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isStudentSection(section)) notFound();

  return <StudentDashboard section={section} />;
}
