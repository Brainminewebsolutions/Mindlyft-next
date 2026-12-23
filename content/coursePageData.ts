export interface StatLabelLine {
  highlight?: string;
  text: string;
}

export interface StatStripItem {
  value: string;
  label: string;
  subValue?: StatLabelLine;
  labelLines?: StatLabelLine[];
}

export const COURSE_HERO_BLOCK_1: StatStripItem = {
  value: "11–12 Weeks",
  label: "Approx. duration\nWeekdays, 5 days a week",
  labelLines: [
    { text: "Approx. duration" },
    { text: "Weekdays, 5 days a week" },
  ],
};

export const COURSE_HERO_BLOCK_3: StatStripItem = {
  value: "2 to 4 Hrs Daily",
  label: "Start: 2 hrs/day MindLyft AI\nAdvanced: 4 hrs/day C-DAC",
  labelLines: [
    { highlight: "Start:", text: "2 hrs/day MindLyft AI" },
    { highlight: "Advanced:", text: "4 hrs/day C-DAC" },
  ],
};

export const COURSE_HERO_BLOCK_4: StatStripItem = {
  value: "₹80,000",
  label: "Structured Program Fee",
};

/** Builds the 4 hero stat cards while preserving the course-specific Block 2 item. */
export function buildCourseHeroStats(block2: StatStripItem): StatStripItem[] {
  return [
    COURSE_HERO_BLOCK_1,
    block2,
    COURSE_HERO_BLOCK_3,
    COURSE_HERO_BLOCK_4,
  ];
}

export interface MarketInsightItem {
  boldPart: string;
  restPart: string;
  iconName: "trend" | "brain" | "users";
}

export interface BuilderCard {
  title: string;
  description: string;
  ctaLabel: string;
  targetPortfolioIndex: number;
}

