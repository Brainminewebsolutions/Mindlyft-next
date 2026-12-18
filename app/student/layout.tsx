import type { ReactNode } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import StudentAccountMenu from "@/components/auth/StudentAccountMenu";
import { getCurrentStudent } from "@/lib/studentSession";

async function AuthenticatedStudentArea({ children }: { children: ReactNode }) {
  const student = await getCurrentStudent();
  if (!student) redirect("/login?next=%2Fstudent%2Fcourses");

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F8F7FB] text-[#312D63]">
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="h-[74px] border-b border-[#E7E4F6] bg-white"
          />
        }
      >
        <Navbar accountMenu={<StudentAccountMenu name={student.name} />} />
      </Suspense>
      {children}
    </div>
  );
}

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="min-h-screen bg-[#F8F7FB]"
        />
      }
    >
      <AuthenticatedStudentArea>{children}</AuthenticatedStudentArea>
    </Suspense>
  );
}
