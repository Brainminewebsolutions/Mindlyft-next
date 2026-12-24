export interface AcademyHeroStat {
  value: string;
  label: string;
}

export interface AcademyChallengeCard {
  title: string;
  description: string;
}

export interface AcademyChallengeMetric {
  value: string;
  description: string;
}

export interface AcademyPillar {
  num: string;
  id: "iit" | "courses" | "workshops" | "webinars";
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  description2: string;
  ctaLabel: string;
  href: string;
  accent: string;
}

export interface AcademyDifferentiator {
  title: string;
  description: string;
  spanTwo?: boolean;
}

export interface AcademyFieldStory {
  category: string;
  title: string;
  description: string;
  outcome: string;
}

export interface AcademyJourneyStep {
  step: string;
  title: string;
  description: string;
  accent: string;
}

export interface AcademyFaq {
  question: string;
  answer: string;
}

export const ACADEMY_HERO = {
  eyebrow: "India's AI-First Learning Academy · Pune",
  headlineTop: "Don't just learn AI.",
  headlineGradient: "Build your future with it.",
  description:
    "Structured programmes in Artificial Intelligence, Data Science, and Generative AI, designed for professionals, freshers, and IIT aspirants who want real outcomes, not just certificates.",
  primaryCta: { label: "Explore Programmes", href: "/courses" },
  secondaryCta: { label: "Book Free Counselling", href: "/contact" },
  bgImage: "/images/academy-hero-bg.webp",
  stats: [
    { value: "500+", label: "Learners Trained" },
    { value: "IIT", label: "Affiliated Programmes" },
    { value: "10+", label: "Expert Mentors" },
    { value: "Certified", label: "Recognized Credentials" },
  ] as AcademyHeroStat[],
};

export const ACADEMY_CHALLENGE = {
  eyebrow: "The Challenge",
  headingTop: "Your AI ambitions are stuck",
  headingHighlight: "in the wrong classroom.",
  paragraphs: [
    "Generic online courses give you theory without context. University programmes take years without guaranteeing relevance. Bootcamps rush you through without depth.",
    "You know AI is the future of your career, but you're blocked by the very tools that were supposed to help you get there.",
  ],
  statement: "MindLyft AI Academy is built differently.",
  cards: [
    {
      title: "Real-World Projects",
      description:
        "Build portfolio-worthy AI applications with practical, hands-on learning.",
    },
    {
      title: "Industry Mentorship",
      description:
        "Learn directly from professionals working in AI, Data Science and GenAI.",
    },
    {
      title: "Career Support",
      description:
        "Resume reviews, interview preparation, and guidance for job opportunities.",
    },
  ] as AcademyChallengeCard[],
  metrics: [
    {
      value: "87%",
      description:
        "of AI job listings require hands-on project experience, not just certifications.",
    },
    {
      value: "3×",
      description:
        "faster career progression with structured, mentor-led learning.",
    },
    {
      value: "1M+",
      description: "AI-ready professionals needed in India by 2026.",
    },
    {
      value: "₹18L",
      description:
        "Average annual salary for skilled AI & Data Science professionals.",
    },
  ] as AcademyChallengeMetric[],
};

export const ACADEMY_PILLARS_SECTION = {
  eyebrow: "What We Offer",
  headingTop: "See how structured learning builds your",
  headingHighlight: "AI-ready career foundation.",
  subtitle:
    "Our Academy is built around four learning pillars, each designed to meet you where you are and take you where you want to go.",
  pillars: [
    {
      num: "01",
      id: "iit",
      name: "IIT Programmes",
      shortName: "IIT",
      tagline: "World-class IIT education",
      description:
        "Premium programmes developed in collaboration with IIT faculty and industry experts. Gain credentials that set you apart.",
      description2:
        "Certificate programmes, research tracks, and live IIT-backed sessions, all in one place.",
      ctaLabel: "Explore IIT Programmes",
      href: "/iit-kanpur-cyber-security-course",
      accent: "#534C9F",
    },
    {
      num: "02",
      id: "courses",
      name: "Courses",
      shortName: "Courses",
      tagline: "Structure your learning journey",
      description:
        "Structured, self-paced programmes built around AI, technology, and emerging skills. Industry-aligned curriculum from beginner to advanced.",
      description2:
        "Certificate programmes, IIT collaborations, and live tracks, all in one place.",
      ctaLabel: "Explore Courses",
      href: "/courses",
      accent: "#403A82",
    },
    {
      num: "03",
      id: "workshops",
      name: "Workshops",
      shortName: "Workshops",
      tagline: "Hands-on, expert-led sessions",
      description:
        "Short intensive sessions focused on practical skill building with industry experts. Learn by doing.",
      description2:
        "Small cohorts, live practice, and immediate real-world results.",
      ctaLabel: "Explore Workshops",
      href: "/#workshops",
      accent: "#312D63",
    },
    {
      num: "04",
      id: "webinars",
      name: "Webinars",
      shortName: "Webinars",
      tagline: "Learn from anywhere, anytime",
      description:
        "Live online sessions on trending topics, AI, innovation, career growth. Interactive Q&A with speakers in real time.",
      description2:
        "Free and premium sessions with recorded replays available.",
      ctaLabel: "Explore Webinars",
      href: "/#workshops",
      accent: "#38BDF8",
    },
  ] as AcademyPillar[],
};

