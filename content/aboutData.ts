export interface AboutHeroHighlight {
  title: string;
  description: string;
}

export interface TimelineStep {
  stepNumber: number;
  badge: string;
  title: string;
  description: string;
  image: string;
  side: "left" | "right";
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  image: string;
}

export interface ChairmanSlide {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bgStyle: string;
}

export type TeamCategoryKey =
  | "FOUNDER & CO-FOUNDER"
  | "ADVISORS"
  | "BOARD OF DIRECTORS"
  | "EXPERTS"
  | "UPSKILL TEAM";

export const ABOUT_HERO = {
  headline: "Where AI Learning Meets Real-World Innovation.",
  paragraphs: [
    "MindLyft AI is an AI education and solutions company based in Pune, helping individuals build practical AI skills and organisations turn AI into meaningful business outcomes.",
    "Through hands-on learning in Generative AI, Machine Learning, Data Analytics and Cybersecurity, we prepare learners to work with the technologies shaping tomorrow.",
  ],
  highlights: [
    {
      title: "AI Education",
      description:
        "Practical learning, expert guidance and industry-ready skills.",
    },
    {
      title: "AI Career & Job Assistance",
      description:
        "Career guidance, interview prep and placement support.",
    },
  ] as AboutHeroHighlight[],
};

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    stepNumber: 1,
    badge: "1. The Brief",
    title: "AI has the power to change lives.",
    description:
      "We believed AI could unlock new possibilities for everyone.",
    image: "/images/about-timeline-1.png",
    side: "left",
  },
  {
    stepNumber: 2,
    badge: "2. The Problem",
    title: "Learning AI wasn’t enough.",
    description:
      "People understood AI but struggled to apply it practically.",
    image: "/images/about-timeline-2.png",
    side: "right",
  },
  {
    stepNumber: 3,
    badge: "3. The Realisation",
    title: "The missing piece was hands-on learning.",
    description: "We saw the need for hands-on projects, & expert guidance",
    image: "/images/about-timeline-3.png",
    side: "left",
  },
  {
    stepNumber: 4,
    badge: "3. The Beginning",
    title: "And that’s how MindLyft AI began",
    description:
      "A platform built to bridge the gap between knowing AI and actually using it.",
    image: "/images/about-timeline-4.png",
    side: "right",
  },
];

export const VISION_MISSION = {
  heading: "Our Vision & Mission",
  subheading: "Empowering learners to turn AI knowledge into real-world Impact.",
  vision: {
    title: "Our Vision",
    lead: "Making AI practical, accessible and impactful for everyone.",
    points: [
      "Make AI education accessible and future-ready for all.",
      "Bridge the gap between learning and real-world application.",
    ],
  },
  mission: {
    title: "Our Mission",
    lead: "Turning AI knowledge into practical skills and meaningful solutions.",
    points: [
      "Teach through hands-on projects aligned with industry needs.",
      "Build secure, scalable AI solutions that deliver real impact.",
    ],
  },
  stats: [
    { value: "100+", label: "Industries Served" },
    { value: "50+", label: "AI Solutions Delivered" },
    { value: "80+", label: "Global Clients" },
  ] as StatMetric[],
};

export const OUR_VALUES: ValueItem[] = [
  {
    number: "01",
    title: "Practical Over Theoretical",
    description:
      "We believe in learning by building, applying and creating real-world solutions.",
  },
  {
    number: "02",
    title: "Integrity",
    description:
      "We value transparency, honest communication and clear expectations.",
  },
  {
    number: "03",
    title: "People First",
    description:
      "We put learners, clients and their needs at the heart of everything we do.",
  },
  {
    number: "04",
    title: "Measurable Outcomes",
    description:
      "We focus on tangible progress, practical skills and meaningful results.",
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    title: "01. AI Education & Training",
    description:
      "Learn AI through practical training, real-world projects and industry-focused skills.",
    image: "/images/about-exp-1.jpg",
  },
  {
    title: "02. IIT Kanpur Programmes with C3iHub",
    description:
      "Cybersecurity training in ethical hacking, threat intelligence and digital forensics, with IIT Kanpur’s C3iHub.",
    image: "/images/about-exp-2.jpg",
  },
  {
    title: "03. AI Solutions for Business",
    description:
      "Custom AI solutions, automation and data analytics tailored to business needs.",
    image: "/images/about-exp-3.jpg",
  },
];

export const CHAIRMAN_SLIDES: ChairmanSlide[] = [
  {
    name: "Mr. Srijan Pal Singh",
    role: "Scientist | Author | Education Innovator",
    bio: "A scientist, author and public speaker, Mr. Srijan Pal Singh is a Gold Medalist from IIM Ahmedabad and former advisor to Dr. A.P.J. Abdul Kalam. He is the Founder & CEO of the Dr. A.P.J. Abdul Kalam Centre and has co-authored bestselling books with Dr. Kalam.",
    image: "/images/about-chairman.png",
  },
  {
    name: "Mr. Srijan Pal Singh",
    role: "Honorary Chairman | Kalam Centre Founder",
    bio: "Through Homi Lab and the Dr. A.P.J. Abdul Kalam Centre, he champions science, technology, and AI literacy across India—guiding MindLyft AI's vision to make real-world engineering education accessible for learners in Pune and beyond.",
    image: "/images/about-chairman.png",
  },
];

