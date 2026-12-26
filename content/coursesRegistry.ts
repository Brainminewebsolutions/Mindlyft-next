export interface CourseDropdownItem {
  slug: string;
  title: string;
  href: string;
  available: boolean;
  showInDropdown?: boolean;
  subGroup?: string;
}

export interface CourseDropdownGroup {
  id: string;
  label: string;
  items: CourseDropdownItem[];
}

export const COURSE_DROPDOWN_GROUPS: CourseDropdownGroup[] = [
  {
    id: "signature",
    label: "MindLyft AI Signature Courses",
    items: [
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
        slug: "cloud-computing-with-ai",
        title: "Cloud Computing with AI",
        href: "/courses/cloud-computing-with-ai",
        available: true,
        showInDropdown: true,
      },
    ],
  },
  {
    id: "cdac",
    label: "Courses Offered at MindLyft AI by C\u2011DAC ACTS",
    items: [
      {
        slug: "advanced-certification-in-data-analytics-with-ai",
        title: "Advanced Certification in Data Analytics with AI",
        href: "/courses/advanced-certification-in-data-analytics-with-ai",
        available: true,
        showInDropdown: true,
      },
      {
        slug: "advanced-certification-in-cloud-computing-aws-core",
        title: "Advanced Certification in Cloud Computing AWS Core",
        href: "/courses/advanced-certification-in-cloud-computing-aws-core",
        available: true,
        showInDropdown: true,
      },
      {
        slug: "advanced-certification-in-agentic-ai-intelligent-automation",
        title: "Advanced Certification in Agentic AI & Intelligent Automation",
        href: "/courses/advanced-certification-in-agentic-ai-intelligent-automation",
        available: true,
        showInDropdown: true,
      },
      {
        slug: "advanced-certification-in-deep-learning-neural-network-applications",
        title: "Advanced Certification in Deep Learning & Neural Network Applications",
        href: "/courses/advanced-certification-in-deep-learning-neural-network-applications",
        available: true,
        showInDropdown: true,
      },
    ],
  },
  {
    id: "iit-kanpur",
    label: "Courses Offered at MindLyft AI by C3iHub, IIT Kanpur",
    items: [
      {
        slug: "ai-powered-cybersecurity-professional-certification",
        title: "AI-Powered Cybersecurity Professional Certification Program",
        href: "/courses/ai-powered-cybersecurity-professional-certification",
        available: true,
        showInDropdown: true,
        subGroup: "Flagship Programme",
      },
      {
        slug: "ai-in-cybersecurity-technical-track-tech-background",
        title: "AI in Cybersecurity - Technical Track (Tech Background)",
        href: "/courses/ai-in-cybersecurity-technical-track-tech-background",
        available: true,
        showInDropdown: true,
        subGroup: "Capsule Programmes",
      },
      {
        slug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
        title: "AI in Cybersecurity - Non-Technical Track (All Backgrounds)",
        href: "/courses/ai-in-cybersecurity-non-technical-track-all-backgrounds",
        available: true,
        showInDropdown: true,
        subGroup: "Capsule Programmes",
      },
    ],
  },
];

export const COURSE_DROPDOWN_ITEMS: CourseDropdownItem[] =
  COURSE_DROPDOWN_GROUPS.flatMap((group) => group.items);