export const ACADEMY_DIFFERENCE = {
  eyebrow: "Why MindLyft AI Academy Is Different",
  headingTop: "Not a course platform.",
  headingHighlight: "A career-transformation system.",
  subtitle:
    "Five things that separate us from every other AI learning option in India.",
  items: [
    {
      title: "AI-ready, industry-aligned curriculum",
      description:
        "Learn the skills employers actually demand today through practical projects, real datasets, and modern AI workflows.",
    },
    {
      title: "Hybrid by design",
      description:
        "Combine live mentorship sessions with flexible learning resources to balance quality and convenience.",
    },
    {
      title: "IIT-grade academic credibility",
      description:
        "Built on rigorous academic foundations while staying deeply connected to industry expectations.",
    },
    {
      title: "One ecosystem from beginner to expert",
      description:
        "From foundational concepts to advanced AI applications, every stage of your journey happens inside a single ecosystem.",
      spanTwo: true,
    },
    {
      title: "Placement support included",
      description:
        "Resume reviews, portfolio building, mock interviews, networking opportunities, and career guidance built into your programme.",
    },
  ] as AcademyDifferentiator[],
};

export const ACADEMY_FIELD_STORIES = {
  eyebrow: "Proven In The Field",
  headingTop: "Proven in the field, ",
  headingHighlight: "and powering real AI careers",
  subtitle:
    "Real learner journeys across every programme type, showing what practical AI education can achieve when paired with mentorship, projects, and career-focused guidance.",
  stories: [
    {
      category: "Data Science",
      title: "Career Switch in 5 Months",
      description:
        "A marketing professional transitioned into Data Science through hands-on projects, portfolio building, and mentorship, securing a role at a fast-growing technology company.",
      outcome: "Placed as Junior Data Analyst",
    },
    {
      category: "Generative AI",
      title: "Manager to AI Strategist",
      description:
        "A mid-career IT manager leveraged Generative AI and Agentic AI skills to lead enterprise AI initiatives and secure a strategic promotion within months.",
      outcome: "Promoted to AI Lead",
    },
    {
      category: "IIT Programme",
      title: "Research-Grade Credibility",
      description:
        "Learners completed advanced AI projects under academic guidance, strengthening research capabilities and enhancing opportunities in AI product organizations.",
      outcome: "Shortlisted at AI Product Startups",
    },
    {
      category: "Workshop",
      title: "Business Intelligence in One Weekend",
      description:
        "A finance professional built a complete Power BI dashboard during the workshop and immediately applied it to improve reporting efficiency at work.",
      outcome: "30% Faster Reporting Cycle",
    },
  ] as AcademyFieldStory[],
};

export const ACADEMY_JOURNEY = {
  eyebrow: "The Learning Journey",
  headingTop: "The reason career transformation",
  headingHighlight: "is possible.",
  steps: [
    {
      step: "1",
      title: "Choose your path",
      description: "Counselors help you pick the right programme for your goal",
      accent: "#534C9F",
    },
    {
      step: "2",
      title: "Learn with structure",
      description: "Live sessions, labs, and mentored projects",
      accent: "#403A82",
    },
    {
      step: "3",
      title: "Build real projects",
      description: "Industry capstones for your portfolio",
      accent: "#3B82F6",
    },
    {
      step: "4",
      title: "Get certified",
      description: "MindLyft AI + IIT partner certificates",
      accent: "#312D63",
    },
    {
      step: "5",
      title: "Launch your career",
      description: "Placement support, mock interviews, alumni network",
      accent: "#059669",
    },
  ] as AcademyJourneyStep[],
};

export const ACADEMY_CTA = {
  eyebrow: "Start Your Journey",
  headingStart: "Your",
  headingHighlight: "AI career",
  headingEnd: "begins with one decision.",
  description:
    "Whether you're a student, working professional, or business leader, MindLyft AI Academy has a programme designed to take you exactly where you want to go.",
  ctaLabel: "Explore All Programmes",
  ctaHref: "/courses",
  image: "/images/academy-cta-robot.png",
  imageAlt: "MindLyft AI learner robot building intelligent systems on laptop",
};

export const ACADEMY_FAQS: AcademyFaq[] = [
  {
    question: "Do I need prior programming experience to join?",
    answer:
      "No prior coding experience is required for most programmes. Our foundational courses are designed for complete beginners. For advanced programmes like Full Stack AI or Agentic AI Stack, basic Python familiarity is helpful, and we provide preparation guidance before the cohort begins.",
  },
  {
    question: "Are classes available online or only in Pune?",
    answer:
      "We offer both. Our Pune center runs offline batches with in-person mentorship and lab access. Most programmes are also available through live interactive online sessions for learners across India and internationally.",
  },
  {
    question:
      "What makes the IIT-affiliated programmes different from regular courses?",
    answer:
      "IIT-affiliated programmes are co-designed with academic partners and follow research-grade learning frameworks. The certification carries additional credibility while maintaining strong application-focused learning through projects and mentorship.",
  },
];
