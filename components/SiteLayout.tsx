"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ActionModal, { ModalKind } from "@/components/ActionModal";

export interface SiteModalActions {
  openCounselling: (context?: string) => void;
  openSyllabus: (context?: string) => void;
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
    openSyllabus: (context?: string) => {
      setModalContext(context);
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
      </div>
    </MotionConfig>
  );
}