export interface PortfolioProject {
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface CurriculumModule {
  id: string;
  title: string;
  hours: string;
  summary: string;
}

export interface TechLogoItem {
  name: string;
  icon: string;
  hideLabel?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COURSE_HERO = {
  eyebrow: "AGENTIC AI, LLMS & GENERATIVE AI  /  PUNE",
  headline: "Build AI systems, not just prompts.",
  description:
    "A 120-hour, mentor-led program where you go from Python to deployed AI agents: LLMs, RAG, LangChain, LangGraph and fine-tuning, taught live at our Akurdi campus.",
  pills: ["120 hrs live", "PhD-led faculty", "Real projects every module"],
  note: "No payment needed for the demo.",
};

export const HERO_STAT_STRIP: StatStripItem[] = [
  { value: "120 hours", label: "Live, instructor-led classes" },
  { value: "PhD-led", label: "Faculty" },
  { value: "Hands-on", label: "Projects and capstone" },
  { value: "₹0", label: "To re-attend with Jumbo Pass" },
];

export const MARKET_INSIGHTS: MarketInsightItem[] = [
  {
    boldPart: "AI is Pune's fastest-growing job segment",
    restPart: " in LinkedIn's 2026 jobs report.",
    iconName: "trend",
  },
  {
    boldPart: "Demand for GenAI and LLM skills rose 58%",
    restPart: " year on year in 2025.",
    iconName: "brain",
  },
  {
    boldPart: "Agentic AI talent is in short supply",
    restPart: ", according to NASSCOM's industry reporting.",
    iconName: "users",
  },
];

export const BUILDER_CARDS: BuilderCard[] = [
  {
    title: "Final-year students and fresh graduates",
    description:
      "Graduate with a portfolio of deployed AI projects. Start with basic Python or learn it in week one.",
    ctaLabel: "See a project you'd build →",
    targetPortfolioIndex: 0,
  },
  {
    title: "Working developers",
    description:
      "Add LLM, RAG and agent skills to your stack on a schedule that fits your job, and move into AI engineering roles.",
    ctaLabel: "See a project you'd build →",
    targetPortfolioIndex: 1,
  },
  {
    title: "Career switchers",
    description:
      "Get a guided path from Python basics to shipping your own AI application, with a mentor beside you.",
    ctaLabel: "See a project you'd build →",
    targetPortfolioIndex: 2,
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    title: "Ask-your-documents assistant",
    description:
      "Load PDFs or a knowledge base, embed it in a vector database and build a chatbot that answers with citations.",
    image: "/images/course-portfolio-1.webp",
    tags: ["RAG", "Vector search"],
  },
  {
    title: "Multi-step research agent",
    description:
      "Build an agent that plans, searches, calls tools and writes a report, with memory and error recovery.",
    image: "/images/course-portfolio-2.jpg",
    tags: ["LangGraph", "Memory"],
  },
  {
    title: "Domain-tuned model",
    description:
      "Fine-tune an open-source model for a specific task and compare it against a base model.",
    image: "/images/course-portfolio-3.jpg",
    tags: ["Hugging Face", "lora / PEFT"],
  },
];

export const MODULES_GROUP_ONE: CurriculumModule[] = [
  {
    id: "python-foundations",
    title: "PYTHON AND AI FOUNDATIONS",
    hours: "12 HRS",
    summary: "Python For AI, APIs, JSON, Notebooks, Git",
  },
  {
    id: "how-llms-work",
    title: "How LLMs Work",
    hours: "12 HRS",
    summary:
      "Tokenization, attention, structured prompting, system design patterns and API evaluation.",
  },
  {
    id: "embeddings-vectors",
    title: "Embeddings And Vector Databases",
    hours: "12 HRS",
    summary:
      "Semantic embeddings, chunking strategies, FAISS, ChromaDB indexing and similarity tuning.",
  },
  {
    id: "rag",
    title: "Retrieval-Augmented Generation (RAG)",
    hours: "16 HRS",
    summary:
      "Document loaders, hybrid search, context reranking, citations and production RAG chatbots.",
  },
];

export const MODULES_GROUP_TWO: CurriculumModule[] = [
  {
    id: "langchain",
    title: "BUILDING WITH LANGCHAIN",
    hours: "14 Hrs",
    summary: "Chains, Tools, Structured Outputs, Memory",
  },
  {
    id: "langgraph",
    title: "AGENTIC AI WITH LANGGRAPH",
    hours: "18 HRS",
    summary:
      "Stateful agent workflows, multi-step planning, tool execution, cycles and error recovery.",
  },
  {
    id: "fine-tuning",
    title: "FINE-TUNING WITH HUGGING FACE",
    hours: "14 HRS",
    summary:
      "Dataset preparation, LoRA / PEFT fine-tuning, open-source models and benchmark comparisons.",
  },
  {
    id: "eval-safety",
    title: "EVALUATION, SAFETY AND DEPLOYMENT",
    hours: "12 HRS",
    summary:
      "Guardrails, hallucination testing, FastAPI backends, Streamlit apps, Docker and monitoring.",
  },
  {
    id: "capstone",
    title: "CAPSTONE AND DEMO DAY",
    hours: "10 HRS",
    summary:
      "Build and deploy your flagship Agentic AI system on GitHub with faculty mentor feedback.",
  },
];

export const TECH_STACK_ITEMS: TechLogoItem[] = [
  { name: "Python", icon: "/images/course-tech-python.png" },
  { name: "Open Ai", icon: "/images/course-tech-openai.png" },
  { name: "Llama", icon: "/images/course-tech-llama.png" },
  { name: "Mistral", icon: "/images/course-tech-mistral.png" },
  { name: "LangChain", icon: "/images/course-tech-langchain.png" },
  { name: "LanGraph", icon: "/images/course-tech-langgraph.png" },
  { name: "Hugging Face", icon: "/images/course-tech-huggingface.png" },
  { name: "faiss", icon: "/images/course-tech-faiss.png", hideLabel: true },
  { name: "FastAPI", icon: "/images/course-tech-fastapi.png", hideLabel: true },
  { name: "Streamlit", icon: "/images/course-tech-streamlit.png" },
  { name: "Docker", icon: "/images/course-tech-docker.png" },
  { name: "Git & Github", icon: "/images/course-tech-github.png" },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need prior AI or coding experience?",
    answer:
      "Basic programming comfort helps. Module 1 covers the Python you need, and mentors help you catch up in the first weeks.",
  },
  {
    question: "Is the Program online or offline ?",
    answer:
      "Classes are taught live in person at our Akurdi, Pune campus (opposite Akurdi Railway Station, near PCCOE and DY Patil) for hands-on mentorship and code reviews.",
  },
  {
    question: "What is the total fee? Is EMI available?",
    answer:
      "We offer a single clear program fee covering 120 hours of instruction, projects, career support, and Jumbo Pass access, with flexible EMI options. Book a free demo or call +91 9960820303 for current cohort scholarship & EMI details.",
  },
  {
    question: "What will I be able to build at the end?",
    answer:
      "You will graduate with deployed production projects including an Ask-your-documents RAG chatbot, a multi-step LangGraph research agent, a domain-tuned Hugging Face model, and your capstone system on GitHub.",
  },
  {
    question: "Which tools and models will I use?",
    answer:
      "You will build with Python, OpenAI, Llama, Mistral, LangChain, LangGraph, Hugging Face, FAISS, FastAPI, Streamlit, Docker, and Git & GitHub.",
  },
  {
    question: "What certificate do I get?",
    answer:
      "You earn the official MindLyft AI Agentic AI, LLM & Generative AI Systems certificate, verified with a link to your deployed capstone project.",
  },
  {
    question: "Do you guarantee a job?",
    answer:
      "While no ethical institute guarantees placement, we provide dedicated career assistance including resume & LinkedIn optimization, GitHub portfolio reviews, mock technical interviews, and placement referrals for AI Engineer and GenAI Developer roles.",
  },
  {
    question: "What if I miss classes?",
    answer:
      "Your enrollment includes a free Jumbo Pass, allowing you to re-attend any missed module live in an upcoming cohort at ₹0 additional cost.",
  },
  {
    question: "What happens in the free demo class?",
    answer:
      "You experience a live hands-on session at our Akurdi campus with our PhD-led faculty, review the 120-hour roadmap, see sample agentic workflows, and discuss your career goals before enrolling.",
  },
  {
    question: "How is this different from the AI/ML course?",
    answer:
      "Our AI/ML certification emphasizes classical machine learning, statistical modeling, and neural foundations, whereas this 120-hour program focuses specifically on building modern Generative AI systems: LLMs, vector search, RAG, LangGraph agents, and fine-tuning.",
  },
];
