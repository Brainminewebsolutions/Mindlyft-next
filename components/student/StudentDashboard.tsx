import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  Sparkles,
  Video,
} from "lucide-react";

export type StudentSection = "courses" | "workshops" | "webinars" | "profile";

const SECTION_CONTENT: Record<
  StudentSection,
  {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    actionLabel: string;
    actionHref: string;
    icon: typeof BookOpen;
    emptyIcon: typeof BookOpen;
  }
> = {
  courses: {
    title: "My Courses",
    subtitle: "No courses purchased yet",
    emptyTitle: "No courses yet",
    emptyDescription: "Browse the catalog and choose a course to get started.",
    actionLabel: "Explore courses",
    actionHref: "/courses",
    icon: BookOpen,
    emptyIcon: BookOpen,
  },
  workshops: {
    title: "My Workshops",
    subtitle: "Your registered workshops will appear here.",
    emptyTitle: "No workshops booked yet",
    emptyDescription:
      "Explore practical sessions and reserve a place in an upcoming workshop.",
    actionLabel: "Browse workshops",
    actionHref: "/ai-workshops",
    icon: CalendarDays,
    emptyIcon: CalendarDays,
  },
  webinars: {
    title: "My Webinars",
    subtitle: "Keep track of your upcoming and past webinars.",
    emptyTitle: "No webinars to show",
    emptyDescription:
      "There are no webinars linked to your account right now. Check back for upcoming sessions.",
    actionLabel: "Explore workshops",
    actionHref: "/ai-workshops",
    icon: Video,
    emptyIcon: Video,
  },
  profile: {
    title: "My Profile",
    subtitle: "Your learner account",
    emptyTitle: "Profile details aren't available yet",
    emptyDescription:
      "Your learner profile will appear here when account details are connected to this dashboard.",
    actionLabel: "Contact learner support",
    actionHref: "/contact",
    icon: CircleUserRound,
    emptyIcon: CircleUserRound,
  },
};

export default function StudentDashboard({
  section,
}: {
  section: StudentSection;
}) {
  const content = SECTION_CONTENT[section];
  const SectionIcon = content.icon;
  const EmptyIcon = content.emptyIcon;

  return (
    <main className="relative min-h-[calc(100vh-74px)] overflow-hidden bg-[#F8F7FB]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top_right,rgba(124,92,246,0.12),transparent_58%),radial-gradient(ellipse_at_top_left,rgba(86,139,255,0.08),transparent_52%)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-9 sm:px-8 sm:pt-12 lg:px-10 lg:pt-14">
        <div className="mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E7E2F8] bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6652B6] shadow-sm sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-[#8263E8]" />
              Learner dashboard
            </div>
            <h1 className="font-serif-brand text-[29px] font-bold leading-tight text-[#211E43] sm:text-[36px]">
              {content.title}
            </h1>
            <p className="mt-1.5 text-sm leading-6 text-[#74738C] sm:text-[15px]">
              {content.subtitle}
            </p>
          </div>

          {section !== "profile" && (
            <div className="flex items-center gap-2 self-start rounded-full border border-[#E9E7F1] bg-white/85 px-3.5 py-2 text-xs font-medium text-[#686982] shadow-sm sm:self-auto">
              <SectionIcon className="h-4 w-4 text-[#7963D8]" />
              <span>Welcome to your learning space</span>
            </div>
          )}
        </div>

        <section
          aria-labelledby="student-empty-title"
          className="flex min-h-[310px] flex-col items-center justify-center rounded-[24px] border border-[#E4E2EB] bg-white px-5 py-10 text-center shadow-[0_12px_35px_rgba(49,45,99,0.045)] sm:min-h-[350px] sm:px-8"
        >
          <span className="mb-5 flex h-[62px] w-[62px] items-center justify-center rounded-[20px] bg-[#F4F2FB] text-[#B5B3C2] ring-1 ring-[#ECEAF4] sm:h-[72px] sm:w-[72px]">
            <EmptyIcon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.8} />
          </span>
          <h2
            id="student-empty-title"
            className="font-serif-brand text-lg font-semibold text-[#29264C] sm:text-xl"
          >
            {content.emptyTitle}
          </h2>
          <p className="mt-2 max-w-[46ch] text-sm leading-6 text-[#77778D]">
            {content.emptyDescription}
          </p>
          <Link
            href={content.actionHref}
            className="group mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5B42E8] via-[#534CDB] to-[#3679F6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(83,76,219,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(83,76,219,0.27)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#534C9F]"
          >
            {content.actionLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </section>

        <p className="mt-5 text-center text-xs leading-5 text-[#9A99AA]">
          Need a hand?{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#6258DA] underline-offset-4 hover:underline"
          >
            Contact our team
          </Link>
        </p>
      </div>
    </main>
  );
}
