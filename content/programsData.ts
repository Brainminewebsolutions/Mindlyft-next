import type {
  BuilderCard,
  FaqItem,
  PortfolioProject,
  StatStripItem,
  TechLogoItem,
} from "@/content/coursePageData";
import type {
  ProgramFeeDetail,
  ProgramSyllabusModule,
  WhyMindLyftItem,
} from "@/content/agenticAiCourseData";

export interface StudentReviewItem {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface CourseProgramData {
  slug: string;
  title: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  launchingSoon?: boolean;
  certificateBadge?: string;
  pills: string[];
  instructorBadge?: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroNote: string;
  stats: StatStripItem[];
  outcomesHeading?: string;
  outcomesHighlight?: string;
  outcomesSubtext?: string;
  outcomes?: string[];
  builderCards?: BuilderCard[];
  portfolioProjects?: PortfolioProject[];
  syllabusSubtitle?: string;
  syllabusModules?: ProgramSyllabusModule[];
  techStack?: TechLogoItem[];
  feeAmount: string;
  feeNote: string;
  feeDetails: ProgramFeeDetail[];
  whyMindLyft?: WhyMindLyftItem[];
  instructor?: {
    name: string;
    bio: string;
    teachingBadge: string;
    enquiryTitle: string;
    enquiryDescription: string;
  };
  careerRolesTitle?: string;
  careerRoles?: string[];
  studentReviews?: StudentReviewItem[];
  faqs: FaqItem[];
}

const DEFAULT_TECH_STACK: TechLogoItem[] = [
  { name: "Python", icon: "/images/course-tech-python.png" },
  { name: "OpenAI", icon: "/images/course-tech-openai.png" },
  { name: "Llama", icon: "/images/course-tech-llama.png" },
  { name: "Mistral", icon: "/images/course-tech-mistral.png" },
  { name: "LangChain", icon: "/images/course-tech-langchain.png" },
  { name: "LangGraph", icon: "/images/course-tech-langgraph.png" },
  { name: "Hugging Face", icon: "/images/course-tech-huggingface.png" },
  { name: "FAISS", icon: "/images/course-tech-faiss.png", hideLabel: true },
  { name: "FastAPI", icon: "/images/course-tech-fastapi.png", hideLabel: true },
  { name: "Streamlit", icon: "/images/course-tech-streamlit.png" },
  { name: "Docker", icon: "/images/course-tech-docker.png" },
  { name: "Git & GitHub", icon: "/images/course-tech-github.png" },
];

const WHY_MINDLYFT_IN_PERSON = (hours: string): WhyMindLyftItem[] => [
  {
    number: "01",
    title: "Faculty with hands-on industry experience.",
    description:
      "Instructors bring practical experience into the classroom, so what you learn reflects how these systems are actually built.",
  },
  {
    number: "02",
    title: "A curriculum that tracks the industry.",
    description:
      "The syllabus covers tools in current production use, rather than material that stopped being current two years ago.",
  },
  {
    number: "03",
    title: "Real data, real projects.",
    description:
      "Every module builds toward applied work, ending in capstone projects rather than closed-book assessments.",
  },
  {
    number: "04",
    title: "Classroom teaching, not recorded video.",
    description: `All ${hours} are taught in person, so you can ask a question the moment you are stuck.`,
  },
  {
    number: "05",
    title: "Guest lectures from working professionals.",
    description:
      "Regular sessions on what is changing in the field right now.",
  },
];

const WHY_MINDLYFT_ONLINE: WhyMindLyftItem[] = [
  {
    number: "01",
    title: "Faculty with hands-on industry experience.",
    description:
      "Instructors bring practical experience into the classroom, so what you learn reflects how these systems are actually built.",
  },
  {
    number: "02",
    title: "A curriculum that tracks the industry.",
    description:
      "The syllabus covers tools in current production use, rather than material that stopped being current two years ago.",
  },
  {
    number: "03",
    title: "Real data, real projects.",
    description:
      "Every module builds toward applied work, ending in capstone projects rather than closed-book assessments.",
  },
  {
    number: "04",
    title: "Guest lectures from working professionals.",
    description:
      "Regular sessions on what is changing in the field right now.",
  },
];

const IIT_STUDENT_REVIEWS: StudentReviewItem[] = [
  {
    initials: "SA",
    name: "Sanket Khabiya",
    role: "Business Owner · MindLyft AI",
    quote:
      "Mindlyft AI is a great place for anyone looking to explore and upskill in the field of Artificial Intelligence. The facility is well-organized, the environment is professional, and the team is knowledgeable and supportive.",
  },
  {
    initials: "ME",
    name: "Megha Pathak",
    role: "Working Professional · MindLyft AI",
    quote:
      "Complete knowledge under one umbrella. Best educational institute.",
  },
  {
    initials: "CH",
    name: "Chakradhar Gore",
    role: "Working Professional · MindLyft AI",
    quote:
      "Awesome experience at MindLyft AI. Infrastructure is modern and all staff are supportive. Workshops are most informative and very helpful for practical learning.",
  },
  {
    initials: "BS",
    name: "BS Eknath",
    role: "Student · MindLyft AI",
    quote:
      "I highly recommend this program to anyone looking for quality education, practical learning, and excellent guidance. It was truly worth it.",
  },
  {
    initials: "RO",
    name: "Rohit Bhole",
    role: "Student · MindLyft AI",
    quote:
      "Physical campus in Akurdi provides a great environment for face-to-face mentorship and networking. Absolutely worth it for the hands-on project portfolio and community support.",
  },
  {
    initials: "AN",
    name: "Anuja Gangan",
    role: "Working Professional · MindLyft AI",
    quote:
      "MindLyft AI provides high-quality training with real-world applications. The workshops are insightful, and the guidance from mentors is outstanding.",
  },
];

const DR_PALLAVI_INSTRUCTOR = (hoursLabel: string) => ({
  name: "Dr. Pallavi Bangare",
  bio: "Dr. Pallavi Bangare, a highly experienced academician and AI Consultant. She has completed PhD from Pune University specially in Machine learning and security. Dr. Pallavi brings over 19 years of teaching/Corporate Training experience. In addition to her academic career, she has 3 years of hands-on experience.",
  teachingBadge: hoursLabel,
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
});

const MR_DIPAK_INSTRUCTOR = (hoursLabel: string) => ({
  name: "Mr. Dipak Ghule",
  bio: "With 8+ years of experience across the IT industry, data analytics, and professional training, Dipak brings a combination of industry experience and practical teaching expertise into the classroom. He has worked with organizations including Cybage Software and West Pharma.",
  teachingBadge: hoursLabel,
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
});

const KUCHE_GANESH_INSTRUCTOR = {
  name: "Kuche Ganesh",
  bio: "Kuche Ganesh is a Cybersecurity Professional, Researcher, and Trainer from Anantapur, Andhra Pradesh. He holds a Master of Science (M.Sc) in Cybersecurity and is currently pursuing a Ph.D. in Cybersecurity, with a focus on advancing research in cyber defense and emerging security technologies.",
  teachingBadge: "40 Hours Hybrid Program",
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
};

const AMAN_RAJ_INSTRUCTOR = {
  name: "Aman Raj",
  bio: "Aman Raj is a Cyber Security Instructor and Cloud Security Specialist with expertise in cybersecurity training, cloud technologies, and security operations. He has trained professionals from the Indian Army, CID, Cyber Police, NIC, NHAI, the Ministry of Power, Bhilai Steel Plant (SAIL), and other government organizations and public sector.",
  teachingBadge: "100-Hour Hybrid Learning Program",
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
};

const AJINKYA_PANDAY_INSTRUCTOR = {
  name: "Ajinkya Panday",
  bio: "Ajinkya Panday is a cybersecurity professional specializing in OT and ICS/SCADA security, with strong experience securing critical infrastructure and large-scale industrial systems. He has led major OT security initiatives, implemented ISO 27001 frameworks, and focuses on integrating technical controls with operational and regulatory requirements.",
  teachingBadge: "60 Hours Hybrid Program",
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
};

const AKURDI_CAMPUS =
  "2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035";

export const PROGRAMS_BY_SLUG: Record<string, CourseProgramData> = {
  "agentic-ai-llm-generative-ai-systems-program": {
    slug: "agentic-ai-llm-generative-ai-systems-program",
    title: "Agentic AI, LLM & Generative AI Systems Program",
    eyebrow: "COURSES  /  AGENTIC AI, LLMS & GENERATIVE AI",
    metaTitle:
      "Agentic AI, LLM & Generative AI Systems Program | MindLyft AI Akurdi, Pune",
    metaDescription:
      "120-hour offline classroom program in Akurdi, Pune across 5 modules and 38 lessons taught by Dr. Pallavi Bangare. Master Python, ML, Deep Learning, NLP, Transformers, LLMs, RAG, LangChain, LangGraph, and deployment.",
    description:
      "After completing this program, learners will be able to build Python applications professionally, develop Machine Learning models, work with Deep Learning and NLP, implement Transformers and LLMs, build AI Agents and Agentic AI systems, develop RAG-based enterprise applications, fine-tune LLMs with Hugging Face, build GenAI apps with LangChain & LangGraph, and deploy end-to-end AI solutions.",
    pills: [
      "120 hours",
      "Offline classroom",
      "English",
      "5 modules · 38 lessons",
      "₹80,000 + GST",
    ],
    instructorBadge: "Taught by Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "120 hours", label: "Of in-person teaching" },
      { value: "5 modules", label: "38 structured lessons" },
      { value: "English", label: "Classroom instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    outcomesHeading: "What you will be able to",
    outcomesHighlight: "build and deploy",
    outcomesSubtext:
      "Move step-by-step from Python fundamentals and Machine Learning to Deep Learning, Transformers, RAG, fine-tuning, and multi-step Agentic AI systems.",
    outcomes: [
      "Build Python applications professionally",
      "Develop Machine Learning models",
      "Work with Deep Learning and NLP",
      "Understand and implement Transformers and LLMs",
      "Build AI Agents and Agentic AI systems",
      "Develop RAG-based enterprise applications",
      "Fine-tune LLMs using Hugging Face ecosystem",
      "Build GenAI applications using LangChain and LangGraph",
      "Deploy end-to-end AI solutions",
    ],
    builderCards: [
      {
        title: "Final-year students & fresh graduates",
        description:
          "Start with Python Programming in Module 1 and graduate with deployed Machine Learning, NLP, RAG, and Agentic AI projects.",
        ctaLabel: "See a project you'd build →",
        targetPortfolioIndex: 0,
      },
      {
        title: "Working developers",
        description:
          "Add Transformers, Hugging Face fine-tuning, LangChain, LlamaIndex, and LangGraph agent workflows to your engineering stack.",
        ctaLabel: "See a project you'd build →",
        targetPortfolioIndex: 1,
      },
      {
        title: "Career switchers",
        description:
          "Follow a structured 120-hour in-person path from Python foundations to deploying real-world AI systems with PhD mentorship.",
        ctaLabel: "See a project you'd build →",
        targetPortfolioIndex: 2,
      },
    ],
    portfolioProjects: [
      {
        title: "Enterprise RAG Knowledge Assistant",
        description:
          "Load enterprise documents, build semantic embeddings, and deploy a Retrieval-Augmented Generation assistant with LangChain & LlamaIndex.",
        image: "/images/course-portfolio-1.jpg",
        tags: ["RAG", "LangChain", "LlamaIndex"],
      },
      {
        title: "Autonomous Multi-Step AI Agent",
        description:
          "Design stateful Agentic AI workflows using LangGraph that plan, invoke tools, maintain memory, and execute multi-step tasks.",
        image: "/images/course-portfolio-2.jpg",
        tags: ["Agentic AI", "LangGraph"],
      },
      {
        title: "Domain-Tuned LLM & ML Pipeline",
        description:
          "Fine-tune open-source Transformers using the Hugging Face ecosystem and ship end-to-end ML & GenAI deployments.",
        image: "/images/course-portfolio-3.jpg",
        tags: ["Hugging Face", "Fine-Tuning"],
      },
    ],
    syllabusSubtitle:
      "5 modules, 38 lessons, 120 hours — moving from Python Programming and Machine Learning to Deep Learning, NLP, Generative AI, RAG, LangChain, LangGraph, and Capstone Deployment.",
    syllabusModules: [
      {
        id: "module-1-python",
        number: "01",
        title: "PYTHON PROGRAMMING",
        lessonsLabel: "8 lessons",
        description:
          "Build strong programming foundations required for AI, ML, Data Science, and Generative AI.",
        units: [
          "Unit 1: Introduction to Python",
          "Unit 2: Operators & Decision Making",
          "Unit 3: Loops & Pattern Programs",
          "Unit 4: Data Structures",
          "Unit 5: Functions & Modules",
          "Unit 6: Object-Oriented Programming",
          "Unit 7: File Handling & Database",
          "Unit 8: Python Libraries for AI",
        ],
      },
      {
        id: "module-2-ml",
        number: "02",
        title: "MODULE 2: MACHINE LEARNING",
        lessonsLabel: "9 lessons",
        description:
          "Understand complete Machine Learning workflow and develop predictive AI models.",
        units: [
          "Unit 1: Introduction to AI & Machine Learning",
          "Unit 2: Mathematics for ML",
          "Unit 3: Data Preprocessing",
          "Unit 4: Supervised Learning Algorithms",
          "Unit 5: Unsupervised Learning",
          "Unit 6: Ensemble Learning",
          "Unit 7: Model Optimization",
          "Unit 8: ML Deployment Basics",
          "Unit 9: End-to-End ML Project",
        ],
      },
      {
        id: "module-3-dl-nlp",
        number: "03",
        title: "MODULE 3: DEEP LEARNING & NLP",
        lessonsLabel: "8 lessons",
        description:
          "Learn Neural Networks, Deep Learning architectures, and Natural Language Processing.",
        units: [
          "Unit 1: Introduction to Deep Learning",
          "Unit 2: Artificial Neural Networks (ANN)",
          "Unit 3: Convolutional Neural Networks (CNN)",
          "Unit 4: Recurrent Neural Networks (RNN & LSTM)",
          "Unit 5: NLP Fundamentals",
          "Unit 6: NLP with Embeddings",
          "Unit 7: Transformers Architecture",
          "Unit 8: NLP Projects",
        ],
      },
      {
        id: "module-4-genai-llm",
        number: "04",
        title: "MODULE 4: GENERATIVE AI & LLM ENGINEERING",
        lessonsLabel: "12 lessons",
        description:
          "Master Generative AI, Large Language Models, Agentic AI, RAG, and AI Application Development.",
        units: [
          "Unit 1: Introduction to Generative AI",
          "Unit 2: Prompt Engineering",
          "Unit 3: Large Language Models (LLMs)",
          "Unit 4: Transformers in Detail",
          "Unit 5: Hugging Face Ecosystem",
          "Unit 6: LangChain Framework",
          "Unit 7: Retrieval-Augmented Generation (RAG)",
          "Unit 8: Advanced RAG & Fine-Tuning",
          "Unit 9: LlamaIndex",
          "Unit 10: Agentic AI & AI Agents",
          "Unit 11: LangGraph for Agentic AI",
          "Unit 12: Generative AI Deployment",
        ],
      },
      {
        id: "module-5-capstone",
        number: "05",
        title: "MODULE 5: CAPSTONE PROJECTS & DEPLOYMENT",
        lessonsLabel: "1 lesson",
        description:
          "Develop real-world portfolio projects and prepare students for industry.",
        units: ["Tools & Technologies Covered"],
      },
    ],
    techStack: DEFAULT_TECH_STACK,
    feeAmount: "₹80,000",
    feeNote:
      "Covers 120 hours of live in-person classroom instruction, 5 modules across 38 lessons, hands-on projects, and capstone mentorship at our Akurdi campus.",
    feeDetails: [
      { label: "Duration", value: "120 hours across 5 modules and 38 lessons" },
      { label: "Mode", value: "Offline classroom" },
      { label: "Language", value: "English" },
      { label: "Instructor", value: "Dr. Pallavi Bangare" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("120 hours"),
    instructor: DR_PALLAVI_INSTRUCTOR("120 Hours of In-Person Teaching"),
    faqs: [
      {
        question:
          "How long is the Agentic AI, LLM & Generative AI Systems Program?",
        answer:
          "The program spans 120 hours of live, in-person classroom teaching structured across 5 comprehensive modules and 38 lessons.",
      },
      {
        question: "What is the mode and language of instruction?",
        answer:
          "All 120 hours are delivered in Offline classroom mode in English at our Akurdi, Pune campus.",
      },
      {
        question: "What is the programme fee?",
        answer:
          "The programme fee is ₹80,000 + GST. You can enrol directly or talk to a counsellor about upcoming batch dates and payment options.",
      },
      {
        question: "Who teaches the program?",
        answer:
          "The program is taught by Dr. Pallavi Bangare, PhD from Pune University in Machine Learning and Security with 19+ years of teaching/corporate training experience.",
      },
    ],
  },

  "advanced-artificial-intelligence-machine-learning-certification-program": {
    slug: "advanced-artificial-intelligence-machine-learning-certification-program",
    title:
      "Advanced Artificial Intelligence & Machine Learning Certification Program",
    eyebrow: "COURSES  /  ADVANCED AI & MACHINE LEARNING",
    metaTitle:
      "Advanced AI & Machine Learning Certification Program | MindLyft AI",
    metaDescription:
      "150-hour offline classroom certification in Akurdi, Pune across 11 modules and 19 lessons taught by Dr. Pallavi Bangare. Master AI, ML, Deep Learning, NLP, Generative AI, AI Agents, and MLOps.",
    description:
      "This comprehensive certification program is designed to equip learners with advanced knowledge and practical skills in Artificial Intelligence (AI), Machine Learning (ML), Deep Learning, Natural Language Processing (NLP), and Predictive Analytics. Participants gain hands-on experience through real-world projects, case studies, and AI model development.",
    pills: [
      "150 hours",
      "Offline classroom",
      "English",
      "11 modules · 19 lessons",
      "₹80,000 + GST",
    ],
    instructorBadge: "Taught by Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "150 hours", label: "Of in-person teaching" },
      { value: "11 modules", label: "19 structured lessons" },
      { value: "English", label: "Classroom instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    outcomesHeading: "Master AI and become",
    outcomesHighlight: "Career Ready",
    outcomesSubtext:
      "Build end-to-end expertise across Python, Statistics, Machine Learning, Deep Learning, NLP, Generative AI, AI Agents, and Cloud MLOps deployment.",
    outcomes: [
      "Fundamentals of AI, ML & Responsible AI",
      "Python & Statistical Analysis for AI/ML",
      "Supervised & Unsupervised ML Algorithms",
      "Customer Segmentation & Sales Prediction",
      "Deep Learning, Image Classification & Object Detection",
      "NLP Chatbots & Sentiment Analysis",
      "Generative AI & Custom Knowledge Chatbots",
      "AI Agents, RAG & Multi-Agent Systems",
      "Cloud ML Model Deployment, MLOps & Capstone",
    ],
    syllabusSubtitle:
      "11 modules, 19 lessons, 150 hours — covering AI & ML foundations, Python, Statistics, Deep Learning, NLP, Generative AI, AI Agents, MLOps, and Career Opportunities.",
    syllabusModules: [
      {
        id: "aiml-m1",
        number: "01",
        title: "Module 1: Introduction to Artificial Intelligence & Machine Learning",
        lessonsLabel: "Foundations & Practical",
        description:
          "Fundamentals of AI and ML, Types of Artificial Intelligence, AI Applications Across Industries, Machine Learning Workflow, Data Science Lifecycle, AI Ethics and Responsible AI.",
        units: [
          "Setting up Python Environment",
          "AI & ML Project Workflow",
        ],
      },
      {
        id: "aiml-m2",
        number: "02",
        title: "Module 2: Python for AI & Machine Learning",
        lessonsLabel: "1 lesson",
        description: "Hands-on Python programming for AI and Machine Learning.",
        units: ["Practical: Python for AI & ML"],
      },
      {
        id: "aiml-m3",
        number: "03",
        title: "Module 3: Statistics & Mathematics for Machine Learning",
        lessonsLabel: "1 lesson",
        description: "Core statistical and mathematical foundations for ML.",
        units: ["Practical: Statistical Analysis using Python"],
      },
      {
        id: "aiml-m4",
        number: "04",
        title: "Module 4: Machine Learning Algorithms",
        lessonsLabel: "1 lesson",
        description: "Core supervised and unsupervised Machine Learning models.",
        units: [
          "Practical: Customer Segmentation Project",
          "Sales Prediction Model",
        ],
      },
      {
        id: "aiml-m5",
        number: "05",
        title: "Module 5: Advanced Machine Learning",
        lessonsLabel: "1 lesson",
        description: "Advanced predictive modeling and optimization techniques.",
        units: ["Practical: Predictive Analytics Project"],
      },
      {
        id: "aiml-m6",
        number: "06",
        title: "Module 6: Deep Learning",
        lessonsLabel: "1 lesson",
        description: "Neural networks and computer vision architectures.",
        units: [
          "Practical: Image Classification Project",
          "Object Detection Basics",
        ],
      },
      {
        id: "aiml-m7",
        number: "07",
        title: "Module 7: Natural Language Processing (NLP)",
        lessonsLabel: "1 lesson",
        description: "Text processing, sentiment analysis, and conversational AI.",
        units: [
          "Practical: Chatbot Development",
          "Sentiment Analysis Project",
        ],
      },
      {
        id: "aiml-m8",
        number: "08",
        title: "Module 8: Generative AI & Large Language Models",
        lessonsLabel: "1 lesson",
        description: "Building Generative AI assistants and custom chatbots.",
        units: [
          "Practical: AI Assistant Development",
          "Custom Knowledge Chatbot",
        ],
      },
      {
        id: "aiml-m9",
        number: "09",
        title: "Module 9: AI Agents & Autonomous Systems",
        lessonsLabel: "8 lessons",
        description:
          "Design and deploy LLM-powered agents, RAG pipelines, and multi-agent systems.",
        units: [
          "Introduction to AI Agents",
          "Large Language Model (LLM) Powered Agents",
          "Agent Development Frameworks",
          "AI Agent Applications",
          "Retrieval-Augmented Generation (RAG) for Agents",
          "Multi-Agent Systems",
          "Agent Deployment & Monitoring",
          "Practical Projects",
        ],
      },
      {
        id: "aiml-m10",
        number: "10",
        title: "Module 10: AI Model Deployment & MLOps",
        lessonsLabel: "4 lessons",
        description:
          "Production cloud deployment, industry projects, internship, and certification.",
        units: [
          "Practical: Deploy ML Model on Cloud",
          "Industry Projects",
          "Internship & Capstone Project",
          "Certifications",
        ],
      },
      {
        id: "aiml-m11",
        number: "11",
        title: "Module 11: Career Opportunities & Readiness",
        lessonsLabel: "Career Track",
        description:
          "Targeted preparation for top AI, ML, Data Science, and GenAI industry roles.",
        units: [
          "AI Engineer & Machine Learning Engineer",
          "Data Scientist & NLP Engineer",
          "Generative AI Developer & AI Consultant",
        ],
      },
    ],
    techStack: DEFAULT_TECH_STACK,
    careerRolesTitle: "Career Opportunities",
    careerRoles: [
      "AI Engineer",
      "Machine Learning Engineer",
      "Data Scientist",
      "NLP Engineer",
      "AI Research Associate",
      "Business Intelligence Analyst",
      "Predictive Analytics Specialist",
      "Generative AI Developer",
      "AI Consultant",
    ],
    feeAmount: "₹80,000",
    feeNote:
      "Covers 150 hours of live in-person classroom instruction across 11 modules and 19 lessons, industry projects, internship & capstone mentorship.",
    feeDetails: [
      { label: "Duration", value: "150 hours across 11 modules and 19 lessons" },
      { label: "Mode", value: "Offline classroom" },
      { label: "Language", value: "English" },
      { label: "Instructor", value: "Dr. Pallavi Bangare" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("150 hours"),
    instructor: DR_PALLAVI_INSTRUCTOR("150 Hours of In-Person Teaching"),
    faqs: [
      {
        question: "How long is the Advanced AI & ML Certification Program?",
        answer:
          "The program runs for 150 hours in offline classroom mode across 11 modules and 19 structured lessons.",
      },
      {
        question: "What career roles does this program prepare me for?",
        answer:
          "Graduates are prepared for roles including AI Engineer, Machine Learning Engineer, Data Scientist, NLP Engineer, Generative AI Developer, and AI Consultant.",
      },
      {
        question: "What is the programme fee?",
        answer:
          "The programme fee is ₹80,000 + GST. Contact our admissions team for upcoming batch dates and counselling.",
      },
    ],
  },

  "75-hours-course-for-non-technical": {
    slug: "75-hours-course-for-non-technical",
    title: "75 Hours Course for Non-Technical",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "75 Hours AI in Cyber Security (Non-Technical) | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "75-hour online Cybersecurity Skilling Program for non-technical learners with Joint MindLyft AI and C3iHub, IIT Kanpur certificate, led by Dr. Pallavi Bangare.",
    description:
      "The Cybersecurity Skilling Program is a comprehensive, beginner-friendly course designed for students and professionals with little or no technical background. It builds a strong foundation in cyber awareness, digital safety, cybercrime prevention, and online privacy through real-world case studies and hands-on lab simulations.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: [
      "75 hours",
      "Online",
      "English",
      "8 modules · 8 lessons",
      "₹50,000",
    ],
    instructorBadge: "Lead instructor: Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Joint MindLyft AI and C3iHub, IIT Kanpur certificate included.",
    stats: [
      { value: "75 hours", label: "Live online training" },
      { value: "8 modules", label: "8 structured lessons" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹50,000", label: "Programme fee" },
    ],
    syllabusSubtitle:
      "Course syllabus — 8 modules, 75 hours designed for non-technical learners to master cyber hygiene, fraud prevention, and digital safety.",
    syllabusModules: [
      {
        id: "iit-nt-1",
        number: "01",
        title: "Cyber Crime & Cyber Hygiene",
        lessonsLabel: "1 lesson",
        description:
          "Understand the fundamentals of cybercrime, cyber laws, phishing, vishing, and smishing while learning essential cyber hygiene practices to stay safe online.",
        units: ["Understanding Cyber Threats & Digital Safety"],
      },
      {
        id: "iit-nt-2",
        number: "02",
        title: "Social Media Threats & Cyberbullying",
        lessonsLabel: "1 lesson",
        description:
          "Learn to identify fake profiles, deepfakes, cyberbullying, romance scams, and social engineering attacks while practicing safe social media usage.",
        units: ["Recognizing Online Scams & Social Engineering"],
      },
      {
        id: "iit-nt-3",
        number: "03",
        title: "Identity Theft & Personal Data Leaks",
        lessonsLabel: "1 lesson",
        description:
          "Explore how personal information is compromised through data breaches, credential theft, SIM fraud, and QR scams, along with techniques to protect your digital identity.",
        units: ["Protecting Personal Information & Digital Identity"],
      },
      {
        id: "iit-nt-4",
        number: "04",
        title: "Online Financial Frauds & Digital Payment Security",
        lessonsLabel: "1 lesson",
        description:
          "Understand UPI frauds, fake banking apps, card skimming, investment scams, and secure digital payment practices to safeguard financial transactions.",
        units: ["Securing Online Transactions & Banking"],
      },
      {
        id: "iit-nt-5",
        number: "05",
        title: "Women & Child Online Safety",
        lessonsLabel: "1 lesson",
        description:
          "Develop awareness of online grooming, privacy risks, cyber harassment, and safe digital practices to ensure a secure online experience for women and children.",
        units: ["Building a Safer Online Environment"],
      },
      {
        id: "iit-nt-6",
        number: "06",
        title: "Dark Web, Cyber Terrorism & Illegal Activities",
        lessonsLabel: "1 lesson",
        description:
          "Gain insights into the dark web, cyber terrorism, digital extortion, and illegal online activities while understanding safe browsing and security measures.",
        units: ["Exploring Hidden Cyber Risks & Threats"],
      },
      {
        id: "iit-nt-7",
        number: "07",
        title: "Best Practices for Cyber Hygiene",
        lessonsLabel: "1 lesson",
        description:
          "Learn essential cybersecurity habits including smartphone security, password management, network safety, safe browsing, and device protection techniques.",
        units: ["Developing Secure Digital Habits"],
      },
      {
        id: "iit-nt-8",
        number: "08",
        title: "Awareness on Ransomware",
        lessonsLabel: "1 lesson",
        description:
          "Understand how ransomware attacks work, their impact, prevention strategies, malware basics, and incident response through practical awareness exercises.",
        units: ["Understanding, Preventing & Responding to Ransomware"],
      },
    ],
    careerRolesTitle: "Careers this certification leads to",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Consultant",
      "Cloud Security Associate",
      "Threat Intelligence Analyst",
      "Security Operations Executive",
      "Risk & Compliance Analyst",
      "Digital Forensics Associate",
      "Information Security Associate",
    ],
    feeAmount: "₹50,000",
    feeNote:
      "Includes 75 hours of online instruction across 8 modules and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Duration", value: "75 hours across 8 modules and 8 lessons" },
      { label: "Mode", value: "Online" },
      { label: "Language", value: "English" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Lead instructor", value: "Dr. Pallavi Bangare" },
      { label: "Fees", value: "₹50,000" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    instructor: DR_PALLAVI_INSTRUCTOR("75 Hours Online Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Do I need a technical background for this 75-hour course?",
        answer:
          "No. This course is specifically designed for students and professionals with little or no technical background.",
      },
      {
        question: "What certificate do I receive?",
        answer:
          "You receive the Joint MindLyft AI and C3iHub, IIT Kanpur certificate upon successful completion.",
      },
      {
        question: "Not sure if this is the right cybersecurity level?",
        answer:
          "MindLyft AI runs five cyber security courses at different levels and price points. Book a free counselling call to match you to the right one at no cost.",
      },
    ],
  },

  "75-hours-course-for-technical": {
    slug: "75-hours-course-for-technical",
    title: "75 Hours Course for Technical",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "75 Hours AI in Cyber Security (Technical) | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "75-hour online technical Cybersecurity Skilling Program covering system, network, application security, cryptography, and OS protection with Joint MindLyft AI & C3iHub IIT Kanpur certificate.",
    description:
      "The Cybersecurity Skilling Program (Technical Course) is a comprehensive online program designed to provide both foundational and practical expertise in modern cybersecurity. Covering system security, network security, application security, cryptography, and operating system protection, it combines theoretical concepts with hands-on virtual lab exercises.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: [
      "75 hours",
      "Online",
      "English",
      "6 modules · 6 lessons",
      "₹40,900",
    ],
    instructorBadge: "Lead instructor: Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Joint MindLyft AI and C3iHub, IIT Kanpur certificate included.",
    stats: [
      { value: "75 hours", label: "Live online training" },
      { value: "6 modules", label: "6 structured lessons" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹40,900", label: "Programme fee" },
    ],
    syllabusSubtitle:
      "Course syllabus — 6 modules, 75 hours covering system, network, application security, encryption, and OS protection.",
    syllabusModules: [
      {
        id: "iit-t-1",
        number: "01",
        title: "Introduction to Cybersecurity",
        lessonsLabel: "1 lesson",
        description:
          "Build a strong foundation in cybersecurity by understanding core security principles, common cyber threats, attack methodologies, and real-world cyber incidents.",
        units: ["Cybersecurity Fundamentals"],
      },
      {
        id: "iit-t-2",
        number: "02",
        title: "Cyber Threat Landscape",
        lessonsLabel: "1 lesson",
        description:
          "Explore today's evolving cyber threat landscape, including malware, phishing, social engineering, cyber fraud, and cybersecurity regulations.",
        units: ["Modern Cyber Threats & Attack Techniques"],
      },
      {
        id: "iit-t-3",
        number: "03",
        title: "Data Protection & Encryption",
        lessonsLabel: "1 lesson",
        description:
          "Learn how encryption, secure backups, and information security practices protect sensitive personal and organizational data.",
        units: ["Data Security & Encryption Techniques"],
      },
      {
        id: "iit-t-4",
        number: "04",
        title: "Securing Digital Devices & Networks",
        lessonsLabel: "1 lesson",
        description:
          "Understand how to secure devices, wireless networks, web communications, and digital infrastructure using modern security technologies.",
        units: ["Network & Device Security"],
      },
      {
        id: "iit-t-5",
        number: "05",
        title: "Application Security",
        lessonsLabel: "1 lesson",
        description:
          "Discover secure software development practices and learn how to identify and mitigate common web application vulnerabilities.",
        units: ["Secure Application Development"],
      },
      {
        id: "iit-t-6",
        number: "06",
        title: "OS Protection Fundamentals",
        lessonsLabel: "1 lesson",
        description:
          "Gain practical knowledge of operating system security, user management, endpoint protection, and common system-level cyber threats.",
        units: ["Operating System Security"],
      },
    ],
    careerRolesTitle: "Careers this certification leads to",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Consultant",
      "Cloud Security Associate",
      "Threat Intelligence Analyst",
      "Security Operations Executive",
      "Risk & Compliance Analyst",
      "Digital Forensics Associate",
      "Information Security Associate",
    ],
    feeAmount: "₹40,900",
    feeNote:
      "Includes 75 hours of online technical training across 6 modules and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Duration", value: "75 hours across 6 modules and 6 lessons" },
      { label: "Mode", value: "Online" },
      { label: "Language", value: "English" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Lead instructor", value: "Dr. Pallavi Bangare" },
      { label: "Fees", value: "₹40,900" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    instructor: DR_PALLAVI_INSTRUCTOR("75 Hours Online Technical Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Who is the 75 Hours Technical Course designed for?",
        answer:
          "It is designed for technical learners and IT students/professionals looking to build expertise in system security, network security, cryptography, application security, and OS protection.",
      },
      {
        question: "What certificate is awarded?",
        answer:
          "Learners earn the Joint MindLyft AI and C3iHub, IIT Kanpur certificate.",
      },
    ],
  },

  "ai-assisted-software-development-automation": {
    slug: "ai-assisted-software-development-automation",
    title: "AI-Assisted Software Development & Automation",
    eyebrow: "COURSES  /  SOFTWARE DEVELOPMENT & AUTOMATION",
    metaTitle: "AI-Assisted Software Development & Automation | MindLyft AI",
    metaDescription:
      "120-hour live online program in English on AI-Assisted Software Development & Automation at MindLyft AI. Enrolment opens soon.",
    description:
      "Master AI-assisted software engineering workflows, automated code generation, testing, CI/CD pipelines, and intelligent developer automation across 120 hours of live teaching.",
    launchingSoon: true,
    pills: ["Launching Soon", "120 hours", "Online", "English", "₹80,000 + GST"],
    primaryCtaLabel: "Enquire about the next batch",
    secondaryCtaLabel: "Talk to a counsellor",
    heroNote: "Enrolment opens soon — register your interest for early cohort updates.",
    stats: [
      { value: "120 hours", label: "Of live teaching" },
      { value: "Online", label: "Interactive format" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "120 hours of live online teaching in English. Enrolment opens soon — talk to a counsellor about upcoming batch dates and curriculum.",
    feeDetails: [
      { label: "Duration", value: "120 hours" },
      { label: "Mode", value: "Online" },
      { label: "Language", value: "English" },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    faqs: [
      {
        question: "When do enrolments open for AI-Assisted Software Development & Automation?",
        answer:
          "Enrolment opens soon. Submit the enquiry form or talk to a counsellor to receive upcoming batch dates and syllabus updates.",
      },
      {
        question: "What is the duration and mode?",
        answer: "The program is 120 hours delivered in live Online mode in English.",
      },
    ],
  },

  "professional-prompt-engineering-ai-communication": {
    slug: "professional-prompt-engineering-ai-communication",
    title: "Professional Prompt Engineering & AI Communication",
    eyebrow: "COURSES  /  PROMPT ENGINEERING & AI COMMUNICATION",
    metaTitle: "Professional Prompt Engineering & AI Communication | MindLyft AI",
    metaDescription:
      "120-hour hybrid classroom program in Akurdi, Pune on Professional Prompt Engineering & AI Communication. Enrolment opens soon.",
    description:
      "Learn structured prompt engineering, enterprise AI communication workflows, evaluation frameworks, and applied generative AI productivity across 120 hours of hybrid classroom teaching.",
    launchingSoon: true,
    pills: [
      "Launching Soon",
      "120 hours",
      "Hybrid classroom",
      "English",
      "₹80,000 + GST",
    ],
    primaryCtaLabel: "Enquire about the next batch",
    secondaryCtaLabel: "Talk to a counsellor",
    heroNote: "Enrolment opens soon — register your interest for early cohort updates.",
    stats: [
      { value: "120 hours", label: "Of in-person & hybrid teaching" },
      { value: "Hybrid", label: "Classroom mode" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "120 hours in Hybrid classroom mode at our Akurdi, Pune campus. Enrolment opens soon.",
    feeDetails: [
      { label: "Duration", value: "120 hours" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("120 hours"),
    faqs: [
      {
        question: "What is the mode of instruction?",
        answer:
          "The program runs in Hybrid classroom mode at our Akurdi, Pune campus across 120 hours in English.",
      },
      {
        question: "When does the next batch start?",
        answer:
          "Enrolment opens soon. Talk to a counsellor or submit the enquiry form for upcoming cohort dates.",
      },
    ],
  },

  "ai-powered-data-analytics-business-intelligence": {
    slug: "ai-powered-data-analytics-business-intelligence",
    title: "AI-Powered Data Analytics & Business Intelligence",
    eyebrow: "COURSES  /  DATA ANALYTICS & BUSINESS INTELLIGENCE",
    metaTitle: "AI-Powered Data Analytics & Business Intelligence | MindLyft AI",
    metaDescription:
      "100-hour hybrid classroom program in Akurdi, Pune on AI-Powered Data Analytics & Business Intelligence. Enrolment opens soon.",
    description:
      "Build practical mastery in data analytics, business intelligence dashboards, SQL/Python workflows, and AI-assisted decision intelligence across 100 hours of hybrid classroom teaching.",
    launchingSoon: true,
    pills: [
      "Launching Soon",
      "100 hours",
      "Hybrid classroom",
      "English",
      "₹80,000 + GST",
    ],
    primaryCtaLabel: "Enquire about the next batch",
    secondaryCtaLabel: "Talk to a counsellor",
    heroNote: "Enrolment opens soon — register your interest for early cohort updates.",
    stats: [
      { value: "100 hours", label: "Of in-person & hybrid teaching" },
      { value: "Hybrid", label: "Classroom mode" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "100 hours in Hybrid classroom mode at our Akurdi, Pune campus. Enrolment opens soon.",
    feeDetails: [
      { label: "Duration", value: "100 hours" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("100 hours"),
    faqs: [
      {
        question: "How many hours is the AI-Powered Data Analytics & BI program?",
        answer:
          "The program is 100 hours taught in Hybrid classroom mode in English at our Akurdi campus.",
      },
    ],
  },

  "python-for-ai-intelligent-automation": {
    slug: "python-for-ai-intelligent-automation",
    title: "Python for AI & Intelligent Automation",
    eyebrow: "COURSES  /  PYTHON FOR AI & AUTOMATION",
    metaTitle: "Python for AI & Intelligent Automation | MindLyft AI",
    metaDescription:
      "Live online program in English on Python for AI & Intelligent Automation at MindLyft AI. Enrolment opens soon.",
    description:
      "Build strong Python foundations for AI workflows, APIs, scripting, and intelligent process automation in a focused live online format.",
    launchingSoon: true,
    pills: ["Launching Soon", "4 hours", "Online", "English", "₹80,000 + GST"],
    primaryCtaLabel: "Enquire about the next batch",
    secondaryCtaLabel: "Talk to a counsellor",
    heroNote: "Enrolment opens soon — register your interest for early cohort updates.",
    stats: [
      { value: "4 hours", label: "Live online teaching" },
      { value: "Online", label: "Interactive format" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "Live online teaching in English. Enrolment opens soon — talk to a counsellor for batch schedule details.",
    feeDetails: [
      { label: "Duration", value: "4 hours" },
      { label: "Mode", value: "Online" },
      { label: "Language", value: "English" },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    faqs: [
      {
        question: "When do enrolments open for Python for AI & Intelligent Automation?",
        answer:
          "Enrolment opens soon. Use the enquiry form or talk to a counsellor to get notified about upcoming batch dates.",
      },
    ],
  },

  "artificial-intelligence-for-business-non-technical-professionals": {
    slug: "artificial-intelligence-for-business-non-technical-professionals",
    title:
      "Artificial Intelligence for Business & Non-Technical Professionals",
    eyebrow: "COURSES  /  AI FOR BUSINESS PROFESSIONALS",
    metaTitle:
      "Artificial Intelligence for Business & Non-Technical Professionals | MindLyft AI",
    metaDescription:
      "120-hour hybrid classroom program in Akurdi, Pune designed for business leaders and non-technical professionals. Enrolment opens soon.",
    description:
      "Designed for managers, founders, and non-technical professionals to adopt AI tools, automate business workflows, evaluate AI ROI, and lead AI transformation initiatives across 120 hours of hybrid classroom teaching.",
    launchingSoon: true,
    pills: [
      "Launching Soon",
      "120 hours",
      "Hybrid classroom",
      "English",
      "₹80,000 + GST",
    ],
    primaryCtaLabel: "Enquire about the next batch",
    secondaryCtaLabel: "Talk to a counsellor",
    heroNote: "Enrolment opens soon — register your interest for early cohort updates.",
    stats: [
      { value: "120 hours", label: "Of in-person & hybrid teaching" },
      { value: "Hybrid", label: "Classroom mode" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "120 hours in Hybrid classroom mode at our Akurdi, Pune campus. Enrolment opens soon.",
    feeDetails: [
      { label: "Duration", value: "120 hours" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹80,000 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("120 hours"),
    faqs: [
      {
        question: "Do I need coding experience for AI for Business?",
        answer:
          "No coding experience is required. This program is tailored specifically for business leaders and non-technical professionals.",
      },
    ],
  },

  "fundamentals-of-data-analytics": {
    slug: "fundamentals-of-data-analytics",
    title: "Fundamentals Of Data Analytics",
    eyebrow: "COURSES  /  DATA ANALYTICS",
    metaTitle: "Fundamentals Of Data Analytics | MindLyft AI Akurdi, Pune",
    metaDescription:
      "30 hours live hybrid classroom training in Akurdi, Pune across 8 modules taught by Mr. Dipak Ghule. Master Excel, SQL, Power BI, Business Fundamentals & Gen AI Tools for ₹4,999 + GST.",
    description:
      "30 Hours Live Training across 8 structured modules with hands-on practice. Beginner level, simple practical learning with zero prior coding required covering Excel, SQL, Power BI, Business Fundamentals & Gen AI Tools.",
    pills: [
      "30 hours",
      "Hybrid classroom",
      "English",
      "8 modules · 8 lessons",
      "₹4,999 + GST",
    ],
    instructorBadge: "Taught by Mr. Dipak Ghule",
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "30 hours", label: "Of in-person & hybrid teaching" },
      { value: "8 modules", label: "8 structured lessons" },
      { value: "Beginner", label: "Zero prior coding required" },
      { value: "₹4,999 + GST", label: "Programme fee" },
    ],
    syllabusSubtitle:
      "8 modules, 8 lessons, 30 hours — covering Data Analytics, Databases, Excel, Data Cleaning, Power BI Visualization, Dashboards, and Mini Project.",
    syllabusModules: [
      {
        id: "fda-1",
        number: "01",
        title: "Introduction To Data Analytics",
        lessonsLabel: "1 lesson",
        description: "Core concepts, analytics lifecycle, and industry use cases.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-2",
        number: "02",
        title: "Understanding Data, Database & Business Problems",
        lessonsLabel: "1 lesson",
        description: "Data types, relational databases, SQL fundamentals, and framing business problems.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-3",
        number: "03",
        title: "Excel Fundamentals For Analytics",
        lessonsLabel: "1 lesson",
        description: "Essential Excel formulas, functions, and spreadsheet workflows.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-4",
        number: "04",
        title: "Data Cleaning & Preparation",
        lessonsLabel: "1 lesson",
        description: "Handling missing values, formatting, and preparing clean datasets.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-5",
        number: "05",
        title: "Excel Based Data Analysis",
        lessonsLabel: "1 lesson",
        description: "Pivot tables, lookups, and exploratory analysis in Excel.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-6",
        number: "06",
        title: "Power BI Data Analysis & Visualization",
        lessonsLabel: "1 lesson",
        description: "Connecting data sources, modeling, and visual storytelling in Power BI.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-7",
        number: "07",
        title: "Analytical Dashboard Development",
        lessonsLabel: "1 lesson",
        description: "Designing interactive KPI dashboards for business stakeholders.",
        units: ["Topics & Overview"],
      },
      {
        id: "fda-8",
        number: "08",
        title: "Mini Project & Business Insights",
        lessonsLabel: "1 lesson",
        description: "End-to-end analytics mini project presenting actionable insights.",
        units: ["Topics & Overview"],
      },
    ],
    feeAmount: "₹4,999",
    feeNote:
      "30 hours across 8 modules and 8 lessons in Hybrid classroom mode at our Akurdi campus, taught by Mr. Dipak Ghule.",
    feeDetails: [
      { label: "Duration", value: "30 hours across 8 modules and 8 lessons" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Instructor", value: "Mr. Dipak Ghule" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹4,999 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("30 hours"),
    instructor: MR_DIPAK_INSTRUCTOR("30 Hours of Teaching"),
    faqs: [
      {
        question: "Do I need prior coding experience for Fundamentals Of Data Analytics?",
        answer:
          "No. This is a beginner-level program with simple, practical learning and zero prior coding required.",
      },
      {
        question: "What tools are covered?",
        answer:
          "You will learn Excel, SQL, Power BI, Business Fundamentals, and Gen AI Tools across 8 structured modules.",
      },
    ],
  },

  "ai-tool-prompt-engineering-automation": {
    slug: "ai-tool-prompt-engineering-automation",
    title: "AI Tool, Prompt Engineering & Automation",
    eyebrow: "COURSES  /  AI TOOLS & AUTOMATION",
    metaTitle: "AI Tool, Prompt Engineering & Automation | MindLyft AI Akurdi, Pune",
    metaDescription:
      "30-hour hybrid classroom program in Akurdi, Pune across 7 modules taught by Dr. Pallavi Bangare. Master Prompt Engineering, Google AI Studio, Gemini, AI Productivity, and n8n automation for ₹4,999 + GST.",
    description:
      "100% Live Interactive Mentorship with Capstone Projects, Industry-Recognized Certification & Career Placement Guidance, and Lifetime Access to LMS, Prompts Library & Recording Library.",
    pills: [
      "30 hours",
      "Hybrid classroom",
      "English",
      "7 modules · 7 lessons",
      "₹4,999 + GST",
    ],
    instructorBadge: "Taught by Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "30 hours", label: "Of in-person & hybrid teaching" },
      { value: "7 modules", label: "7 structured lessons" },
      { value: "n8n & Gemini", label: "Hands-on automation" },
      { value: "₹4,999 + GST", label: "Programme fee" },
    ],
    syllabusSubtitle:
      "7 modules, 7 lessons, 30 hours — from Generative AI & Prompt Engineering to Google AI Studio, AI Productivity, Content Creation, and No-Code Automation with n8n.",
    syllabusModules: [
      {
        id: "atp-1",
        number: "01",
        title: "AI & Generative AI Fundamentals",
        lessonsLabel: "1 lesson",
        description: "Core concepts of AI, LLMs, and modern generative AI ecosystems.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-2",
        number: "02",
        title: "Prompt Engineering",
        lessonsLabel: "1 lesson",
        description: "Structured prompting frameworks, few-shot patterns, and output control.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-3",
        number: "03",
        title: "Google AI Studio & Gemini",
        lessonsLabel: "1 lesson",
        description: "Building practical workflows using Google AI Studio and Gemini models.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-4",
        number: "04",
        title: "AI For Professional Productivity",
        lessonsLabel: "1 lesson",
        description: "Applying AI assistants to documents, research, analysis, and daily work.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-5",
        number: "05",
        title: "AI Content Creation",
        lessonsLabel: "1 lesson",
        description: "Generating text, visual, and multimedia assets for professional use.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-6",
        number: "06",
        title: "No Code AI Automation With n8n",
        lessonsLabel: "1 lesson",
        description: "Building end-to-end automated workflows connecting apps and AI agents with n8n.",
        units: ["Topics Covered"],
      },
      {
        id: "atp-7",
        number: "07",
        title: "Capstone Project",
        lessonsLabel: "1 lesson",
        description: "Build and present a real-world AI automation capstone project.",
        units: ["Topics Covered"],
      },
    ],
    feeAmount: "₹4,999",
    feeNote:
      "30 hours across 7 modules and 7 lessons in Hybrid classroom mode at our Akurdi campus, taught by Dr. Pallavi Bangare.",
    feeDetails: [
      { label: "Duration", value: "30 hours across 7 modules and 7 lessons" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Instructor", value: "Dr. Pallavi Bangare" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹4,999 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("30 hours"),
    instructor: DR_PALLAVI_INSTRUCTOR("30 Hours of Teaching"),
    faqs: [
      {
        question: "What is included in AI Tool, Prompt Engineering & Automation?",
        answer:
          "30 hours of live mentorship across 7 modules including Prompt Engineering, Google AI Studio & Gemini, No-Code AI Automation with n8n, a Capstone Project, and lifetime access to LMS & Prompts Library.",
      },
    ],
  },

  "machine-learning-with-ai": {
    slug: "machine-learning-with-ai",
    title: "Machine Learning With AI",
    eyebrow: "COURSES  /  MACHINE LEARNING",
    metaTitle: "Machine Learning With AI | MindLyft AI Akurdi, Pune",
    metaDescription:
      "30-hour hybrid classroom program in Akurdi, Pune across 6 modules. Master AI & ML Fundamentals, Python, EDA, Regression, Classification, Unsupervised Learning, and AI-Assisted ML for ₹4,999 + GST.",
    description:
      "100% Live Interactive Mentorship with Capstone Projects, Industry-Recognized Certification & Career Placement Guidance, and Lifetime Access to LMS, Code Notebooks & Recording Library.",
    pills: [
      "30 hours",
      "Hybrid classroom",
      "English",
      "6 modules · 6 lessons",
      "₹4,999 + GST",
    ],
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "30 hours", label: "Of in-person & hybrid teaching" },
      { value: "6 modules", label: "6 structured lessons" },
      { value: "Code Notebooks", label: "Lifetime LMS access" },
      { value: "₹4,999 + GST", label: "Programme fee" },
    ],
    syllabusSubtitle:
      "6 modules, 6 lessons, 30 hours — covering AI & ML Fundamentals, Python & EDA, Regression, Classification, Unsupervised Learning, and AI-Assisted ML Final Project.",
    syllabusModules: [
      {
        id: "mlai-1",
        number: "01",
        title: "AI & Machine Learning Fundamentals",
        lessonsLabel: "1 lesson",
        description: "Core AI and Machine Learning paradigms, workflows, and problem framing.",
        units: ["Topics Covered"],
      },
      {
        id: "mlai-2",
        number: "02",
        title: "Python, Data Handling, EDA & Data Preparation",
        lessonsLabel: "1 lesson",
        description: "Exploratory data analysis, feature preparation, and Python data libraries.",
        units: ["Topics Covered"],
      },
      {
        id: "mlai-3",
        number: "03",
        title: "Regression",
        lessonsLabel: "1 lesson",
        description: "Linear and polynomial regression models, evaluation metrics, and tuning.",
        units: ["Topics Covered"],
      },
      {
        id: "mlai-4",
        number: "04",
        title: "Classification",
        lessonsLabel: "1 lesson",
        description: "Logistic regression, decision trees, ensembles, and classification metrics.",
        units: ["Topics Covered"],
      },
      {
        id: "mlai-5",
        number: "05",
        title: "Unsupervised Learning",
        lessonsLabel: "1 lesson",
        description: "Clustering, dimensionality reduction, and pattern discovery.",
        units: ["Topics Covered"],
      },
      {
        id: "mlai-6",
        number: "06",
        title: "AI-Assisted ML & Final Project",
        lessonsLabel: "1 lesson",
        description: "End-to-end Machine Learning capstone project accelerated with AI tools.",
        units: ["Topics Covered"],
      },
    ],
    feeAmount: "₹4,999",
    feeNote:
      "30 hours across 6 modules and 6 lessons in Hybrid classroom mode at our Akurdi campus.",
    feeDetails: [
      { label: "Duration", value: "30 hours across 6 modules and 6 lessons" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹4,999 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("30 hours"),
    faqs: [
      {
        question: "What does Machine Learning With AI cover?",
        answer:
          "Across 30 hours and 6 modules, you cover AI & ML fundamentals, Python & EDA, Regression, Classification, Unsupervised Learning, and an AI-Assisted ML final project.",
      },
    ],
  },

  "level-1-beginner-and-intermediate": {
    slug: "level-1-beginner-and-intermediate",
    title: "Level 1- Beginner and Intermediate",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "Level 1 - Beginner & Intermediate Cybersecurity | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "40-hour offline hybrid cybersecurity program with Joint MindLyft AI and C3iHub, IIT Kanpur certificate, led by Kuche Ganesh. Covers IT & OS Hardening, Networking, VAPT, Cloud Security, and Threat Intelligence.",
    description:
      "Build industry-ready skills in Cybersecurity, Artificial Intelligence, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a comprehensive hybrid learning experience designed for the digital age.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: ["40 hours", "Offline", "English", "5 modules", "₹60,000"],
    instructorBadge: "Lead instructor: Kuche Ganesh",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate included.",
    stats: [
      { value: "40 hours", label: "Hybrid learning experience" },
      { value: "5 modules", label: "Core security domains" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹60,000", label: "Programme fee" },
    ],
    outcomesHeading: "What you will",
    outcomesHighlight: "learn",
    outcomesSubtext:
      "Structured blend of classroom training, recorded learning, live online sessions, and expert mentorship.",
    outcomes: [
      "16 Hours Classroom Training by MindLyft Faculty",
      "10 Hours Recorded Learning Content",
      "8 Hours Live Online Sessions",
      "6 Hours Expert Sessions",
    ],
    syllabusSubtitle: "Course syllabus — 5 modules, 40 hours.",
    syllabusModules: [
      {
        id: "iit-l1-1",
        number: "01",
        title: "Module 1: Fundamentals of IT and OS Hardening",
        lessonsLabel: "Core Module",
        description: "Essential IT foundations and operating system hardening techniques.",
        units: ["Fundamentals of IT and OS Hardening"],
      },
      {
        id: "iit-l1-2",
        number: "02",
        title: "Module 2: Networking & Network Security",
        lessonsLabel: "Core Module",
        description: "Network architecture, protocols, and securing network perimeters.",
        units: ["Networking & Network Security"],
      },
      {
        id: "iit-l1-3",
        number: "03",
        title: "Module 3: VAPT (Web & API Based)",
        lessonsLabel: "Core Module",
        description: "Vulnerability assessment and penetration testing for web apps and APIs.",
        units: ["VAPT (Web & API Based)"],
      },
      {
        id: "iit-l1-4",
        number: "04",
        title: "Module 4: Cloud Computing & Security",
        lessonsLabel: "Core Module",
        description: "Securing cloud infrastructure, IAM, and workloads.",
        units: ["Cloud Computing & Security"],
      },
      {
        id: "iit-l1-5",
        number: "05",
        title: "Module 5: Incident Response and Threat Intelligence",
        lessonsLabel: "Core Module",
        description: "Detecting, analyzing, and responding to cyber threats and incidents.",
        units: ["Incident Response and Threat Intelligence"],
      },
    ],
    careerRolesTitle: "Careers this certification leads to",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Consultant",
      "Cloud Security Associate",
      "Threat Intelligence Analyst",
      "Security Operations Executive",
      "Risk & Compliance Analyst",
      "Digital Forensics Associate",
      "Information Security Associate",
    ],
    feeAmount: "₹60,000",
    feeNote:
      "Includes 40 hours of hybrid training (16h classroom, 10h recorded, 8h live online, 6h expert sessions) and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Duration", value: "40 hours across 5 modules" },
      { label: "Mode", value: "Offline (Hybrid learning blend)" },
      { label: "Language", value: "English" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Lead instructor", value: "Kuche Ganesh" },
      { label: "Fees", value: "₹60,000" },
    ],
    instructor: KUCHE_GANESH_INSTRUCTOR,
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "How are the 40 hours structured in Level 1?",
        answer:
          "The 40 hours include 16 hours of classroom training by MindLyft Faculty, 10 hours of recorded learning content, 8 hours of live online sessions, and 6 hours of expert sessions.",
      },
      {
        question: "What certificate is awarded?",
        answer: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate.",
      },
    ],
  },

  "level-2-advanced": {
    slug: "level-2-advanced",
    title: "Level 2 – Advanced",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "Level 2 – Advanced Cybersecurity | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "60-hour offline hybrid advanced cybersecurity program with C3iHub, IIT Kanpur and MindLyft AI led by Ajinkya Panday.",
    description:
      "Build industry-ready skills in Cybersecurity, Artificial Intelligence, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a comprehensive 60-hour hybrid learning experience designed for advanced learners.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: ["60 hours", "Offline", "English", "₹90,000"],
    instructorBadge: "Lead instructor: Ajinkya Panday",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate included.",
    stats: [
      { value: "60 hours", label: "Advanced hybrid training" },
      { value: "Offline", label: "Classroom + online blend" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹90,000", label: "Programme fee" },
    ],
    outcomesHeading: "Advanced hybrid",
    outcomesHighlight: "learning structure",
    outcomesSubtext:
      "Led by OT & ICS/SCADA security specialist Ajinkya Panday with classroom, recorded, and live online sessions.",
    outcomes: [
      "24 Hours Classroom Training by MindLyft Faculty",
      "15 Hours Recorded Learning Content",
      "12 Hours Live Online Sessions",
      "Hands-on OT, Cloud, Threat Intelligence & Security Operations",
    ],
    careerRolesTitle: "Careers this certification leads to",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Consultant",
      "Cloud Security Associate",
      "Threat Intelligence Analyst",
      "Security Operations Executive",
      "Risk & Compliance Analyst",
      "Digital Forensics Associate",
      "Information Security Associate",
    ],
    feeAmount: "₹90,000",
    feeNote:
      "Includes 60 hours of advanced cybersecurity training (24h classroom, 15h recorded, 12h live online) and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Duration", value: "60 hours" },
      { label: "Mode", value: "Offline (Hybrid learning blend)" },
      { label: "Language", value: "English" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Lead instructor", value: "Ajinkya Panday" },
      { label: "Fees", value: "₹90,000" },
    ],
    instructor: AJINKYA_PANDAY_INSTRUCTOR,
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "How is Level 2 – Advanced structured?",
        answer:
          "It spans 60 hours including 24 hours of classroom training by MindLyft Faculty, 15 hours of recorded learning content, and 12 hours of live online sessions.",
      },
    ],
  },

  "100-hour-hybrid-learning-program": {
    slug: "100-hour-hybrid-learning-program",
    title: "100-Hour Hybrid Learning Program",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "100-Hour Hybrid Learning Program | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "100-hour AI in Cybersecurity Professional Certification Program across 9 modules with Joint MindLyft AI and C3iHub, IIT Kanpur certificate, led by Aman Raj.",
    description:
      "The AI in Cybersecurity Professional Certification Program is designed to bridge the gap between academic learning and industry expectations. It provides a strong foundation in cybersecurity fundamentals while introducing AI governance, cloud security, threat intelligence, digital forensics, and modern security operations.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: [
      "100 hours",
      "Offline",
      "English",
      "9 modules · 9 lessons",
      "₹1,50,000",
    ],
    instructorBadge: "Lead instructor: Aman Raj",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate included.",
    stats: [
      { value: "100 hours", label: "Hybrid learning program" },
      { value: "9 modules", label: "9 structured lessons" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹1,50,000", label: "Programme fee" },
    ],
    outcomesHeading: "What you will",
    outcomesHighlight: "learn",
    outcomesSubtext:
      "Comprehensive 100-hour professional certification bridging academic knowledge and real-world security operations.",
    outcomes: [
      "100-Hour Hybrid Learning Experience",
      "Industry-Oriented Curriculum",
      "AI-Powered Cybersecurity Concepts",
      "Hands-On Practical Learning",
      "Real-World Security Case Studies",
      "Expert-Led Training Sessions",
      "Professional Certification",
      "Career-Focused Skill Development",
    ],
    syllabusSubtitle:
      "Course syllabus — 9 modules, 100 hours covering IT & OS Hardening, Networking, Governance, AI Security, OSINT & Dark Web, VAPT, Cloud Security, Incident Response, and Digital Forensics.",
    syllabusModules: [
      {
        id: "iit-100-1",
        number: "01",
        title: "Module 1: Fundamentals of IT & OS Hardening",
        lessonsLabel: "1 lesson",
        description: "Core IT infrastructure and operating system hardening.",
        units: ["Fundamentals of IT & OS Hardening"],
      },
      {
        id: "iit-100-2",
        number: "02",
        title: "Module 2: Networking & Network Security",
        lessonsLabel: "1 lesson",
        description: "Enterprise networking and defensive network security.",
        units: ["Networking & Network Security"],
      },
      {
        id: "iit-100-3",
        number: "03",
        title: "Module 3: Cyber Security & Governance",
        lessonsLabel: "1 lesson",
        description: "Security frameworks, compliance, and organizational governance.",
        units: ["Cyber Security & Governance"],
      },
      {
        id: "iit-100-4",
        number: "04",
        title: "Module 4: AI Security & Governance",
        lessonsLabel: "1 lesson",
        description: "Securing AI systems and managing AI risk & governance.",
        units: ["AI Security & Governance"],
      },
      {
        id: "iit-100-5",
        number: "05",
        title: "Module 5: OSINT & Dark Web Intelligence",
        lessonsLabel: "1 lesson",
        description: "Open-source intelligence and dark web threat monitoring.",
        units: ["OSINT & Dark Web Intelligence"],
      },
      {
        id: "iit-100-6",
        number: "06",
        title: "Module 6: VAPT (Web & API Security Testing)",
        lessonsLabel: "1 lesson",
        description: "Vulnerability assessment and penetration testing for web & APIs.",
        units: ["VAPT (Web & API Security Testing)"],
      },
      {
        id: "iit-100-7",
        number: "07",
        title: "Module 7: Cloud Computing & Security",
        lessonsLabel: "1 lesson",
        description: "Cloud architecture security and operational controls.",
        units: ["Cloud Computing & Security"],
      },
      {
        id: "iit-100-8",
        number: "08",
        title: "Module 8: Incident Response & Threat Intelligence",
        lessonsLabel: "1 lesson",
        description: "SOC incident response workflows and threat intelligence.",
        units: ["Incident Response & Threat Intelligence"],
      },
      {
        id: "iit-100-9",
        number: "09",
        title: "Module 9: Malware Analysis & Digital Forensics",
        lessonsLabel: "1 lesson",
        description: "Investigating malware and conducting digital forensic analysis.",
        units: ["Malware Analysis & Digital Forensics"],
      },
    ],
    careerRolesTitle: "Careers this certification leads to",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "Security Consultant",
      "Cloud Security Associate",
      "Threat Intelligence Analyst",
      "Security Operations Executive",
      "Risk & Compliance Analyst",
      "Digital Forensics Associate",
      "Information Security Associate",
    ],
    feeAmount: "₹1,50,000",
    feeNote:
      "Covers 100 hours across 9 modules and Joint MindLyft AI + C3iHub, IIT Kanpur professional certification.",
    feeDetails: [
      { label: "Duration", value: "100 hours across 9 modules and 9 lessons" },
      { label: "Mode", value: "Offline (Hybrid learning program)" },
      { label: "Language", value: "English" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Lead instructor", value: "Aman Raj" },
      { label: "Fees", value: "₹1,50,000" },
    ],
    instructor: AMAN_RAJ_INSTRUCTOR,
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Who leads the 100-Hour Hybrid Learning Program?",
        answer:
          "It is led by Aman Raj, Cyber Security Instructor and Cloud Security Specialist who has trained professionals from the Indian Army, CID, Cyber Police, NIC, NHAI, and public sector organizations.",
      },
    ],
  },

  test: {
    slug: "test",
    title: "test",
    eyebrow: "COURSES  /  MINDLYFT AI",
    metaTitle: "test | MindLyft AI",
    metaDescription: "20-hour hybrid classroom course taught by Mr. Dipak Ghule.",
    description: "test",
    pills: [
      "20 hours",
      "Hybrid classroom",
      "English",
      "2 modules · 2 lessons",
      "₹1 + GST",
    ],
    instructorBadge: "Taught by Mr. Dipak Ghule",
    primaryCtaLabel: "Enrol now",
    secondaryCtaLabel: "Enquire about the next batch",
    heroNote: "No payment needed for the demo.",
    stats: [
      { value: "20 hours", label: "Of in-person teaching" },
      { value: "2 modules", label: "2 lessons" },
      { value: "English", label: "Classroom instruction" },
      { value: "₹1 + GST", label: "Programme fee" },
    ],
    outcomesHeading: "What you will be able to",
    outcomesHighlight: "build",
    outcomes: ["testing done"],
    syllabusSubtitle: "2 modules, 2 lessons, 20 hours.",
    syllabusModules: [
      {
        id: "test-1",
        number: "01",
        title: "test",
        lessonsLabel: "1 lesson",
        description: "testinggg",
        units: ["first chapter"],
      },
      {
        id: "test-2",
        number: "02",
        title: "2",
        lessonsLabel: "1 lesson",
        description: "abc",
        units: ["second chapter"],
      },
    ],
    feeAmount: "₹1",
    feeNote: "20 hours across 2 modules and 2 lessons in Hybrid classroom mode.",
    feeDetails: [
      { label: "Duration", value: "20 hours across 2 modules and 2 lessons" },
      { label: "Mode", value: "Hybrid classroom" },
      { label: "Language", value: "English" },
      { label: "Instructor", value: "Mr. Dipak Ghule" },
      { label: "Campus", value: AKURDI_CAMPUS },
      { label: "Fees", value: "₹1 + GST" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("20 hours"),
    instructor: MR_DIPAK_INSTRUCTOR("20 Hours of Teaching"),
    faqs: [],
  },
};

