export interface CourseSyllabusInfo {
  url: string;
  filename: string;
  label: string;
}

const SYLLABI: Record<
  "agentic" | "cyberTech" | "cyberNonTech" | "cyberCert" | "portfolio",
  CourseSyllabusInfo
> = {
  agentic: {
    url: "/syllabi/agentic-ai-llm-generative-ai-systems-program.pdf",
    filename: "MindLyft-AI-Agentic-AI-LLM-Generative-AI-Syllabus.pdf",
    label: "Agentic AI, LLMs and Generative AI Systems Program",
  },
  cyberTech: {
    url: "/syllabi/ai-in-cybersecurity-technical-track.pdf",
    filename: "MindLyft-AI-Cybersecurity-Technical-Track-Syllabus.pdf",
    label: "AI in Cybersecurity – Technical Track (Tech Background)",
  },
  cyberNonTech: {
    url: "/syllabi/ai-in-cybersecurity-non-technical-track.pdf",
    filename: "MindLyft-AI-Cybersecurity-Non-Technical-Track-Syllabus.pdf",
    label: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
  },
  cyberCert: {
    url: "/syllabi/ai-powered-cybersecurity-professional-certification.pdf",
    filename: "MindLyft-AI-Powered-Cybersecurity-Certification-Syllabus.pdf",
    label: "AI-Powered Cybersecurity Professional Certification Program",
  },
  portfolio: {
    url: "/syllabi/mindlyft-complete-course-portfolio.pdf",
    filename: "MindLyft-AI-Complete-Course-Portfolio.pdf",
    label: "MindLyft AI Course Portfolio",
  },
};

/**
 * Resolves the course-specific syllabus PDF from a course title, slug, or current URL pathname.
 */
export function getCourseSyllabusPdf(
  courseTitleOrSlug?: string,
  pathname?: string
): CourseSyllabusInfo {
  const combined = `${courseTitleOrSlug ?? ""} ${pathname ?? ""}`.toLowerCase();

  if (combined.includes("advanced-certification") || combined.includes("c-dac")) {
    return SYLLABI.portfolio;
  }

  if (
    combined.includes("agentic") ||
    combined.includes("generative-ai-systems") ||
    combined.includes("llm")
  ) {
    return SYLLABI.agentic;
  }

  if (
    combined.includes("non-technical") ||
    combined.includes("non-tech") ||
    combined.includes("75-hours-course-for-non-technical")
  ) {
    return SYLLABI.cyberNonTech;
  }

  if (
    combined.includes("technical-track") ||
    combined.includes("tech background") ||
    combined.includes("75-hours-course-for-technical")
  ) {
    return SYLLABI.cyberTech;
  }

  if (
    combined.includes("cybersecurity") ||
    combined.includes("cyber-security") ||
    combined.includes("iit-kanpur-cyber-security")
  ) {
    return SYLLABI.cyberCert;
  }

  return SYLLABI.portfolio;
}

/**
 * Triggers a browser download for the given PDF URL.
 */
export function triggerSyllabusPdfDownload(url: string, filename: string): void {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}
