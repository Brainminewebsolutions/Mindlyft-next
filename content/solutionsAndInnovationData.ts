export interface SolutionServiceItem {
  srno: string;
  title: string;
  subtitle: string;
  image: string;
  items: string[];
  tags: string[];
}

export const AI_IT_SOLUTIONS_CONTENT = {
  hero: {
    badge: "AI & IT Solutions",
    headlineStart: "Discover how",
    headlineHighlight: "MindLyft AI's",
    headlineEnd: "services and solutions.",
    subtitle:
      "We help organisations transform digital challenges into measurable business outcomes.",
    image: "/images/solutions/hero-cyber.jpg",
    imageAlt: "MindLyft AI and IT Solutions digital security infrastructure",
  },
  servicesSection: {
    badge: "Services & Capabilities",
    headingStart: "Explore our",
    headingHighlight: "AI Services",
    headingEnd: "to learn better and improve your results.",
    subtitle:
      "Leverage intelligent solutions designed to enhance learning, streamline decisions, and drive measurable outcomes.",
    services: [
      {
        srno: "01",
        image: "/images/solutions/ai-intelligence.jpeg",
        title: "AI & Advanced Intelligence",
        subtitle: "AI-led transformation, intelligence, and innovation",
        items: [
          "AI-First Strategy",
          "Artificial Intelligence Solutions",
          "Generative AI",
        ],
        tags: ["Enterprise", "Startups", "BFSI", "Healthcare"],
      },
      {
        srno: "02",
        image: "/images/solutions/data-analytics.jpeg",
        title: "Data, Analytics & Insights",
        subtitle: "Turning data into business intelligence",
        items: [
          "Data & Analytics",
          "Data Transformation Services",
          "Data Operations",
        ],
        tags: ["Enterprise", "Manufacturing", "Finance", "Healthcare"],
      },
      {
        srno: "03",
        image: "/images/solutions/software-eng.jpeg",
        title: "Software & Application Engineering",
        subtitle: "Building scalable, modern digital products",
        items: [
          "Software Development",
          "Application Development & Management",
          "Web, Mobile & App Development",
        ],
        tags: ["Enterprise", "Startups", "EdTech", "FinTech"],
      },
      {
        srno: "04",
        image: "/images/solutions/process-automation.jpeg",
        title: "Process Optimisation & Automation",
        subtitle: "Efficiency, productivity, and cost optimisation",
        items: [
          "Process Improvement & Automation",
          "Intelligent Workflow Automation",
          "Operational Optimisation",
        ],
        tags: ["Manufacturing", "Enterprises", "IT Services"],
      },
      {
        srno: "05",
        image: "/images/solutions/cybersecurity.jpeg",
        title: "Cybersecurity & IT Security",
        subtitle: "Protection, compliance, and risk mitigation",
        items: [
          "Enterprise IT Security",
          "Security Architecture & Compliance",
        ],
        tags: ["BFSI", "Healthcare", "Government", "Enterprises"],
      },
    ] as SolutionServiceItem[],
  },
  upskillSection: {
    badge: "Your Badge Label",
    headingStart: "Upskill your",
    headingHighlight: "team",
    headingEnd: "with our courses",
    description:
      "Prepare your workforce for the future with cutting-edge learning in Artificial Intelligence and Data-driven technologies. Our EdTech platform features 5 specialized categories and 30+ industry-focused courses designed to help teams master the skills that power today’s digital world. From AI fundamentals and machine learning to data analysis and intelligent automation, each course combines practical knowledge, real-world applications, and hands-on learning. Whether you're building technical expertise or strengthening data-driven decision-making, our programs enable your team to innovate, adapt, and stay ahead in a rapidly evolving industry.",
    image: "/images/solutions/team-upskill.jpg",
    imageAlt: "Team collaborating on enterprise AI upskilling",
  },
};

export interface InnovationCapability {
  id: "cloud" | "cybersecurity" | "automation";
  label: string;
  title: string;
  description: string;
}

export interface InnovationProduct {
  name: string;
  tag: string;
  description: string;
  image: string;
}

export interface InnovationTestimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const INNOVATION_CONTENT = {
  hero: {
    badge: "Innovation",
    headlineStart: "AI Products Built to Solve Real",
    headlineHighlight: "Business Challenges",
    subtitle:
      "Practical AI solutions designed to deliver measurable impact across your business.",
    primaryCta: { label: "Start Innovating", href: "/contact" },
    secondaryCta: { label: "Learn More", href: "/contact" },
    image: "/images/innovation/hero-globe.jpg",
    imageAlt: "Global AI innovation network",
  },
  capabilities: [
    {
      id: "cloud",
      label: "01",
      title: "Cloud Architecture",
      description:
        "Design and deploy scalable, resilient cloud infrastructure tailored to your business needs — from multi-cloud strategies to serverless architectures.",
    },
    {
      id: "cybersecurity",
      label: "02",
      title: "Cybersecurity",
      description:
        "Protect your digital assets with end-to-end security frameworks, threat intelligence, and compliance-ready solutions built for the modern enterprise.",
    },
    {
      id: "automation",
      label: "03",
      title: "Automation",
      description:
        "Eliminate manual effort with intelligent workflow automation — from robotic process automation to AI-driven decision systems that scale with you.",
    },
  ] as InnovationCapability[],
  productsSection: {
    badge: "Our Products",
    headingStart: "Built for",
    headingHighlight: "real-world",
    headingEnd: "impact",
    products: [
      {
        image: "/images/innovation/sentix-ai.jpeg",
        name: "SentixAI",
        tag: "(Social Media Sentiment Intelligence)",
        description:
          "Add your product description here. Describe what this product does and the value it delivers to customers.",
      },
      {
        image: "/images/innovation/documind-ai.jpeg",
        name: "DocuMind AI",
        tag: "(Intelligent Document Processing)",
        description:
          "Add your product description here. Describe what this product does and the value it delivers to customers.",
      },
      {
        image: "/images/innovation/hiregenius-ai.jpeg",
        name: "HireGenius AI",
        tag: "(Intelligent Talent Acquisition)",
        description:
          "Add your product description here. Describe what this product does and the value it delivers to customers.",
      },
      {
        image: "/images/innovation/prepsmart-ai.jpeg",
        name: "Prep Smart AI",
        tag: "(Intelligent Interview Coach)",
        description:
          "Add your product description here. Describe what this product does and the value it delivers to customers.",
      },
      {
        image: "/images/innovation/opticore-ai.jpeg",
        name: "OptiCore AI",
        tag: "(Resource & Performance Intelligence)",
        description:
          "Add your product description here. Describe what this product does and the value it delivers to customers.",
      },
    ] as InnovationProduct[],
  },
  testimonialsSection: {
    badge: "What Our Customers Say",
    items: [
      {
        quote:
          "MindLyft AI transformed how we approach our digital challenges. Their solutions delivered measurable outcomes within weeks.",
        name: "Sarah Johnson",
        role: "CTO",
        company: "TechCorp Global",
      },
      {
        quote:
          "The innovation and expertise the MindLyft AI team brings is unmatched. We saw a 40% improvement in operational efficiency.",
        name: "Rajiv Mehta",
        role: "Head of Operations",
        company: "Nexgen Solutions",
      },
      {
        quote:
          "Working with MindLyft AI felt like having a world-class tech partner embedded within our team. Truly exceptional.",
        name: "Emily Clarke",
        role: "CEO",
        company: "FutureScale Inc.",
      },
    ] as InnovationTestimonial[],
  },
};