export const TEAM_CATEGORIES: TeamCategoryKey[] = [
  "FOUNDER & CO-FOUNDER",
  "ADVISORS",
  "BOARD OF DIRECTORS",
  "EXPERTS",
  "UPSKILL TEAM",
];

export const TEAM_BY_CATEGORY: Record<TeamCategoryKey, TeamMember[]> = {
  "FOUNDER & CO-FOUNDER": [
    {
      name: "Ms. Pooja Ahire",
      role: "Founder & MD | Vice President at Kalam center",
      image: "/images/about-team-pooja.png",
      bgStyle: "#1e1e24",
    },
    {
      name: "Mr. Mahesh Shinde",
      role: "Co-Founder & Director | Director at Dnyandeep Academy",
      image: "/images/about-team-mahesh.png",
      bgStyle: "linear-gradient(180deg, #0A2580 0%, #040D33 100%)",
    },
    {
      name: "Mrs. Anchal Agawane",
      role: "Director",
      image: "/images/about-team-anchal.png",
      bgStyle:
        "radial-gradient(circle at 50% 34%, #9A90F6 0%, #D9D5FC 48%, #F6F6FF 100%)",
    },
  ],
  ADVISORS: [
    {
      name: "Mr. Srijan Pal Singh",
      role: "Honorary Chairman | Founder & CEO, Kalam Centre",
      image: "/images/about-chairman.png",
      bgStyle: "linear-gradient(180deg, #273759 0%, #0E1526 100%)",
    },
    {
      name: "Dr. Pallavi Bangare, PhD",
      role: "Academic Lead & GenAI Curriculum Advisor",
      image: "/images/course-instructor.jpg",
      bgStyle: "#182238",
    },
    {
      name: "Mr. Tushar Sharma",
      role: "Sr. Tech Industry Advisor (12+ Years)",
      image: "/images/mentor-3.png",
      bgStyle: "linear-gradient(180deg, #1E54B8 0%, #0B2149 100%)",
    },
  ],
  "BOARD OF DIRECTORS": [
    {
      name: "Ms. Pooja Ahire",
      role: "Founder & Managing Director",
      image: "/images/about-team-pooja.png",
      bgStyle: "#1e1e24",
    },
    {
      name: "Mr. Mahesh Shinde",
      role: "Co-Founder & Director",
      image: "/images/about-team-mahesh.png",
      bgStyle: "linear-gradient(180deg, #0A2580 0%, #040D33 100%)",
    },
    {
      name: "Mrs. Anchal Agawane",
      role: "Director",
      image: "/images/about-team-anchal.png",
      bgStyle:
        "radial-gradient(circle at 50% 34%, #9A90F6 0%, #D9D5FC 48%, #F6F6FF 100%)",
    },
  ],
  EXPERTS: [
    {
      name: "Mr. Amit Kulkarni",
      role: "AI Lead (9+ Years) | Guided 1500+ Learners",
      image: "/images/mentor-1.png",
      bgStyle: "linear-gradient(180deg, #525763 0%, #202329 100%)",
    },
    {
      name: "Mr. Rohan Verma",
      role: "Data Science Expert | Guided 2000+ Learners",
      image: "/images/mentor-2.png",
      bgStyle: "linear-gradient(180deg, #474F5E 0%, #1B2029 100%)",
    },
    {
      name: "Ms. Priya Deshmukh",
      role: "GenAI Architect | Guided 1800+ Learners",
      image: "/images/mentor-4.png",
      bgStyle:
        "radial-gradient(circle at 50% 34%, #9A90F6 0%, #D9D5FC 48%, #F6F6FF 100%)",
    },
  ],
  "UPSKILL TEAM": [
    {
      name: "Dr. Pallavi Bangare, PhD",
      role: "Lead Faculty | Agentic AI & LLM Systems",
      image: "/images/course-instructor.jpg",
      bgStyle: "#182238",
    },
    {
      name: "Mr. Siddharth Nair",
      role: "Cloud & Security Mentor (10+ Years)",
      image: "/images/mentor-5.png",
      bgStyle: "linear-gradient(180deg, #0A2580 0%, #040D33 100%)",
    },
    {
      name: "Mr. Aditya Joshi",
      role: "Curriculum & Career Support Mentor",
      image: "/images/testimonial-1.png",
      bgStyle: "linear-gradient(180deg, #394867 0%, #141B29 100%)",
    },
  ],
};
