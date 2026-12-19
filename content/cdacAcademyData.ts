export interface CdacComparisonRow {
  category: string;
  programme: string;
  audience: string[];
  hours: string;
  format: string;
  level: string;
  fee: string;
  targetSlug: string;
}

export interface CdacCourseCard {
  id: string;
  category: string;
  name: string;
  slug: string;
  href: string;
  durationHours: number;
  mode: "Offline & Hybrid";
  image: string;
  description: string;
  priceFormatted: string;
  instructor: string;
  language: string;
  highlights: string[];
  whoThisIsFor: string[];
}

export const CDAC_HERO = {
  badge: "Courses Offered at MindLyft AI by C-DAC ACTS",
  headlineMain: "C\u2011DAC ACTS",
  headlineAccent: "Advanced Certification Programs",
  subtitle:
    "Four 120-hour specialized certification programs combining MindLyft AI's hands-on classroom & hybrid labs at Akurdi, Pune with C\u2011DAC ACTS conducted modules across Data Analytics, Cloud AWS Core, Agentic AI, and Deep Learning.",
  image: "/images/cdaclogo.jpeg",
  stats: [
    { k: "Programmes", v: "4 Advanced Certifications" },
    { k: "Duration", v: "120+ Hours Each" },
    { k: "Format", v: "Offline (Akurdi) & Hybrid" },
  ],
};

export const CDAC_COLLABORATION = {
  eyebrow: "MindLyft AI x C-DAC ACTS",
  heading: "Academic Depth Meets Industry Implementation",
  subtitle:
    "MindLyft AI and C\u2011DAC ACTS bring structured 120-hour certifications where core engineering foundations pair with specialized C\u2011DAC conducted modules and assessed capstones.",
  cards: [
    {
      title: "Structured Two-Phase & Modular Training",
      description:
        "Progress systematically from Python, SQL, Linux, or ML foundations into specialized production systems, PySpark, AWS Core, LangGraph, or CNN/LSTM architectures.",
    },
    {
      title: "C-DAC Conducted Specialization Modules",
      description:
        "Key technical modules including Big Data PySpark, AWS Networking & Serverless, and advanced AI specializations are delivered with C\u2011DAC academic rigor.",
    },
    {
      title: "Assessed Capstones & Career Readiness",
      description:
        "Every programme concludes with evaluated capstone deliverables, portfolio reviews, mock interviews, and dedicated placement assistance.",
    },
  ],
};

export const CDAC_PROGRAMMES_COMPARISON = {
  eyebrow: "Programmes",
  heading: "Choose your C\u2011DAC ACTS programme",
  subtitle:
    "Four specialized 120-hour certification pathways across Analytics, Cloud AWS Core, Agentic AI, and Deep Learning.",
  rows: [
    {
      category: "Data & Analytics",
      programme: "Advanced Certification in Data Analytics with AI",
      audience: ["Graduates", "Analysts", "Career Switchers"],
      hours: "120+",
      format: "Offline (Akurdi) & Hybrid",
      level: "Excel, SQL, Power BI, Python & C-DAC PySpark/ML",
      fee: "₹45,000",
      targetSlug: "advanced-certification-in-data-analytics-with-ai",
    },
    {
      category: "Cloud & DevOps",
      programme: "Advanced Certification in Cloud Computing AWS Core",
      audience: ["IT Engineers", "Sysadmins", "Developers"],
      hours: "120+",
      format: "Offline (Akurdi) & Hybrid",
      level: "Linux, AWS Core, DevOps & 4 C-DAC AWS Tracks",
      fee: "₹50,000",
      targetSlug: "advanced-certification-in-cloud-computing-aws-core",
    },
    {
      category: "Agentic AI",
      programme: "Advanced Certification in Agentic AI & Intelligent Automation",
      audience: ["Developers", "AI Builders", "Graduates"],
      hours: "120",
      format: "Offline (Akurdi) & Hybrid",
      level: "80h Foundation + 40h LangGraph, n8n & MCP",
      fee: "₹55,000",
      targetSlug: "advanced-certification-in-agentic-ai-intelligent-automation",
    },
    {
      category: "Deep Learning",
      programme: "Advanced Certification in Deep Learning & Neural Network Applications",
      audience: ["BTech / CS", "ML Aspirants", "Researchers"],
      hours: "120",
      format: "Offline (Akurdi) & Hybrid",
      level: "80h ML Foundation + 40h CNN, RNN, LSTM & GRU",
      fee: "₹55,000",
      targetSlug: "advanced-certification-in-deep-learning-neural-network-applications",
    },
  ] as CdacComparisonRow[],
};

