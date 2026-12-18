"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  LogOut,
  Video,
} from "lucide-react";
import { signOutStudent } from "@/lib/studentAuth";

const ACCOUNT_LINKS = [
  { label: "My Courses", href: "/student/courses", icon: BookOpen },
  { label: "Workshops", href: "/student/workshops", icon: CalendarDays },
  { label: "Webinars", href: "/student/webinars", icon: Video },
  { label: "Profile", href: "/student/profile", icon: CircleUserRound },
];

export default function StudentAccountMenu({ name }: { name: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "S";

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    setError("");
    try {
      await signOutStudent();
      router.replace("/login");
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "We couldn't sign you out. Please try again."
      );
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open student account menu"
        onClick={() => {
          setOpen((value) => !value);
          setError("");
        }}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E6E3F2] bg-white py-1 pl-1 pr-2 text-sm font-semibold text-[#302D61] shadow-[0_3px_12px_rgba(49,45,99,0.08)] transition hover:border-[#C8C3EE] hover:shadow-[0_5px_18px_rgba(49,45,99,0.12)] sm:h-12 sm:gap-2.5 sm:pl-1.5 sm:pr-3"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#4F6BFF] text-xs font-bold text-white shadow-sm sm:h-9 sm:w-9">
          {initials}
        </span>
        <span className="hidden max-w-28 truncate sm:inline">{name}</span>
        <ChevronDown
          className={`h-4 w-4 text-[#7D789B] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Student account"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(19rem,calc(100vw-1.5rem))] overflow-hidden rounded-[22px] border border-[#EAE8F3] bg-white shadow-[0_18px_50px_rgba(35,31,76,0.16)]"
        >
          <div className="flex items-center gap-3 border-b border-[#ECEAF4] bg-gradient-to-br from-[#F4F1FF] to-[#F5F8FF] px-4 py-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#4F6BFF] text-base font-bold text-white shadow-[0_5px_14px_rgba(91,66,232,0.24)]">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#27234E]">{name}</p>
              <span className="mt-1 inline-flex rounded-full bg-[#ECE6FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7044D8]">
                Learner
              </span>
            </div>
          </div>

          <nav className="space-y-1 p-2" aria-label="Student dashboard">
            {ACCOUNT_LINKS.map(({ label, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#F0ECFF] text-[#5D36B8]"
                      : "text-[#51516B] hover:bg-[#F5F4F9]"
                  }`}
                >
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      active ? "text-[#7746E8]" : "text-[#8D91A5]"
                    }`}
                  />
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[#ECEAF4] p-2">
            {error && (
              <p className="mb-2 rounded-lg bg-rose-50 px-3 py-2 text-xs leading-5 text-rose-700" role="alert">
                {error}
              </p>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-wait disabled:opacity-60"
            >
              <LogOut className="h-[17px] w-[17px]" />
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
