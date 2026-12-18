"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionModal, { ModalKind } from "@/components/ActionModal";

export interface SiteModalActions {
  openCounselling: (context?: string) => void;
  openSyllabus: () => void;
  openSignIn: () => void;
}

interface SiteLayoutProps {
  children: (actions: SiteModalActions) => React.ReactNode;
}

/**
 * Shared client chrome wrapping Navbar, ActionModal, and Footer consistently across routes.
 */
export default function SiteLayout({ children }: SiteLayoutProps) {
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  const actions: SiteModalActions = {
    openCounselling: (context?: string) => {
      setModalContext(context);
      setModalKind("counselling");
    },
    openSyllabus: () => {
      setModalContext(undefined);
      setModalKind("syllabus");
    },
    openSignIn: () => {
      setModalContext(undefined);
      setModalKind("signin");
    },
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-white text-slate-900 overflow-x-clip">
        <Navbar onOpenSignIn={actions.openSignIn} />
        <main>{children(actions)}</main>
        <Footer onOpenSignIn={actions.openSignIn} />
        <ActionModal
          kind={modalKind}
          contextLabel={modalContext}
          onClose={() => setModalKind(null)}
        />
        <a
          href="https://wa.me/919960820303"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with MindLyft AI on WhatsApp"
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            className="h-7 w-7"
          >
            <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.294.602 4.534 1.744 6.508L3 29l6.654-1.718A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.168 29 16.004 29 8.832 23.176 3 16.004 3Zm0 23.62c-1.997 0-3.954-.536-5.662-1.55l-.406-.241-3.948 1.02 1.053-3.848-.264-.42a10.576 10.576 0 0 1-1.619-5.637c0-5.855 4.763-10.618 10.618-10.618 5.855 0 10.618 4.763 10.618 10.618 0 5.855-4.763 10.618-10.618 10.618Zm5.822-7.947c-.319-.16-1.888-.932-2.181-1.038-.292-.106-.505-.16-.718.16-.213.319-.824 1.038-1.01 1.251-.186.213-.372.24-.691.08-.319-.16-1.347-.497-2.566-1.584-.948-.846-1.588-1.89-1.774-2.209-.186-.319-.02-.491.14-.65.144-.143.319-.372.479-.559.16-.186.213-.319.319-.532.106-.213.053-.399-.027-.559-.08-.16-.718-1.73-.984-2.369-.259-.622-.522-.538-.718-.548l-.612-.011c-.213 0-.559.08-.851.399-.292.319-1.117 1.091-1.117 2.66 0 1.57 1.143 3.087 1.303 3.3.16.213 2.25 3.436 5.451 4.818.762.329 1.356.525 1.82.672.765.243 1.461.209 2.011.127.614-.092 1.888-.772 2.154-1.517.266-.745.266-1.384.186-1.517-.08-.133-.292-.213-.611-.372Z" />
          </svg>
        </a>
      </div>
    </MotionConfig>
  );
}