export const CDAC_COURSES_SECTION = {
  eyebrow: "Explore Our Courses",
  headingTop: "Find your",
  headingHighlight: "C\u2011DAC certification",
  subtitle:
    "Four MindLyft AI × C\u2011DAC ACTS advanced certification programmes with full syllabus & capstone deliverables.",
  courses: [
    {
      id: "cdac-1",
      category: "Data & Analytics",
      name: "Advanced Certification in Data Analytics with AI",
      slug: "advanced-certification-in-data-analytics-with-ai",
      href: "/courses/advanced-certification-in-data-analytics-with-ai",
      durationHours: 120,
      mode: "Offline & Hybrid",
      image: "/images/course-module-1.jpg",
      description:
        "Master Excel, SQL, Power BI, Tableau, Python & Generative AI alongside C-DAC conducted modules in PySpark, Machine Learning, Statistics & Data Pipelines.",
      priceFormatted: "₹45,000 + GST",
      instructor: "Dipak Ghule",
      language: "English",
      highlights: [
        "End-to-End Analytics: Excel, SQL, Power BI, Tableau & Python",
        "4 C-DAC Modules: PySpark, ML, Statistics & Data Pipelines",
        "Generative AI Workflows with ChatGPT, Gemini & Claude",
      ],
      whoThisIsFor: ["Students", "Data Analysts", "Career Switchers"],
    },
    {
      id: "cdac-2",
      category: "Cloud & DevOps",
      name: "Advanced Certification in Cloud Computing AWS Core",
      slug: "advanced-certification-in-cloud-computing-aws-core",
      href: "/courses/advanced-certification-in-cloud-computing-aws-core",
      durationHours: 120,
      mode: "Offline & Hybrid",
      image: "/images/course-campus.jpg",
      description:
        "From Cloud Fundamentals, Linux & Networking to AWS Core, Multi-Cloud (Azure & GCP), Docker, Kubernetes, Terraform and 4 C-DAC conducted AWS Core tracks.",
      priceFormatted: "₹50,000 + GST",
      instructor: "Pravin Joshi",
      language: "English",
      highlights: [
        "4 C-DAC AWS Tracks: IAM/Compute, Networking, Databases & Serverless",
        "DevOps Stack: Git, Jenkins, Docker, Kubernetes & Terraform",
        "Generative AI for Cloud & DevOps with Amazon Bedrock",
      ],
      whoThisIsFor: ["Engineering Graduates", "Sysadmins", "Developers"],
    },
    {
      id: "cdac-3",
      category: "Agentic AI",
      name: "Advanced Certification in Agentic AI & Intelligent Automation",
      slug: "advanced-certification-in-agentic-ai-intelligent-automation",
      href: "/courses/advanced-certification-in-agentic-ai-intelligent-automation",
      durationHours: 120,
      mode: "Offline & Hybrid",
      image: "/images/lab-1.jpg",
      description:
        "Integrated 120-hour programme (80h Python, ML, NLP & LLM Foundations + 40h Agentic AI) covering LangChain, LangGraph, n8n workflows and MCP tool servers.",
      priceFormatted: "₹55,000 + GST",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [
        "80h Foundation + 40h Agentic AI & Automation (17 Modules)",
        "Build Tool-Calling Agents, LangGraph & n8n Automations",
        "Connect Multi-Agent Systems via Model Context Protocol (MCP)",
      ],
      whoThisIsFor: ["Developers", "AI Engineers", "Tech Graduates"],
    },
    {
      id: "cdac-4",
      category: "Deep Learning",
      name: "Advanced Certification in Deep Learning & Neural Network Applications",
      slug: "advanced-certification-in-deep-learning-neural-network-applications",
      href: "/courses/advanced-certification-in-deep-learning-neural-network-applications",
      durationHours: 120,
      mode: "Offline & Hybrid",
      image: "/images/course-module-1.jpg",
      description:
        "Integrated 120-hour programme (80h AI & ML Foundations + 40h Deep Learning) covering Neural Networks, CNNs for Computer Vision, RNN/LSTM/GRU and API deployment.",
      priceFormatted: "₹55,000 + GST",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [
        "80h ML Foundation + 40h Deep Learning Specialization (13 Modules)",
        "CNNs, Transfer Learning, RNN, LSTM & GRU Sequence Models",
        "2 Assessed Capstones: Foundation ML & Deep Learning Capstone",
      ],
      whoThisIsFor: ["CS / IT Graduates", "ML Engineers", "Researchers"],
    },
  ] as CdacCourseCard[],
};

export const CDAC_JOURNEY_STEPS = [
  {
    num: "01",
    title: "Counselling & Track Match",
    description:
      "A 1-on-1 counselling session aligns your academic background and career goal to the right C\u2011DAC ACTS certification.",
  },
  {
    num: "02",
    title: "Foundation & Core Labs",
    description:
      "Build hands-on fluency in Python, SQL, Linux, or ML foundations through instructor-led sessions at Akurdi or hybrid.",
  },
  {
    num: "03",
    title: "C\u2011DAC Specialization & Capstones",
    description:
      "Complete C\u2011DAC conducted modules, real-world architecture labs, and assessed capstone deliverables.",
  },
  {
    num: "04",
    title: "Certify & Interview Prep",
    description:
      "Earn your certification alongside portfolio reviews, mock technical interviews, and placement assistance.",
  },
];

export const CDAC_FAQS = [
  {
    question: "Which programmes are offered with C-DAC ACTS?",
    answer:
      "MindLyft AI offers four advanced certifications with C-DAC ACTS: Data Analytics with AI, Cloud Computing AWS Core, Agentic AI & Intelligent Automation, and Deep Learning & Neural Network Applications.",
  },
  {
    question: "What is the learning format and duration?",
    answer:
      "Each programme spans 120+ hours (typically 4 to 5 months) and is available in Offline classroom mode at our Akurdi, Pune campus as well as Hybrid mode.",
  },
  {
    question: "Are capstone projects and placement support included?",
    answer:
      "Yes. All four programmes include assessed industry-oriented capstone projects, portfolio guidance, mock interviews, and dedicated placement assistance.",
  },
];
