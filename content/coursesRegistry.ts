export interface CourseDropdownItem {
  slug: string;
  title: string;
  href: string;
  available: boolean;
  showInDropdown?: boolean;
}

export const COURSE_DROPDOWN_ITEMS: CourseDropdownItem[] = [
  {
    slug: "agentic-ai-llm-generative-ai-systems-program",
    title: "Agentic AI, LLMs and Generative AI Systems Program",
    href: "/courses/agentic-ai-llm-generative-ai-systems-program",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "data-analytics-with-ai",
    title: "Data Analytics with AI",
    href: "/courses/data-analytics-with-ai",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "data-science-with-ai",
    title: "Data Science with AI",
    href: "/courses/data-science-with-ai",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "ai-powered-cybersecurity-professional-certification",
    title: "AI-Powered Cybersecurity Professional Certification",
    href: "/courses/ai-powered-cybersecurity-professional-certification",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "ai-in-cybersecurity-technical-track-tech-background",
    title: "AI in Cybersecurity – Technical Track (Tech Background)",
    href: "/courses/ai-in-cybersecurity-technical-track-tech-background",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
    title: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
    href: "/courses/ai-in-cybersecurity-non-technical-track-all-backgrounds",
    available: true,
    showInDropdown: true,
  },
  {
    slug: "cloud-computing-with-ai",
    title: "Cloud Computing with AI",
    href: "/courses/cloud-computing-with-ai",
    available: true,
    showInDropdown: true,
  },
];
