import type {
  BuilderCard,
  FaqItem,
  PortfolioProject,
  StatStripItem,
  TechLogoItem,
} from "@/content/coursePageData";

export interface ProgramSyllabusModule {
  id: string;
  number: string;
  title: string;
  lessonsLabel: string;
  description: string;
  units: ProgramSyllabusUnit[];
}

export type ProgramSyllabusUnit =
  | string
  | {
      title: string;
      topics: string[];
    };

export interface WhyMindLyftItem {
  number: string;
  title: string;
  description: string;
}

export interface ProgramFeeDetail {
  label: string;
  value: string;
}

export const AGENTIC_PROGRAM_HERO = {
  eyebrow: "COURSES  /  AGENTIC AI, LLMS & GENERATIVE AI",
  title: "Agentic AI, LLM & Generative AI Systems Program",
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
  note: "No payment needed for the demo.",
};

export const AGENTIC_PROGRAM_STATS: StatStripItem[] = [
  { value: "120 hours", label: "Of in-person teaching" },
  { value: "5 modules", label: "38 structured lessons" },
  { value: "English", label: "Classroom instruction" },
  { value: "₹80,000 + GST", label: "Programme fee" },
];

export const AGENTIC_LEARNING_OUTCOMES: string[] = [
  "Build Python applications professionally",
  "Develop Machine Learning models",
  "Work with Deep Learning and NLP",
  "Understand and implement Transformers and LLMs",
  "Build AI Agents and Agentic AI systems",
  "Develop RAG-based enterprise applications",
  "Fine-tune LLMs using Hugging Face ecosystem",
  "Build GenAI applications using LangChain and LangGraph",
  "Deploy end-to-end AI solutions",
];

export const AGENTIC_BUILDER_CARDS: BuilderCard[] = [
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
];

export const AGENTIC_PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Enterprise RAG Knowledge Assistant",
    description:
      "Load enterprise documents, build semantic embeddings, and deploy a Retrieval-Augmented Generation assistant with LangChain & LlamaIndex.",
    image: "/images/course-portfolio-1.webp",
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
];

export const AGENTIC_SYLLABUS_MODULES: ProgramSyllabusModule[] = [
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
];

export const AGENTIC_TECH_STACK: TechLogoItem[] = [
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

export const AGENTIC_FEE_DETAILS: ProgramFeeDetail[] = [
  { label: "Duration", value: "120 hours across 5 modules and 38 lessons" },
  { label: "Mode", value: "Offline classroom" },
  { label: "Language", value: "English" },
  { label: "Instructor", value: "Dr. Pallavi Bangare" },
  {
    label: "Campus",
    value:
      "2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035",
  },
  { label: "Fees", value: "₹80,000 + GST" },
];

export const AGENTIC_WHY_MINDLYFT: WhyMindLyftItem[] = [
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
    description:
      "All 120 hours are taught in person, so you can ask a question the moment you are stuck.",
  },
  {
    number: "05",
    title: "Guest lectures from working professionals.",
    description:
      "Regular sessions on what is changing in the field right now.",
  },
];

export const AGENTIC_INSTRUCTOR = {
  name: "Dr. Pallavi Bangare",
  role: "Academician, AI Consultant & Lead Instructor",
  bio: "Dr. Pallavi Bangare, a highly experienced academician and AI Consultant. She has completed PhD from Pune University specially in Machine learning and security. Dr. Pallavi brings over 19 years of teaching/Corporate Training experience. In addition to her academic career, she has 3 years of hands-on experience.",
  enquiryTitle: "Enquire about the next batch",
  enquiryDescription:
    "Talk to a counsellor about dates, fees and whether this programme fits where you are now.",
};

export const AGENTIC_FAQS: FaqItem[] = [
  {
    question: "How long is the Agentic AI, LLM & Generative AI Systems Program?",
    answer:
      "The program spans 120 hours of live, in-person classroom teaching structured across 5 comprehensive modules and 38 lessons.",
  },
  {
    question: "What is the mode and language of instruction?",
    answer:
      "All 120 hours are delivered in Offline classroom mode in English at our Akurdi, Pune campus (2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi).",
  },
  {
    question: "What is the programme fee?",
    answer:
      "The programme fee is ₹80,000 + GST. You can enrol directly or talk to a counsellor about upcoming batch dates and payment options.",
  },
  {
    question: "Who teaches the program?",
    answer:
      "The program is taught by Dr. Pallavi Bangare, who holds a PhD from Pune University in Machine Learning and Security and brings over 19 years of teaching/corporate training experience alongside 3 years of hands-on industry experience.",
  },
  {
    question: "What will I be able to build after completing this program?",
    answer:
      "You will be able to build professional Python applications, Machine Learning and Deep Learning/NLP models, Transformers and LLMs, RAG-based enterprise applications, fine-tuned models using Hugging Face, and Agentic AI systems with LangChain, LlamaIndex, and LangGraph.",
  },
  {
    question: "Do I get career support and a certificate?",
    answer:
      "Yes. Alongside capstone projects and deployment, you receive resume & LinkedIn support, GitHub portfolio reviews, mock technical interviews, and an official MindLyft AI completion certificate.",
  },
];
