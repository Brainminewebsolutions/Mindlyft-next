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
import { CDAC_COURSES_BY_SLUG } from "@/content/cdacCoursesData";

export interface StudentReviewItem {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface CourseProgramBrochure {
  upcomingBatch: {
    startDate: string;
    days: string;
    time: string;
    duration: string;
    trainer: string;
  };
  placementSupport: {
    assistance: string;
    commitment: string;
    note: string;
  };
  highlights: string[];
  targetAudience: string[];
  toolsCategories: {
    title: string;
    items: string[];
  }[];
  recommendedPlatforms: string[];
  teachingMethodology: string[];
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
  heroBadge?: string;
  hidePartnerLogos?: boolean;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroNote: string;
  stats: StatStripItem[];
  brochure?: CourseProgramBrochure;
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
  feeBadge?: string;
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
  cdacSection?: {
    badge?: string;
    title: string;
    subtitle?: string;
    items: {
      badge?: string;
      title: string;
      points: string[];
    }[];
  };
  phasedCurriculum?: {
    phaseTitle: string;
    totalHours: string;
    summary?: string;
    modules: {
      module: string;
      hours: string;
      coverage: string;
      deliverable: string;
    }[];
  }[];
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

export const IIT_STUDENT_REVIEWS: StudentReviewItem[] = [
  {
    initials: "SA",
    name: "Sanket Khabiya",
    role: "Business Owner · MindLyft AI",
    quote:
      "MindLyft AI is a great place for anyone looking to explore and upskill in the field of Artificial Intelligence. The facility is well-organized, the environment is professional, and the team is knowledgeable and supportive.",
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
      "Learn Python, Machine Learning, Deep Learning, NLP, Generative AI, LLMs, RAG, and Agentic AI in 120 teaching hours over five months. Course fee ₹90,000 + GST (Limited Offer).",
    description:
      "Build practical AI skills from Python and Machine Learning through Deep Learning, NLP, Generative AI, LLMs, RAG, AI agents, and deployment. This program covers 120 teaching hours over five months.",
    pills: [
      "120 teaching hours",
      "5 months",
      "16 January 2027",
      "₹90,000 + GST (Limited Offer)",
    ],
    instructorBadge: "Taught by Dr. Pallavi Bangare",
    heroBadge: "Upcoming batch · 16 January 2027",
    hidePartnerLogos: true,
    primaryCtaLabel: "Enquire About This Batch",
    secondaryCtaLabel: "Talk to our team",
    heroNote: "",
    stats: [
      { value: "120 hours", label: "Teaching hours" },
      { value: "5 months", label: "Program duration" },
      { value: "16 January 2027", label: "Batch schedule" },
      { value: "₹90,000 + GST", label: "Limited Offer" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "16 January 2027",
        days: "Dates to Be Announced",
        time: "Dates to Be Announced",
        duration: "120 teaching hours over 5 months",
        trainer: "Dr. Pallavi Bangare",
      },
      placementSupport: {
        assistance: "Unlimited placement assistance calls.",
        commitment: "20 committed calls in the core domain.",
        note: "Placement assistance includes unlimited calls, with 20 committed interview calls specifically in the learner's core domain.",
      },
      highlights: [
        "Industry-oriented curriculum",
        "Hands-on practical training",
        "Real-world AI projects",
        "Latest Generative AI technologies",
        "AI Agents & Agentic AI",
        "LLM fine-tuning",
        "RAG & enterprise AI applications",
        "LangChain + LangGraph",
        "Placement & career guidance",
        "Suitable for beginners to developers",
      ],
      targetAudience: [
        "BE / BTech students",
        "Freshers",
        "Software developers",
        "Working professionals",
        "Faculty members interested in AI",
      ],
      toolsCategories: [
        {
          title: "Programming & Libraries",
          items: [
            "Python",
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Scikit-learn",
            "TensorFlow",
            "Keras",
            "PyTorch",
          ],
        },
        {
          title: "NLP & GenAI",
          items: [
            "Hugging Face",
            "Transformers",
            "OpenAI APIs",
            "Gemini APIs",
            "LangChain",
            "LangGraph",
            "LlamaIndex",
          ],
        },
        {
          title: "Vector Databases",
          items: ["FAISS", "ChromaDB", "Pinecone"],
        },
        {
          title: "Deployment",
          items: ["Streamlit", "FastAPI", "Gradio"],
        },
      ],
      recommendedPlatforms: [
        "VS Code",
        "Google Colab",
        "Jupyter Notebook",
        "Kaggle",
        "GitHub",
        "Hugging Face Hub",
      ],
      teachingMethodology: [
        "Live coding sessions",
        "Hands-on practical sessions",
        "Real-world case studies",
        "Industry projects",
        "Assignments",
        "Quizzes",
        "Mini projects",
        "Final capstone project",
      ],
    },
    outcomesHeading: "What you will be able to",
    outcomesHighlight: "build and deploy",
    outcomesSubtext:
      "Apply the concepts across Python, Machine Learning, Deep Learning, NLP, Generative AI, RAG, Agentic AI, and end-to-end deployment.",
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
    syllabusSubtitle:
      "Five modules move from Python and Machine Learning foundations through Deep Learning, NLP, Generative AI and LLM Engineering, then into capstone projects and deployment.",
    syllabusModules: [
      {
        id: "module-1-python",
        number: "01",
        title: "Python Programming",
        lessonsLabel: "8 units",
        description:
          "Build strong programming foundations required for AI, ML, Data Science, and Generative AI.",
        units: [
          {
            title: "Introduction to Python",
            topics: [
              "Introduction to programming",
              "Why Python for AI & ML",
              "Python installation & IDE setup",
              "Google Colab & Jupyter Notebook",
              "Variables and data types",
              "Input/output operations",
              "Type casting",
            ],
          },
          {
            title: "Operators & Decision Making",
            topics: [
              "Arithmetic, relational, and logical operators",
              "Conditional statements",
              "if, if-else, nested if, and match-case",
            ],
          },
          {
            title: "Loops & Pattern Programs",
            topics: [
              "for loop and while loop",
              "break, continue, and pass",
              "Nested loops",
              "Pattern programs",
            ],
          },
          {
            title: "Data Structures",
            topics: [
              "List, tuple, set, and dictionary",
              "List comprehension",
              "Nested data structures",
            ],
          },
          {
            title: "Functions & Modules",
            topics: [
              "Functions and arguments",
              "Lambda functions and recursion",
              "Modules and packages",
              "pip installation",
            ],
          },
          {
            title: "Object-Oriented Programming",
            topics: [
              "Class, object, and constructor",
              "Inheritance and polymorphism",
              "Encapsulation and abstraction",
              "Exception handling",
            ],
          },
          {
            title: "File Handling & Database",
            topics: [
              "File operations and CSV handling",
              "JSON handling",
              "SQLite database basics",
            ],
          },
          {
            title: "Python Libraries for AI",
            topics: [
              "NumPy, Pandas, and Matplotlib",
              "Seaborn",
              "Data preprocessing basics",
            ],
          },
        ],
      },
      {
        id: "module-2-ml",
        number: "02",
        title: "Machine Learning",
        lessonsLabel: "9 units",
        description:
          "Understand complete Machine Learning workflow and develop predictive AI models.",
        units: [
          {
            title: "Introduction to AI & Machine Learning",
            topics: [
              "AI vs ML vs DL",
              "Types of machine learning",
              "ML lifecycle",
              "Real-world applications",
            ],
          },
          {
            title: "Mathematics for ML",
            topics: [
              "Statistics basics",
              "Mean, median, and mode",
              "Probability",
              "Linear algebra basics",
              "Gradient descent",
            ],
          },
          {
            title: "Data Preprocessing",
            topics: [
              "Handling missing values",
              "Encoding techniques",
              "Feature scaling and train-test split",
              "Feature engineering",
            ],
          },
          {
            title: "Supervised Learning Algorithms",
            topics: [
              "Regression: linear, multiple, and polynomial regression",
              "Classification: logistic regression, decision tree, random forest, Naive Bayes, KNN, and SVM",
              "Evaluation metrics: accuracy, precision, recall, F1 score, and confusion matrix",
            ],
          },
          {
            title: "Unsupervised Learning",
            topics: [
              "Clustering and K-Means",
              "Hierarchical clustering",
              "PCA",
            ],
          },
          {
            title: "Ensemble Learning",
            topics: ["Bagging", "Boosting", "XGBoost", "AdaBoost"],
          },
          {
            title: "Model Optimization",
            topics: [
              "Hyperparameter tuning",
              "Cross-validation and grid search",
              "Overfitting vs underfitting",
            ],
          },
          {
            title: "ML Deployment Basics",
            topics: [
              "Model serialization",
              "Flask/FastAPI basics",
              "Streamlit introduction",
            ],
          },
          { title: "End-to-End ML Project", topics: [] },
        ],
      },
      {
        id: "module-3-dl-nlp",
        number: "03",
        title: "Deep Learning & NLP",
        lessonsLabel: "8 units",
        description:
          "Learn Neural Networks, Deep Learning architectures, and Natural Language Processing.",
        units: [
          {
            title: "Introduction to Deep Learning",
            topics: [
              "AI evolution",
              "Neural networks basics",
              "Perceptron",
              "Activation functions",
              "Forward and backpropagation",
            ],
          },
          {
            title: "Artificial Neural Networks (ANN)",
            topics: [
              "ANN architecture",
              "Loss functions and optimizers",
              "TensorFlow & Keras",
            ],
          },
          {
            title: "Convolutional Neural Networks (CNN)",
            topics: [
              "Image processing basics",
              "CNN architecture",
              "Convolution and pooling",
              "Transfer learning",
            ],
          },
          {
            title: "Recurrent Neural Networks (RNN & LSTM)",
            topics: ["Sequence data", "RNN", "LSTM", "GRU"],
          },
          {
            title: "NLP Fundamentals",
            topics: [
              "Text preprocessing",
              "Tokenization and stopwords",
              "Lemmatization and POS tagging",
              "Named Entity Recognition",
            ],
          },
          {
            title: "NLP with Embeddings",
            topics: [
              "Bag of Words and TF-IDF",
              "Word2Vec, GloVe, and FastText",
            ],
          },
          {
            title: "Transformers Architecture",
            topics: [
              "Attention mechanism",
              "Self-attention",
              "Encoder-decoder architecture",
              "BERT, GPT, and T5",
            ],
          },
          { title: "NLP Projects", topics: [] },
        ],
      },
      {
        id: "module-4-genai-llm",
        number: "04",
        title: "Generative AI & LLM Engineering",
        lessonsLabel: "12 units",
        description:
          "Master Generative AI, Large Language Models, Agentic AI, RAG, and AI Application Development.",
        units: [
          {
            title: "Introduction to Generative AI",
            topics: [
              "What is Generative AI",
              "Evolution of LLMs and GPT family",
              "Gemini and Claude",
              "Open-source LLMs",
              "AI industry trends",
            ],
          },
          {
            title: "Prompt Engineering",
            topics: [
              "Prompt basics",
              "Zero-shot and few-shot prompting",
              "Chain of Thought prompting",
              "Role-based and structured prompting",
              "Prompt templates",
              "Prompt optimization",
            ],
          },
          {
            title: "Large Language Models (LLMs)",
            topics: [
              "LLM architecture",
              "Tokens and embeddings",
              "Context window and hallucination",
              "Temperature and sampling",
              "Inference pipeline",
            ],
          },
          {
            title: "Transformers in Detail",
            topics: [
              "Encoder and decoder architecture",
              "Attention mechanism",
              "Multi-head attention",
              "Positional encoding",
            ],
          },
          {
            title: "Hugging Face Ecosystem",
            topics: [
              "Transformers library and datasets",
              "Tokenizers and Hugging Face Hub",
              "Pipelines",
              "Model download and inference",
            ],
          },
          {
            title: "LangChain Framework",
            topics: [
              "LangChain basics and chains",
              "Prompt templates",
              "Output parsers and memory",
              "Agents and tools",
              "Custom chains",
            ],
          },
          {
            title: "Retrieval-Augmented Generation (RAG)",
            topics: [
              "RAG architecture",
              "Vector databases and embeddings",
              "Chunking and semantic search",
              "FAISS and ChromaDB",
              "Pinecone overview",
              "Enterprise document chatbot",
            ],
          },
          {
            title: "Advanced RAG & Fine-Tuning",
            topics: [
              "RAG optimization",
              "Hybrid search and reranking",
              "Fine-tuning concepts and LoRA",
              "QLoRA and PEFT",
              "Instruction tuning",
            ],
          },
          {
            title: "LlamaIndex",
            topics: [
              "Indexing data and query engines",
              "Data connectors",
              "LlamaIndex with RAG",
            ],
          },
          {
            title: "Agentic AI & AI Agents",
            topics: [
              "AI agents basics",
              "Autonomous AI systems",
              "Multi-agent systems",
              "Agent workflows and tool calling",
              "Function calling",
              "Planning and reasoning",
              "ReAct framework",
            ],
          },
          {
            title: "LangGraph for Agentic AI",
            topics: [
              "Graph-based AI workflows",
              "Stateful agents",
              "Multi-agent orchestration",
              "Human-in-the-loop systems",
            ],
          },
          {
            title: "Generative AI Deployment",
            topics: [
              "Streamlit deployment and FastAPI",
              "Gradio and API integration",
              "Cloud deployment basics",
            ],
          },
        ],
      },
      {
        id: "module-5-capstone",
        number: "05",
        title: "Capstone Projects & Deployment",
        lessonsLabel: "Project-based module",
        description:
          "Develop real-world portfolio projects and prepare students for industry.",
        units: [],
      },
    ],
    feeAmount: "₹90,000",
    feeBadge: "Limited Offer",
    feeNote:
      "The course fee is ₹90,000 + GST (Limited Offer) for 120 teaching hours delivered over 5 months.",
    feeDetails: [
      { label: "Start Date", value: "16 January 2027" },
      { label: "Days", value: "Dates to Be Announced" },
      { label: "Time", value: "Dates to Be Announced" },
      { label: "Duration", value: "120 teaching hours over 5 months" },
      { label: "Instructor", value: "Dr. Pallavi Bangare" },
      { label: "Fees", value: "₹90,000 + GST (Limited Offer)" },
    ],
    instructor: {
      ...DR_PALLAVI_INSTRUCTOR("Trainer for the upcoming batch"),
      enquiryTitle: "Enquire about this program",
    },
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("120 teaching hours"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question:
          "How long is the Agentic AI, LLM & Generative AI Systems Program?",
        answer:
          "The program covers 120 teaching hours over 5 months.",
      },
      {
        question: "When is the upcoming batch and what is its schedule?",
        answer:
          "Upcoming batch dates and timings are Dates to Be Announced. Enquire now to receive schedule updates.",
      },
      {
        question: "What is the course fee?",
        answer:
          "The course fee is ₹90,000 + GST (Limited Offer).",
      },
      {
        question: "What placement support is included?",
        answer:
          "Learners receive unlimited placement assistance calls, with 20 committed interview calls specifically in their core domain.",
      },
      {
        question: "Who is this program for?",
        answer:
          "The program is suitable for BE/BTech students, freshers, software developers, working professionals, and faculty members interested in AI.",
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
      "11 modules, 19 lessons, 150 hours, covering AI & ML foundations, Python, Statistics, Deep Learning, NLP, Generative AI, AI Agents, MLOps, and Career Opportunities.",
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
    title: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "AI in Cybersecurity – Non-Technical Track (All Backgrounds) | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "75-hour online Cybersecurity Skilling Program (60h recorded across 8 modules + 15h live online sessions) for all backgrounds. Joint certification with C3iHub, IIT Kanpur at ₹4,499.",
    description:
      "A comprehensive 75-hour online certification program designed for students, professionals, educators, and everyday digital citizens from all backgrounds. No prior technical or programming knowledge required. Master cyber hygiene, phishing defense, social media safety, UPI & digital payment security, identity protection, and ransomware awareness.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: [
      "75 hours (60h Recorded + 15h Live)",
      "Online",
      "English",
      "8 modules · All Backgrounds",
      "₹4,499",
    ],
    instructorBadge: "Lead instructor: Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Joint certification with C3iHub, IIT Kanpur. No prior technical or programming knowledge required.",
    stats: [
      { value: "75 hours", label: "60h Recorded + 15h Live" },
      { value: "8 modules", label: "Structured curriculum" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹4,499", label: "Programme fee" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "60h Recorded + 15h Live Online",
        time: "Flexible Recorded + Live Daily Sessions",
        duration: "75 Hours Total",
        trainer: "Dr. Pallavi Bangare & C3iHub Mentors",
      },
      placementSupport: {
        assistance: "Joint Certification with C3iHub, IIT Kanpur",
        commitment: "Capstone Project, Cyber Simulations & Case Studies",
        note: "Open to all backgrounds with zero coding prerequisites. Build practical cyber safety, fraud prevention, and digital defense skills.",
      },
      highlights: [
        "60 Hours Recorded Learning across 8 structured modules",
        "15 Hours Live Online Sessions with simulations & case studies",
        "Problem-solving workshops, capstone project & expert sessions",
        "Joint Certification from MindLyft AI & C3iHub, IIT Kanpur",
        "No prior technical or programming knowledge required",
      ],
      targetAudience: [
        "College Students (Any Stream)",
        "Graduates & Job Seekers",
        "Working Professionals",
        "Teachers & Educators",
        "Government Employees",
        "Banking & Finance Staff",
        "HR & Operations Managers",
        "Business Owners & Entrepreneurs",
        "Homemakers & Parents",
        "Anyone Active on Digital Platforms",
      ],
      toolsCategories: [
        {
          title: "15 Hours Live Online Sessions",
          items: [
            "Cyber security simulations",
            "Case studies & discussions",
            "Problem-solving workshops",
            "Capstone project",
            "Expert sessions",
          ],
        },
        {
          title: "Key Digital Safety & Reporting Frameworks",
          items: [
            "cybercrime.gov.in & 1930 Helpline",
            "Two-Factor Authentication (2FA)",
            "UPI & Digital Payment Security",
            "Social Media & Privacy Controls",
          ],
        },
      ],
      recommendedPlatforms: [
        "MindLyft AI LMS",
        "Cybersecurity Virtual Simulations",
        "cybercrime.gov.in",
        "2FA & Password Managers",
      ],
      teachingMethodology: [
        "60 Hours Self-Paced Recorded Modules across 8 core topics",
        "15 Hours Live Interactive Simulations, Case Studies & Workshops",
        "Real-World Indian Cybercrime, UPI Fraud & Social Engineering Scenarios",
        "Guided Capstone Project & Expert Mentorship",
      ],
    },
    outcomesHeading: "Learning",
    outcomesHighlight: "Outcomes",
    outcomesSubtext:
      "Practical cyber awareness, digital safety, and fraud-prevention skills you can apply immediately in personal and professional life.",
    outcomes: [
      "Identify & avoid phishing, scams & social engineering",
      "Protect personal & financial data across devices",
      "Practice strong cyber hygiene & password security",
      "Respond safely to cyberbullying & online harassment",
      "Understand digital payment & UPI fraud prevention",
      "Navigate social media & digital platforms securely",
      "Build awareness of Dark Web & ransomware threats",
    ],
    syllabusSubtitle:
      "60 hours recorded learning across 8 structured modules plus 15 hours live online sessions.",
    syllabusModules: [
      {
        id: "iit-nt-1",
        number: "01",
        title: "Cyber Crime & Cyber Hygiene",
        lessonsLabel: "Module 01",
        description:
          "Understand cybercrimes and digital risks, cyber laws in India and reporting mechanisms, recognizing phishing, vishing and smishing, and building everyday cyber hygiene habits.",
        units: [
          "Understanding cybercrimes & digital risks",
          "Cyber laws in India & reporting mechanisms",
          "Recognizing phishing, vishing & smishing",
          "Building everyday cyber hygiene habits",
        ],
      },
      {
        id: "iit-nt-2",
        number: "02",
        title: "Social Media Threats & Cyberbullying",
        lessonsLabel: "Module 02",
        description:
          "Spot fake profiles, impersonation and catfishing, deepfakes and AI-generated scams, handle cyberbullying and online harassment, and secure Instagram, WhatsApp and Facebook.",
        units: [
          "Fake profiles, impersonation & catfishing",
          "Deepfakes & AI-generated scams",
          "Handling cyberbullying & online harassment",
          "Securing Instagram, WhatsApp & Facebook",
        ],
      },
      {
        id: "iit-nt-3",
        number: "03",
        title: "Identity Theft & Personal Data Leaks",
        lessonsLabel: "Module 03",
        description:
          "Learn how personal data gets leaked and sold, credential theft and password safety, SIM swap fraud and OTP scams, and QR code scams and fake links.",
        units: [
          "How personal data gets leaked & sold",
          "Credential theft & password safety",
          "SIM swap fraud & OTP scams",
          "QR code scams & fake links",
        ],
      },
      {
        id: "iit-nt-4",
        number: "04",
        title: "Online Financial Frauds & Digital Payment Security",
        lessonsLabel: "Module 04",
        description:
          "Protect against UPI and QR payment frauds, fake banking apps and loan scams, credit/debit card skimming and cloning, and adopt safe online shopping and banking habits.",
        units: [
          "UPI & QR payment frauds",
          "Fake banking apps & loan scams",
          "Credit/debit card skimming & cloning",
          "Safe online shopping & banking habits",
        ],
      },
      {
        id: "iit-nt-5",
        number: "05",
        title: "Women & Child Online Safety",
        lessonsLabel: "Module 05",
        description:
          "Recognize online grooming and exploitation, configure privacy settings and safe sharing practices, respond to cyber stalking and blackmail, and use reporting portals cybercrime.gov.in and 1930.",
        units: [
          "Recognizing online grooming & exploitation",
          "Privacy settings & safe sharing practices",
          "Cyber stalking & blackmail response",
          "Reporting portals: cybercrime.gov.in & 1930",
        ],
      },
      {
        id: "iit-nt-6",
        number: "06",
        title: "Dark Web, Cyber Terrorism & Illegal Activities",
        lessonsLabel: "Module 06",
        description:
          "Understand what the Dark Web is and how it operates, cyber terrorism and national security risks, digital extortion and blackmail awareness, and safe browsing and VPN basics.",
        units: [
          "What is the Dark Web & how it operates",
          "Cyber terrorism & national security risks",
          "Digital extortion & blackmail awareness",
          "Safe browsing & VPN basics",
        ],
      },
      {
        id: "iit-nt-7",
        number: "07",
        title: "Best Practices for Cyber Hygiene",
        lessonsLabel: "Module 07",
        description:
          "Master smartphone and app permission hygiene, two-factor authentication (2FA) setup, public Wi-Fi risks and safe usage, and device backup and recovery essentials.",
        units: [
          "Smartphone & app permission hygiene",
          "Two-factor authentication (2FA) setup",
          "Public Wi-Fi risks & safe usage",
          "Device backup & recovery essentials",
        ],
      },
      {
        id: "iit-nt-8",
        number: "08",
        title: "Awareness on Ransomware",
        lessonsLabel: "Module 08",
        description:
          "Learn how ransomware attacks happen, their impact on individuals and businesses, prevention and early warning signs, and what to do if infected.",
        units: [
          "How ransomware attacks happen",
          "Impact on individuals & businesses",
          "Prevention & early warning signs",
          "What to do if infected: response steps",
        ],
      },
    ],
    careerRolesTitle: "Who this certification empowers",
    careerRoles: [
      "Digital Safety & Cyber Hygiene Lead",
      "Cyber Awareness Coordinator",
      "Operations & HR Compliance Associate",
      "Banking & Fraud Prevention Executive",
      "Educator & Campus Safety Mentor",
      "Information Security Associate",
    ],
    feeAmount: "₹4,499",
    feeNote:
      "Includes 60 hours recorded learning across 8 modules, 15 hours live online sessions, capstone project, and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Total Duration", value: "75 hours (60h Recorded + 15h Live Online)" },
      { label: "Modules", value: "8 structured modules" },
      { label: "Mode", value: "Online" },
      { label: "Eligibility", value: "Open to all backgrounds, no coding required" },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Fees", value: "₹4,499" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    instructor: DR_PALLAVI_INSTRUCTOR("75 Hours Online Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Do I need a technical background for this 75-hour course?",
        answer:
          "No. No prior technical or programming knowledge is required. This track is open to all backgrounds including students, professionals, educators, and business owners.",
      },
      {
        question: "How are the 75 hours structured?",
        answer:
          "The program combines 60 hours of recorded learning across 8 modules with 15 hours of live online sessions featuring cyber security simulations, case studies, problem-solving workshops, a capstone project, and expert sessions.",
      },
      {
        question: "What certificate do I receive?",
        answer:
          "You receive the Joint MindLyft AI and C3iHub, IIT Kanpur certificate upon successful completion.",
      },
      {
        question: "Not sure if this is the right cybersecurity level?",
        answer:
          "Book a free counselling call with our team to compare the Non-Technical Track, Technical Track, and 100-Hour Professional Certification.",
      },
    ],
  },

  "75-hours-course-for-technical": {
    slug: "75-hours-course-for-technical",
    title: "AI in Cybersecurity – Technical Track (Tech Background)",
    eyebrow: "C3iHub IIT KANPUR  /  AI IN CYBER SECURITY",
    metaTitle:
      "AI in Cybersecurity – Technical Track (Tech Background) | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "75-hour online Technical Cybersecurity program (60h recorded across 6 modules + 15h live daily sessions) with Joint MindLyft AI & C3iHub IIT Kanpur certificate at ₹4,499.",
    description:
      "An industry-ready 75-hour technical cybersecurity program designed for students, IT engineers, developers, and tech professionals. Combines 60 hours of recorded learning across 6 core technical modules with 15 hours of live online daily sessions, virtual labs, simulations, and a capstone project.",
    certificateBadge: "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
    pills: [
      "75 hours (60h Recorded + 15h Live)",
      "Online",
      "English",
      "6 modules · Technical Track",
      "₹4,499",
    ],
    instructorBadge: "Lead instructor: Dr. Pallavi Bangare",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Joint certification with C3iHub, IIT Kanpur. Basic computer knowledge and technical/engineering background preferred.",
    stats: [
      { value: "75 hours", label: "60h Recorded + 15h Live" },
      { value: "6 modules", label: "10 hours per module" },
      { value: "C3iHub IITK", label: "Joint certification" },
      { value: "₹4,499", label: "Programme fee" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "60h Recorded + 15h Live Daily Sessions",
        time: "Flexible Recorded + Live Online Daily Sessions",
        duration: "75 Hours Total",
        trainer: "Dr. Pallavi Bangare & C3iHub Mentors",
      },
      placementSupport: {
        assistance: "Joint Certification with C3iHub, IIT Kanpur",
        commitment: "8 Career Pathways: SOC Analyst, Security Analyst, AppSec & More",
        note: "Includes hands-on cyber simulations, problem-solving workshops, case studies, capstone project, and expert sessions.",
      },
      highlights: [
        "60 Hours Recorded Learning across 6 deep technical modules",
        "15 Hours Live Online Daily Sessions with interactive labs",
        "Cyber security simulations, workshops & capstone project",
        "Covers CIA Triad, OWASP Top 10, Encryption, Network & OS Hardening",
        "Joint Certification from MindLyft AI & C3iHub, IIT Kanpur",
      ],
      targetAudience: [
        "College Students",
        "Technical Students",
        "Graduates & Undergraduates",
        "IT & Software Engineers",
        "Cybersecurity Enthusiasts",
        "Tech Professionals",
        "Network & System Administrators",
        "Cloud & DevOps Engineers",
        "App & Web Developers",
        "Tech Support & Helpdesk Staff",
        "Freelancers & Consultants",
        "Defence & Law Enforcement Staff",
        "Career Switchers into Tech Security",
      ],
      toolsCategories: [
        {
          title: "15 Hours Live Online Daily Sessions",
          items: [
            "Cyber security simulations",
            "Case studies & discussions",
            "Problem-solving workshops",
            "Capstone project",
            "Expert sessions",
          ],
        },
        {
          title: "Core Technical Security Domains",
          items: [
            "Symmetric & Asymmetric Encryption",
            "Firewalls, IDS/IPS & VPNs",
            "OWASP Top 10 & API Security",
            "Windows & Linux OS Hardening",
          ],
        },
      ],
      recommendedPlatforms: [
        "Virtual Security Labs",
        "OWASP Testing Tools",
        "Windows & Linux Hardening",
        "Network & Endpoint Security",
      ],
      teachingMethodology: [
        "60 Hours Recorded Technical Modules (6 Modules)",
        "15 Hours Live Online Daily Sessions & Guided Labs",
        "Real-World Attack Simulations & Incident Case Studies",
        "Capstone Project & Expert Mentorship",
      ],
    },
    outcomesHeading: "Technical",
    outcomesHighlight: "Capabilities",
    outcomesSubtext:
      "Build practical defensive, cryptographic, network, application, and OS security skills.",
    outcomes: [
      "Apply the CIA Triad and analyze threat actors and real-world attacks",
      "Mitigate malware, ransomware, phishing, and social engineering threats",
      "Implement symmetric/asymmetric encryption, backups, and data privacy",
      "Secure enterprise networks with firewalls, IDS/IPS, VPNs, and IoT controls",
      "Identify and fix OWASP Top 10 web, mobile, and API vulnerabilities",
      "Harden Windows and Linux systems with patch, privilege, and EDR controls",
    ],
    syllabusSubtitle:
      "60 hours recorded learning across 6 core modules plus 15 hours live online daily sessions.",
    syllabusModules: [
      {
        id: "iit-t-1",
        number: "01",
        title: "Introduction to Cyber Security",
        lessonsLabel: "Module 01",
        description:
          "Build a strong foundation in cybersecurity principles, the CIA Triad, types of threats and threat actors, and real-world attack examples.",
        units: [
          "Foundations of cybersecurity",
          "CIA Triad (Confidentiality, Integrity, Availability)",
          "Types of threats & threat actors",
          "Real-world attack examples",
        ],
      },
      {
        id: "iit-t-2",
        number: "02",
        title: "Cyber Threat Landscape",
        lessonsLabel: "Module 02",
        description:
          "Examine malware, ransomware, spyware, phishing, spear phishing, smishing, vishing, social engineering techniques, cyber laws, and the IT Act.",
        units: [
          "Malware, Ransomware, Spyware",
          "Phishing, Spear Phishing, Smishing & Vishing",
          "Social engineering techniques",
          "Cyber laws & IT Act",
        ],
      },
      {
        id: "iit-t-3",
        number: "03",
        title: "Data Protection & Encryption",
        lessonsLabel: "Module 03",
        description:
          "Master encryption basics, symmetric vs asymmetric cryptography, securing sensitive data, backup and recovery strategies, and privacy compliance.",
        units: [
          "Encryption basics",
          "Symmetric vs Asymmetric encryption",
          "Securing sensitive data",
          "Backup & recovery strategies",
          "Privacy & compliance",
        ],
      },
      {
        id: "iit-t-4",
        number: "04",
        title: "Securing Devices & Networks",
        lessonsLabel: "Module 04",
        description:
          "Configure firewalls and IDS/IPS, secure Wi-Fi and enterprise networks, implement VPNs and secure browsing, and protect personal, enterprise, and IoT devices.",
        units: [
          "Firewalls & IDS/IPS",
          "Wi-Fi & network security",
          "VPNs & secure browsing",
          "Securing personal & enterprise devices",
          "IoT security fundamentals",
        ],
      },
      {
        id: "iit-t-5",
        number: "05",
        title: "Application Security",
        lessonsLabel: "Module 05",
        description:
          "Explore OWASP Top 10 vulnerabilities across web and mobile apps, secure coding basics, API security fundamentals, and input validation and authentication.",
        units: [
          "OWASP Top 10 overview",
          "Web & mobile app vulnerabilities",
          "Secure coding basics",
          "API security fundamentals",
          "Input validation & authentication",
        ],
      },
      {
        id: "iit-t-6",
        number: "06",
        title: "Operating System Protection",
        lessonsLabel: "Module 06",
        description:
          "Perform Windows and Linux hardening, patch and update management, user privilege and access control, endpoint detection and antivirus, and log monitoring.",
        units: [
          "Windows & Linux hardening",
          "Patch & update management",
          "User privileges & access control",
          "Endpoint detection & antivirus",
          "Log monitoring & threat response",
        ],
      },
    ],
    careerRolesTitle: "Career opportunities",
    careerRoles: [
      "Security Analyst (L1)",
      "Junior SOC Analyst",
      "Network Security Associate",
      "Application Security Tester",
      "Threat Intelligence Analyst",
      "Cyber Risk & Compliance Associate",
      "Incident Response Associate",
      "Cybersecurity Consultant",
    ],
    feeAmount: "₹4,499",
    feeNote:
      "Includes 60 hours recorded learning across 6 modules, 15 hours live online daily sessions, capstone project, and Joint MindLyft AI + C3iHub, IIT Kanpur certification.",
    feeDetails: [
      { label: "Total Duration", value: "75 hours (60h Recorded + 15h Live Daily)" },
      { label: "Modules", value: "6 core technical modules" },
      { label: "Mode", value: "Online" },
      {
        label: "Eligibility",
        value: "Basic computer knowledge, technical & engineering background preferred",
      },
      {
        label: "Certification",
        value: "Joint MindLyft AI and C3iHub, IIT Kanpur certificate",
      },
      { label: "Fees", value: "₹4,499" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    instructor: DR_PALLAVI_INSTRUCTOR("75 Hours Online Technical Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Who is the Technical Track designed for?",
        answer:
          "It is designed for college and technical students, IT and software engineers, network/system administrators, cloud/DevOps engineers, web/app developers, and career switchers with basic computer knowledge.",
      },
      {
        question: "How are the 75 hours divided?",
        answer:
          "60 hours of recorded learning across 6 modules plus 15 hours of live online daily sessions covering cyber security simulations, case studies, workshops, a capstone project, and expert sessions.",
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
    heroNote: "Enrolment opens soon, register your interest for early cohort updates.",
    stats: [
      { value: "120 hours", label: "Of live teaching" },
      { value: "Online", label: "Interactive format" },
      { value: "English", label: "Medium of instruction" },
      { value: "₹80,000 + GST", label: "Programme fee" },
    ],
    feeAmount: "₹80,000",
    feeNote:
      "120 hours of live online teaching in English. Enrolment opens soon, talk to a counsellor about upcoming batch dates and curriculum.",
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
    heroNote: "Enrolment opens soon, register your interest for early cohort updates.",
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
    heroNote: "Enrolment opens soon, register your interest for early cohort updates.",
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
    title: "Cloud Computing with AI",
    eyebrow: "MINDLYFT AI × C-DAC  /  CLOUD COMPUTING & DEVOPS",
    metaTitle: "Cloud Computing with AI | MindLyft AI × C-DAC",
    metaDescription:
      "150-hour Cloud Computing & DevOps program (54 theory + 96 lab hours, 64% hands-on) covering AWS, Azure, GCP, Docker, Kubernetes, Terraform, CI/CD, and GenAI for Cloud & DevOps. Includes AWS Core modules delivered with C-DAC.",
    description:
      "Cloud and DevOps in one 150-hour course: 82 hours of cloud, 58 hours of DevOps and a 10-hour capstone, with 64% (96 hours) hands-on lab work. AWS is the primary cloud alongside Azure & GCP, built around a real 3-tier BookShelf app hosted on EC2, containerised with Docker, and deployed on EKS. The AWS Core phase (Modules 4–7, 48 hours) is delivered with C-DAC.",
    certificateBadge: "Assessment + Distinction Certificate · AWS Core Modules with C-DAC",
    pills: [
      "150 hours (54 theory + 96 lab)",
      "64% Hands-On",
      "AWS · Azure · GCP",
      "Docker · Kubernetes · Terraform",
      "₹80,000 + GST (Limited Offer)",
    ],
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Includes AWS Core phase (Modules 4–7, 48 hours) delivered with C-DAC and AWS Cloud Practitioner mock exam checkpoint.",
    stats: [
      { value: "150 hours", label: "54 theory + 96 lab" },
      { value: "15 modules", label: "Cloud, DevOps & GenAI" },
      { value: "64% lab", label: "Hands-on practice" },
      { value: "₹80,000 + GST", label: "Limited Offer" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekday Regular · Fast-Track · Weekend",
        time: "2h/day (15 wks) · 4h/day (7.5 wks) · Sat/Sun 3h (25 wks)",
        duration: "150 Hours (54 Theory + 96 Lab)",
        trainer: "Cloud & DevOps Industry Mentors",
      },
      placementSupport: {
        assistance: "Assessment + Distinction Certificate (80+ score)",
        commitment: "AWS Cloud Practitioner & Solutions Architect Prep",
        note: "Prepares for AWS Certified Cloud Practitioner and AWS Solutions Architect Associate (with 2–3 weeks self-study), plus head start on Azure AZ-900, HashiCorp Terraform Associate, and CKA.",
      },
      highlights: [
        "150 Hours total: 82h Cloud + 58h DevOps + 10h Capstone",
        "AWS Core phase (Modules 4–7, 48 hours) delivered with C-DAC",
        "Multi-cloud: AWS (30+ services), Azure & GCP essentials",
        "CI/CD with Jenkins & GitHub Actions, Docker, Kubernetes & EKS",
        "Infrastructure as Code with Terraform & Ansible + GenAI for Cloud (Amazon Bedrock)",
      ],
      targetAudience: [
        "BE / BTech & CS Graduates",
        "System & Network Administrators",
        "Software Developers Moving to Cloud",
        "Aspiring Cloud & DevOps Engineers",
        "College Semester Elective Learners",
      ],
      toolsCategories: [
        {
          title: "Cloud Platforms & Core Services",
          items: [
            "Linux (Ubuntu) & Bash",
            "AWS (30+ Services: IAM, EC2, VPC, RDS, Lambda, EKS)",
            "Microsoft Azure & Entra ID",
            "Google Cloud Platform (GCP)",
          ],
        },
        {
          title: "DevOps, Containers, IaC & GenAI",
          items: [
            "Git, GitHub, Jenkins & GitHub Actions",
            "Docker, Amazon ECR, Kubernetes, EKS, Helm & Argo CD",
            "Terraform & Ansible",
            "Prometheus, Grafana, Trivy, Gitleaks & Amazon Bedrock",
          ],
        },
      ],
      recommendedPlatforms: [
        "AWS Free Tier & CloudShell",
        "Azure CLI & GCP Cloud Run",
        "Docker & EKS",
        "Terraform & GitHub Actions",
      ],
      teachingMethodology: [
        "Instructor-led 2-hr sessions (~45m concept, 15m demo, 60m guided lab)",
        "Graded lab task after every single module",
        "4 Capstone Projects including Kubernetes Microservices & GenAI Document Assistant",
        "100-Mark Assessment (Pass 60 overall, 80+ Distinction Certificate)",
      ],
    },
    outcomesHeading: "Key Learning",
    outcomesHighlight: "Outcomes",
    outcomesSubtext:
      "Master Linux, multi-cloud architecture, containers, CI/CD, Infrastructure as Code, DevSecOps, and GenAI on cloud.",
    outcomes: [
      "Administer Linux, write Bash scripts and apply cloud networking fundamentals",
      "Design and operate AWS compute, storage, networking, database, serverless and security services",
      "Deploy workloads on Azure and GCP and compare multi-cloud costs",
      "Build CI/CD pipelines with Jenkins and GitHub Actions",
      "Containerise with Docker and orchestrate with Kubernetes, EKS, Helm and Argo CD",
      "Provision infrastructure as code with Terraform and Ansible",
      "Implement observability and DevSecOps; use GenAI for cloud & DevOps",
      "Be ready for AWS Cloud Practitioner; ready for AWS Solutions Architect Associate with 2–3 weeks self-study",
    ],
    syllabusSubtitle:
      "15 structured modules + Capstone across 150 hours (AWS Core Modules 4–7 delivered with C-DAC).",
    syllabusModules: [
      {
        id: "cloud-1",
        number: "01",
        title: "P1 · M1–M3: Cloud Concepts, Linux Administration & Networking",
        lessonsLabel: "26 hours · MindLyft AI",
        description:
          "Cloud computing concepts & virtualization (8h), Linux administration & shell scripting (12h), and networking for cloud (6h).",
        units: [
          "NIST cloud models, IaaS/PaaS/SaaS, hypervisors, containers vs VMs",
          "Linux filesystem, systemd, permissions, grep/awk/sed, SSH, Apache/Nginx, Bash scripts",
          "IPv4, CIDR, NAT, DNS, TLS, ufw/iptables, Let's Encrypt SSL",
        ],
      },
      {
        id: "cloud-2",
        number: "02",
        title: "P2 · M4–M5: AWS IAM, Compute, Storage & VPC Networking",
        lessonsLabel: "28 hours · C-DAC",
        description:
          "IAM users/roles/policies, EC2, EBS, EFS, S3, ALB/NLB, Auto Scaling (18h) and VPC, subnets, IGW, NAT, peering, Transit Gateway, Route 53 & CloudFront (10h).",
        units: [
          "Lab: IAM policies, EC2, EBS/EFS, S3 static site, ALB + ASG load test",
          "Lab: 2-AZ VPC, SSM, VPC peering, Route 53 failover, CloudFront over S3",
        ],
      },
      {
        id: "cloud-3",
        number: "03",
        title: "P2 · M6–M7: AWS Databases, Serverless, Security & Well-Architected",
        lessonsLabel: "20 hours · C-DAC",
        description:
          "RDS Multi-AZ, Aurora, DynamoDB, ElastiCache, Lambda, API Gateway, SQS/SNS/EventBridge (12h) plus KMS, WAF, GuardDuty, CloudWatch, Cost Explorer & Cloud Practitioner mock exam (8h).",
        units: [
          "Lab: RDS migration, serverless REST API, S3 to Lambda image resize, SQS + SNS",
          "Checkpoint: AWS Cloud Practitioner mock exam",
        ],
      },
      {
        id: "cloud-4",
        number: "04",
        title: "P3 · M8: Azure & GCP Essentials",
        lessonsLabel: "8 hours · MindLyft AI",
        description:
          "Azure Entra ID, VMs, VNets, AKS; GCP Compute Engine, Cloud Storage, GKE, Cloud Run; and AWS–Azure–GCP multi-cloud service mapping.",
        units: [
          "Lab: Azure CLI deploy, Cloud Run, 3-cloud cost comparison",
        ],
      },
      {
        id: "cloud-5",
        number: "05",
        title: "P4 · M9–M11: DevOps Culture, Git/GitHub, CI/CD & Docker",
        lessonsLabel: "24 hours · MindLyft AI",
        description:
          "SDLC, CALMS, DORA metrics, GitFlow (6h), Jenkins & GitHub Actions CI/CD with OIDC (10h), and Docker multi-stage builds, Compose, ECR & Trivy scanning (8h).",
        units: [
          "Lab: Declarative Jenkinsfile with tests & SonarQube; GitHub Actions with OIDC to AWS",
          "Lab: Multi-stage Dockerfiles, Docker Compose, Docker Hub & ECR, Trivy scanning",
        ],
      },
      {
        id: "cloud-6",
        number: "06",
        title: "P4 · M12–M13: Kubernetes, EKS, Helm, Terraform & Ansible",
        lessonsLabel: "24 hours · MindLyft AI",
        description:
          "Kubernetes control plane, Pods, Deployments, Ingress, HPA, RBAC, EKS & Argo CD GitOps (12h), plus Terraform remote backends/modules & Ansible playbooks/Vault (12h).",
        units: [
          "Lab: EKS with eksctl, Load Balancer Controller, Helm chart, Argo CD GitOps",
          "Lab: VPC/EC2/RDS with Terraform, plan in CI, Ansible roles with dynamic inventory",
        ],
      },
      {
        id: "cloud-7",
        number: "07",
        title: "P4–P5 · M14–M15 & Capstone: Observability, DevSecOps & GenAI for Cloud",
        lessonsLabel: "20 hours · MindLyft AI",
        description:
          "Prometheus, Grafana, ELK/EFK, OpenTelemetry, SAST/DAST/SCA (6h), Amazon Bedrock, Azure OpenAI & AI-assisted Terraform/Docker (4h), and Capstone project & 15-min viva (10h).",
        units: [
          "Lab: Prometheus & Grafana on EKS, Fluent Bit, Trivy/SonarQube/Gitleaks gates",
          "Lab: Bedrock via Lambda + API Gateway; AI-written Terraform & Dockerfile",
          "Capstones: E-commerce on EKS, Serverless Event Platform, 3-Tier DR App, or GenAI Document Assistant",
        ],
      },
    ],
    careerRolesTitle: "Career pathways",
    careerRoles: [
      "Cloud Engineer",
      "Cloud Support Associate",
      "Junior DevOps Engineer",
      "Cloud Administrator",
      "AWS Solutions Associate",
      "Site Reliability Associate",
    ],
    feeAmount: "₹80,000",
    feeBadge: "Limited Offer",
    feeNote:
      "150 hours (54 theory + 96 lab) across 15 modules, including AWS Core phase (Modules 4–7, 48 hours) delivered with C-DAC. Limited Offer fee: ₹80,000 + GST.",
    feeDetails: [
      { label: "Duration", value: "150 hours (54 theory + 96 lab)" },
      { label: "Mode", value: "Instructor-led (64% hands-on)" },
      { label: "Schedule Options", value: "Weekday (15w) · Fast-Track (7.5w) · Weekend (25w)" },
      { label: "C-DAC Collaboration", value: "AWS Core Modules 4–7 (48 hours)" },
      { label: "Fees", value: "₹80,000 + GST (Limited Offer)" },
      { label: "Prerequisites", value: "Basic computer & OS knowledge; 8–16 GB RAM laptop" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Do I need prior coding or Linux experience?",
        answer:
          "No. Basic computer and OS knowledge is enough. Linux and networking are taught from zero.",
      },
      {
        question: "How is C-DAC involved in Cloud Computing with AI?",
        answer:
          "The AWS Core phase (Modules 4–7, 48 hours covering IAM, Compute, Storage, VPC Networking, Databases, Serverless, and Security) is delivered in collaboration with C-DAC, alongside an AWS Cloud Practitioner mock exam.",
      },
      {
        question: "What capstone projects are included?",
        answer:
          "Teams build one of four capstones using Terraform, CI/CD, containers or serverless, and monitoring: E-commerce microservices on EKS, Serverless event platform, Highly available 3-tier app with DR, or a GenAI document assistant on Bedrock.",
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
    heroNote: "Enrolment opens soon, register your interest for early cohort updates.",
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
    title: "Data Analytics with AI",
    eyebrow: "MINDLYFT AI × C-DAC  /  DATA ANALYTICS",
    metaTitle: "Data Analytics with AI | MindLyft AI & C-DAC",
    metaDescription:
      "120–130 hour instructor-led Data Analytics with AI program (4–5 months) covering Excel, SQL, Statistics, Power BI, AI for Analytics, and Business Storytelling with optional 40h C-DAC PySpark & Forecasting specialisation.",
    description:
      "Excel, SQL, Power BI and AI assistants, the job-ready analytics toolkit built around a portfolio of real projects. Learn analytics foundations, Excel, SQL, statistics and Power BI dashboards, plus responsible AI assistance for formulas, SQL, insight summaries and documentation, ending with an end-to-end capstone and interview readiness.",
    certificateBadge: "Portfolio Track + Optional 40h C-DAC Advanced Data Analytics Layer",
    pills: [
      "120–130 hours (4–5 months)",
      "Weekday Classroom · 2 hrs/day",
      "Excel · SQL · Power BI · AI",
      "8 Core Modules",
      "Capstone & Interview Prep",
    ],
    instructorBadge: "Taught by Mr. Dipak Ghule & MindLyft AI Faculty",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Includes 8 hands-on analytics modules, real business projects, and progression pathway to the 40-hour MindLyft AI × C-DAC Advanced Certification in Data Analytics with AI.",
    stats: [
      { value: "120–130h", label: "4–5 months duration" },
      { value: "8 modules", label: "Core analytics toolkit" },
      { value: "2 hrs/day", label: "Weekday batch (30–40 size)" },
      { value: "₹80,000 + GST", label: "Limited Offer" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekdays",
        time: "2 hours a day (Batch size 30–40)",
        duration: "120–130 Hours (4–5 Months)",
        trainer: "Mr. Dipak Ghule & Analytics Mentors",
      },
      placementSupport: {
        assistance: "Interview Readiness & Portfolio Discussion",
        commitment: "5 Real-World Projects + End-to-End Capstone",
        note: "Progression path available to the 40-hour MindLyft AI × C-DAC Advanced Certification in Data Analytics with AI (PySpark, Business ML, Forecasting & Data Pipelines).",
      },
      highlights: [
        "120–130 Hours (4–5 months) instructor-led training & guided practicals",
        "Master Excel, SQL (MySQL / SQL Server), Statistics & Power BI",
        "Responsible AI assistance for Excel formulas, SQL, code review & insights",
        "5 Portfolio Projects: Excel Sales, SQL Queries, Power BI Dashboard, AI Case Study & Capstone",
        "Pathway to 40h MindLyft AI × C-DAC Advanced Certification (PySpark, Forecasting & ETL)",
      ],
      targetAudience: [
        "Students & Fresh Graduates",
        "Career Switchers into Analytics",
        "Working Professionals Upgrading in Analytics",
        "Business & MIS Reporting Aspirants",
      ],
      toolsCategories: [
        {
          title: "Core Analytics & BI Stack",
          items: [
            "Microsoft Excel (PivotTables, Lookups, What-If)",
            "SQL (MySQL / SQL Server)",
            "Power BI Desktop (Power Query, DAX, Star Schema)",
            "Tableau Desktop",
          ],
        },
        {
          title: "AI Assistants & Advanced C-DAC Layer",
          items: [
            "GenAI Assistants (ChatGPT / Microsoft Copilot)",
            "Python Fundamentals (Jupyter)",
            "PySpark (Spark) & ETL/ELT Pipelines (CD-03)",
            "Time-Series Forecasting & Statistical Reports (CD-03)",
          ],
        },
      ],
      recommendedPlatforms: [
        "Microsoft Excel & Power BI Desktop",
        "MySQL / SQL Server",
        "Jupyter Notebook",
        "ChatGPT & Microsoft Copilot",
      ],
      teachingMethodology: [
        "Instructor-led training with guided practicals (weekday batch, 2 hrs/day)",
        "Hands-on assignments after every module",
        "5 Portfolio-ready projects including Power BI KPI Dashboard & Capstone",
        "Dedicated interview readiness & portfolio presentation",
      ],
    },
    outcomesHeading: "Key Learning",
    outcomesHighlight: "Outcomes",
    outcomesSubtext:
      "Build job-ready data preparation, SQL querying, Power BI dashboarding, and AI-assisted business storytelling skills.",
    outcomes: [
      "Prepare and analyse business data using Excel and SQL",
      "Create interactive reports and dashboards in Power BI",
      "Use AI assistants responsibly to support analytics tasks and productivity",
      "Translate data findings into business insights and recommendations",
      "Build project work that can be discussed in interviews and included in a portfolio",
    ],
    syllabusSubtitle:
      "8 structured modules across 120–130 hours covering Excel, SQL, Statistics, Power BI, AI for Analytics, Storytelling, and Capstone.",
    syllabusModules: [
      {
        id: "da-1",
        number: "01",
        title: "Data Analytics Foundations",
        lessonsLabel: "Module 01",
        description:
          "Analytics lifecycle, data types, business questions, KPIs, and data-driven decisions.",
        units: ["Practical Output: Business case & KPI-framing exercise"],
      },
      {
        id: "da-2",
        number: "02",
        title: "Excel for Analytics",
        lessonsLabel: "Module 02",
        description:
          "Data cleaning, formulas/functions, sorting/filtering, tables, conditional formatting, lookup functions, PivotTables, charts, and basic What-If analysis.",
        units: ["Practical Output: Sales or operations analysis in Excel"],
      },
      {
        id: "da-3",
        number: "03",
        title: "SQL for Data Analysis",
        lessonsLabel: "Module 03",
        description:
          "SELECT, WHERE, ORDER BY, aggregates, GROUP BY/HAVING, joins, subqueries/CTEs, CASE, date functions, and analytical queries.",
        units: ["Practical Output: Query a relational dataset to answer business questions"],
      },
      {
        id: "da-4",
        number: "04",
        title: "Statistics and Analytical Thinking",
        lessonsLabel: "Module 04",
        description:
          "Descriptive statistics, mean/median, variance & standard deviation, correlation vs causation, sampling, trends & outliers.",
        units: ["Practical Output: Interpret findings from a dataset"],
      },
      {
        id: "da-5",
        number: "05",
        title: "Power BI and Visualization",
        lessonsLabel: "Module 05",
        description:
          "Power Query, data modelling & relationships, star schema, DAX basics, measures, visuals, slicers, drill-through, and report design.",
        units: ["Practical Output: Interactive Power BI KPI dashboard"],
      },
      {
        id: "da-6",
        number: "06",
        title: "AI for Analytics",
        lessonsLabel: "Module 06",
        description:
          "Prompting, AI assistance for formulas and SQL, code review, insight summaries, documentation, privacy, limitations & validation.",
        units: ["Practical Output: AI-assisted workflow with verification checklist"],
      },
      {
        id: "da-7",
        number: "07",
        title: "Business Analysis and Storytelling",
        lessonsLabel: "Module 07",
        description:
          "Translating business needs into analytical questions, selecting metrics, identifying insights, building a narrative, and presenting recommendations.",
        units: ["Practical Output: Insight summary for a mock stakeholder"],
      },
      {
        id: "da-8",
        number: "08",
        title: "Capstone and Interview Readiness",
        lessonsLabel: "Module 08",
        description:
          "Problem definition, data preparation, analysis, dashboard, recommendations, documentation, project presentation & portfolio discussion.",
        units: ["Practical Output: Capstone submission & presentation"],
      },
    ],
    careerRolesTitle: "Career pathways",
    careerRoles: [
      "Data Analyst",
      "Business / MIS Analyst",
      "Power BI / Reporting Analyst",
      "Junior Business Intelligence Analyst",
      "Analytics Engineer (with C-DAC Track)",
    ],
    feeAmount: "₹80,000",
    feeBadge: "Limited Offer",
    feeNote:
      "120–130 hours (4–5 months) instructor-led training with guided practicals, 5 portfolio projects, and optional 40-hour C-DAC Advanced Data Analytics specialisation. Limited Offer fee: ₹80,000 + GST.",
    feeDetails: [
      { label: "Duration", value: "120–130 hours (4–5 months)" },
      { label: "Batch Schedule", value: "Weekdays, 2 hours/day (Batch size 30–40)" },
      { label: "Mode", value: "Instructor-led, guided practicals & projects" },
      { label: "Instructor", value: "Mr. Dipak Ghule & MindLyft AI Faculty" },
      { label: "Fees", value: "₹80,000 + GST (Limited Offer)" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("120–130 hours"),
    instructor: MR_DIPAK_INSTRUCTOR("120–130 Hours Data Analytics Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "Who is Data Analytics with AI designed for?",
        answer:
          "Students, freshers, career switchers, and working professionals starting or upgrading their careers in business and data analytics.",
      },
      {
        question: "What tools and projects are included?",
        answer:
          "You work with Excel, SQL (MySQL/SQL Server), Power BI Desktop, Tableau, Python fundamentals, and GenAI assistants across 5 portfolio projects including an End-to-End Capstone.",
      },
      {
        question: "What is the MindLyft AI × C-DAC progression?",
        answer:
          "After the core analytics track, learners can add the 40-hour Advanced Certification in Data Analytics with AI covering PySpark, Business ML, Advanced Statistics & Forecasting, and Data Pipelines.",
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
      "7 modules, 7 lessons, 30 hours, from Generative AI & Prompt Engineering to Google AI Studio, AI Productivity, Content Creation, and No-Code Automation with n8n.",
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
    title: "Data Science with AI",
    eyebrow: "MINDLYFT AI × C-DAC  /  DATA SCIENCE & MACHINE LEARNING",
    metaTitle: "Data Science with AI | MindLyft AI & C-DAC",
    metaDescription:
      "Comprehensive Data Science with AI program covering Core Python, Advanced SQL, Statistics, Classical Machine Learning, Deep Learning (CNNs & NLP), and Agentic AI with LangChain, RAG & multi-agent systems.",
    description:
      "Python, SQL, statistics, machine learning, deep learning and agentic AI: one pathway from data to deployed AI solution. Start with core Python and SQL, build through data handling, statistics and preprocessing, master classical ML, move into CNNs and NLP, and finish by building and deploying your own Agentic AI solution.",
    certificateBadge: "End-to-End Portfolio Track · Pathway to C-DAC Deep Learning (CD-02)",
    pills: [
      "8 Comprehensive Modules",
      "Python · SQL · Statistics",
      "ML · CNNs · NLP",
      "Agentic AI · LangChain · RAG",
      "Deployed AI Solution",
    ],
    instructorBadge: "Taught by Dr. Pallavi Bangare & MindLyft AI Faculty",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Build and deploy your own AI-powered solution, with progression pathway to the 40-hour MindLyft AI × C-DAC Deep Learning & Neural Network Applications certification.",
    stats: [
      { value: "8 modules", label: "Python to Agentic AI" },
      { value: "Full ML", label: "Supervised & Unsupervised" },
      { value: "DL & NLP", label: "CNNs, Word2Vec, GloVe" },
      { value: "₹90,000 + GST", label: "Limited Offer" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Instructor-Led Classroom & Hybrid",
        time: "Guided Labs & Capstone",
        duration: "Full Data Science & AI Pathway",
        trainer: "Dr. Pallavi Bangare & Data Science Mentors",
      },
      placementSupport: {
        assistance: "Portfolio Project Deployment & Career Guidance",
        commitment: "Final Capstone: Build & Deploy Your Own AI-Powered Solution",
        note: "Progression pathway available to the 40-hour MindLyft AI × C-DAC Deep Learning & Neural Network Applications specialisation.",
      },
      highlights: [
        "Core Python (OOP, File Handling, Regex) & Advanced SQL (Window Functions, Procedures)",
        "Data Handling, EDA & Statistics (pandas, NumPy, Matplotlib, Seaborn)",
        "Full Classical ML: Regression, Trees, Random Forest, KNN, SVM, K-Means, DBSCAN, PCA",
        "Deep Learning & NLP: CNNs (LeNet, AlexNet, VGG, ResNet, Inception), Transfer Learning, Word2Vec, GloVe",
        "Agentic AI: LLMs, LangChain, Tool Calling, Memory Systems, Vector DBs, RAG & Multi-Agent Systems",
      ],
      targetAudience: [
        "Students & Fresh Graduates",
        "Aspiring Data Scientists & ML Engineers",
        "Software Developers Transitioning to AI/ML",
        "Data Analysts Upgrading to ML & Agentic AI",
      ],
      toolsCategories: [
        {
          title: "Python, SQL & Data Stack",
          items: [
            "Python & OOP",
            "SQL (Window Functions, Stored Procedures)",
            "pandas & NumPy",
            "Matplotlib & Seaborn",
          ],
        },
        {
          title: "Machine Learning, Deep Learning & Agentic AI",
          items: [
            "scikit-learn (GridSearchCV, PCA, Ensembles)",
            "CNN Architectures (ResNet, VGG, Transfer Learning)",
            "NLP (Tokenisation, Word2Vec, GloVe)",
            "LangChain & Vector Databases (RAG & Multi-Agent)",
          ],
        },
      ],
      recommendedPlatforms: [
        "Python & Jupyter Notebook",
        "scikit-learn",
        "PyTorch / TensorFlow",
        "LangChain & Vector Databases",
      ],
      teachingMethodology: [
        "Structured progression from Python & SQL to ML, Deep Learning & Agentic AI",
        "Hands-on coding labs, EDA, and hyperparameter tuning exercises",
        "Final Project: Build and deploy your own AI-powered solution",
        "Pathway to MindLyft AI × C-DAC Deep Learning & Neural Network Applications",
      ],
    },
    outcomesHeading: "Key Learning",
    outcomesHighlight: "Outcomes",
    outcomesSubtext:
      "Progress seamlessly from core programming and relational SQL to ML, CNNs, NLP, and deployed Agentic AI systems.",
    outcomes: [
      "Program in Python, including OOP, file handling and regular expressions",
      "Manage relational data with advanced SQL (window functions, stored procedures, triggers, optimisation)",
      "Clean, explore and visualise data with pandas, NumPy, Matplotlib and Seaborn",
      "Build, evaluate and tune supervised and unsupervised ML models",
      "Apply CNN architectures and transfer learning; preprocess text for NLP",
      "Build agentic AI systems with LangChain, vector databases, RAG and multi-agent designs",
    ],
    syllabusSubtitle:
      "8 comprehensive modules from Core Python and SQL to Machine Learning, Deep Learning, and Agentic AI.",
    syllabusModules: [
      {
        id: "dsai-1",
        number: "01",
        title: "Core Python",
        lessonsLabel: "Module 01",
        description:
          "Variables, data types, operators, if-else, loops, functions (lambda, recursion), strings, lists, tuples, sets, dictionaries, file handling (CSV, TXT), exceptions, modules & packages, regular expressions, searching & sorting, and OOP.",
        units: ["Python Programming & OOP"],
      },
      {
        id: "dsai-2",
        number: "02",
        title: "SQL (Database Handling)",
        lessonsLabel: "Module 02",
        description:
          "RDBMS basics, constraints, WHERE, GROUP BY, HAVING, LIMIT, ORDER BY, joins, subqueries, built-in & window functions, stored procedures, UDFs, transactions, triggers, backup, and query optimisation.",
        units: ["Relational Databases & Advanced SQL"],
      },
      {
        id: "dsai-3",
        number: "03",
        title: "Python for Data",
        lessonsLabel: "Module 03",
        description:
          "pandas, NumPy, Matplotlib, Seaborn, data cleaning, and Exploratory Data Analysis (EDA).",
        units: ["EDA & Data Visualisation"],
      },
      {
        id: "dsai-4",
        number: "04",
        title: "Statistics for Data",
        lessonsLabel: "Module 04",
        description:
          "Mean, median, mode, standard deviation, probability, correlation, and hypothesis testing.",
        units: ["Statistical Analysis & Hypothesis Testing"],
      },
      {
        id: "dsai-5",
        number: "05",
        title: "Data Cleaning & Preprocessing",
        lessonsLabel: "Module 05",
        description:
          "Missing values, duplicate removal, outlier detection, encoding, feature scaling, and train-test split.",
        units: ["Feature Engineering & Data Preparation"],
      },
      {
        id: "dsai-6",
        number: "06",
        title: "Machine Learning",
        lessonsLabel: "Module 06",
        description:
          "Supervised, unsupervised & reinforcement learning; Linear, Multiple & Logistic Regression; Decision Tree, Random Forest, KNN, SVM, Naive Bayes; K-Means, Hierarchical, DBSCAN, PCA; Evaluation Metrics (MAE, MSE, RMSE, R², F1); Cross-Validation, GridSearchCV & RandomizedSearchCV.",
        units: ["Classical Machine Learning & Hyperparameter Tuning"],
      },
      {
        id: "dsai-7",
        number: "07",
        title: "Deep Learning",
        lessonsLabel: "Module 07",
        description:
          "CNN image processing, convolution, pooling, padding, LeNet, AlexNet, VGG, ResNet, Inception, data augmentation, transfer learning; plus NLP text preprocessing, tokenisation, Word2Vec, and GloVe.",
        units: ["Computer Vision (CNNs) & NLP Embeddings"],
      },
      {
        id: "dsai-8",
        number: "08",
        title: "Agentic AI",
        lessonsLabel: "Module 08",
        description:
          "LLM fundamentals, LangChain basics, tools & function calling, agent architectures, memory systems, vector databases & RAG, and multi-agent systems.",
        units: ["Final Output: Build and deploy your own AI-powered solution"],
      },
    ],
    careerRolesTitle: "Career pathways",
    careerRoles: [
      "Data Scientist (Junior)",
      "Machine Learning Engineer (Junior)",
      "Data Analyst",
      "AI / ML Developer",
      "Deep Learning Associate",
    ],
    feeAmount: "₹90,000",
    feeBadge: "Limited Offer",
    feeNote:
      "8 comprehensive modules from Python & SQL to Classical ML, Deep Learning (CNNs/NLP), and deployed Agentic AI solutions. Limited Offer fee: ₹90,000 + GST.",
    feeDetails: [
      { label: "Curriculum", value: "8 modules (Python, SQL, ML, DL, Agentic AI)" },
      { label: "Final Project", value: "Build & deploy your own AI-powered solution" },
      { label: "Lead Instructor", value: "Dr. Pallavi Bangare & Data Science Faculty" },
      { label: "Fees", value: "₹90,000 + GST (Limited Offer)" },
    ],
    whyMindLyft: WHY_MINDLYFT_IN_PERSON("Data Science with AI"),
    instructor: DR_PALLAVI_INSTRUCTOR("Data Science with AI Program"),
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "What does Data Science with AI cover?",
        answer:
          "It covers 8 full modules: Core Python, Advanced SQL, Python for Data (pandas/NumPy), Statistics, Data Cleaning, Machine Learning (supervised & unsupervised), Deep Learning (CNNs & NLP), and Agentic AI (LangChain, RAG & multi-agent systems).",
      },
      {
        question: "What is the final capstone?",
        answer:
          "Every learner finishes by building and deploying their own end-to-end AI-powered solution.",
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
    syllabusSubtitle: "Course syllabus, 5 modules, 40 hours.",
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
      "Course syllabus, 9 modules, 100 hours covering IT & OS Hardening, Networking, Governance, AI Security, OSINT & Dark Web, VAPT, Cloud Security, Incident Response, and Digital Forensics.",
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

  "ai-powered-cybersecurity-professional-certification": {
    slug: "ai-powered-cybersecurity-professional-certification",
    title: "AI-Powered Cybersecurity Professional Certification",
    eyebrow: "C3iHub IIT KANPUR  /  PROFESSIONAL CERTIFICATION PORTFOLIO",
    metaTitle:
      "AI-Powered Cybersecurity Professional Certification | MindLyft AI & C3iHub IIT Kanpur",
    metaDescription:
      "100-hour Hybrid AI-Powered Cybersecurity Professional Certification with C3iHub, IIT Kanpur & MindLyft AI. Choose Level 1 (40h, ₹50,000), Level 2 (60h, ₹75,000), or Complete Combo (100h, ₹1,20,300).",
    description:
      "A comprehensive 100-hour hybrid learning program bridging academic learning and real-world industry expectations. Built in collaboration with C3iHub, IIT Kanpur, combining 40% classroom training, 30% recorded content, and 30% live online interactive sessions across 9 modules from OS Hardening and VAPT to AI Security, Cloud Security, Threat Intelligence, and Digital Forensics.",
    certificateBadge: "Co-Branded MindLyft AI & C3iHub, IIT Kanpur Certification",
    pills: [
      "100 hours Hybrid",
      "Level 1 (40h) · Level 2 (60h)",
      "9 modules",
      "40% Classroom · 30% Recorded · 30% Live",
      "₹1,20,300 Combo",
    ],
    instructorBadge: "Lead instructors: Aman Raj & C3iHub IIT Kanpur Faculty",
    primaryCtaLabel: "Enrol Now",
    secondaryCtaLabel: "Book a free counselling call",
    heroNote:
      "Choose Level 1 (40 hrs, ₹50,000), Level 2 (60 hrs, ₹75,000), or the Complete Combo (100 hrs, ₹1,20,300, saving ₹4,700).",
    stats: [
      { value: "100 hours", label: "Hybrid learning model" },
      { value: "9 modules", label: "Level 1 + Level 2" },
      { value: "C3iHub IITK", label: "Co-branded certificate" },
      { value: "₹50K–₹1.2L", label: "Flexible level fees" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Hybrid (Classroom + Recorded + Live Online)",
        time: "40% Classroom · 30% Recorded · 30% Live",
        duration: "40h Level 1 · 60h Level 2 · 100h Combo",
        trainer: "Aman Raj, Ajinkya Panday, Kuche Ganesh & C3iHub Mentors",
      },
      placementSupport: {
        assistance: "Co-Branded MindLyft AI & C3iHub, IIT Kanpur Certificate",
        commitment: "Capstone Labs, SOC Operations & Career Pathways",
        note: "Includes real-world security labs using Burp Suite, OWASP ZAP, Wireshark, Nmap, Metasploit, Autopsy, Splunk/ELK, and AWS/Azure security tools.",
      },
      highlights: [
        "100 Hours Hybrid: 40% Classroom + 30% Recorded + 30% Live Online",
        "Level 1 Foundation (40 hrs, ₹50,000/-): IT Hardening, Networking, VAPT & Cloud",
        "Level 2 Advanced (60 hrs, ₹75,000/-): AI Security, OSINT, SOC, IR & Forensics",
        "Complete Combo (100 hrs, ₹1,20,300/-): Full mastery & saves ₹4,700",
        "Co-branded certification by MindLyft AI & C3iHub, IIT Kanpur",
      ],
      targetAudience: [
        "Students & Graduates",
        "Tech Professionals & IT Engineers",
        "SOC & Security Operations Aspirants",
        "Network & Cloud Engineers",
        "Penetration Testers & VAPT Learners",
        "Career Switchers into Cybersecurity",
        "Working Professionals Upskilling in AI Security",
        "Digital Forensics & Incident Response Aspirants",
      ],
      toolsCategories: [
        {
          title: "Networking, VAPT & OS Hardening Tools",
          items: [
            "Wireshark, Nmap & Snort",
            "Burp Suite & OWASP ZAP",
            "Postman, Nikto & SQLMap",
            "Linux Hardening & UFW",
          ],
        },
        {
          title: "AI Security, Cloud, OSINT & Forensics",
          items: [
            "AI Risk & Adversarial Testing Tools",
            "Maltego, Shodan & Tor",
            "AWS / Azure Security & Splunk / ELK",
            "Autopsy, FTK Imager & Volatility",
          ],
        },
      ],
      recommendedPlatforms: [
        "Burp Suite & OWASP ZAP",
        "Wireshark & Nmap",
        "Splunk / ELK SIEM",
        "Autopsy & Volatility",
      ],
      teachingMethodology: [
        "40% Classroom In-Person Hands-On Training",
        "30% Self-Paced Recorded Concept Modules",
        "30% Live Online Interactive Labs, Simulations & Q&A",
        "Real-World Security Audits, Cloud Threat Scenarios & Forensics Cases",
      ],
    },
    outcomesHeading: "Program",
    outcomesHighlight: "Outcomes",
    outcomesSubtext:
      "Graduate with verified hands-on security engineering, VAPT, AI governance, cloud defense, and incident investigation skills.",
    outcomes: [
      "Harden Windows/Linux operating systems and configure firewalls, VPNs & IDS/IPS",
      "Perform web and API vulnerability assessments with OWASP Top 10, Burp Suite & ZAP",
      "Secure enterprise AI models against prompt injection, adversarial attacks & data leakage",
      "Conduct OSINT, dark web threat monitoring, and enterprise risk/compliance audits",
      "Deploy cloud IAM, CSPM, and SOC SIEM monitoring with MITRE ATT&CK workflows",
      "Lead incident response, malware analysis, and disk/memory digital forensics investigations",
    ],
    syllabusSubtitle:
      "9 industry-aligned modules spanning Level 1 (40 hrs) and Level 2 (60 hrs) across 100 hours of hybrid learning.",
    syllabusModules: [
      {
        id: "cyber-port-1",
        number: "01",
        title: "Fundamentals of IT & OS Hardening",
        lessonsLabel: "Module 01",
        description:
          "IT architecture, OS security fundamentals, Windows & Linux hardening, system patching, access control, privilege management, and malware protection.",
        units: [
          "Configure Windows & Linux security settings",
          "Implement user permissions and patch management",
          "Tools: Linux Hardening Tools, Windows Defender, UFW",
        ],
      },
      {
        id: "cyber-port-2",
        number: "02",
        title: "Networking & Network Security",
        lessonsLabel: "Module 02",
        description:
          "TCP/IP, OSI model, ports and protocols, firewalls, IDS/IPS, VPNs, network traffic monitoring, and defending against DoS, MITM, and sniffing.",
        units: [
          "Packet capture & network traffic analysis",
          "Firewall rule configuration and port scanning",
          "Tools: Wireshark, Nmap, Snort",
        ],
      },
      {
        id: "cyber-port-3",
        number: "03",
        title: "Cyber Security & Governance",
        lessonsLabel: "Module 03",
        description:
          "CIA Triad, risk management and threat assessment, ISO 27001, NIST, GDPR, DPDP Act, and security policies, audits, and compliance.",
        units: [
          "Risk assessment exercise and policy drafting",
          "Compliance framework mapping (ISO 27001 / NIST / DPDP)",
          "Tools: Risk Matrix Templates, Compliance Checklists",
        ],
      },
      {
        id: "cyber-port-4",
        number: "04",
        title: "AI Security & Governance",
        lessonsLabel: "Module 04",
        description:
          "AI threat landscape, adversarial attacks, prompt injection, securing AI/ML models and data pipelines, ethical AI, and AI governance frameworks.",
        units: [
          "Testing AI prompt vulnerabilities and securing pipelines",
          "AI risk assessment and model governance simulation",
          "Tools: AI Testing Tools, Python, Adversarial Frameworks",
        ],
      },
      {
        id: "cyber-port-5",
        number: "05",
        title: "OSINT & Dark Web Intelligence",
        lessonsLabel: "Module 05",
        description:
          "OSINT techniques and tools, footprinting and reconnaissance, dark web architecture and Tor, threat intelligence gathering, and cyber threat profiling.",
        units: [
          "OSINT data gathering and digital footprinting",
          "Threat profiling exercise and dark web intelligence",
          "Tools: Maltego, Shodan, theHarvester, Tor",
        ],
      },
      {
        id: "cyber-port-6",
        number: "06",
        title: "VAPT (Web & API Security Testing)",
        lessonsLabel: "Module 06",
        description:
          "Vulnerability assessment vs penetration testing, OWASP Top 10, SQL injection, XSS, CSRF, API security testing, and penetration testing reporting.",
        units: [
          "Web app scanning and API vulnerability testing",
          "Exploit simulation & VAPT remediation reporting",
          "Tools: Burp Suite, OWASP ZAP, Postman, Nikto, SQLMap",
        ],
      },
      {
        id: "cyber-port-7",
        number: "07",
        title: "Cloud Computing & Security",
        lessonsLabel: "Module 07",
        description:
          "Cloud architecture (IaaS, PaaS, SaaS), shared responsibility model, IAM, cloud network & data security, and cloud misconfigurations.",
        units: [
          "IAM policy configuration and cloud security audits",
          "Simulating and fixing cloud misconfigurations",
          "Tools: AWS / Azure Security Tools, CloudTrail, CSPM Tools",
        ],
      },
      {
        id: "cyber-port-8",
        number: "08",
        title: "Incident Response & Threat Intelligence",
        lessonsLabel: "Module 08",
        description:
          "Incident response lifecycle, SOC operations and SIEM, log monitoring and threat detection, MITRE ATT&CK framework, and containment & recovery.",
        units: [
          "SIEM log analysis and alert triage",
          "Simulated incident response and threat hunting",
          "Tools: Splunk / ELK Stack, SIEM Tools, MITRE ATT&CK",
        ],
      },
      {
        id: "cyber-port-9",
        number: "09",
        title: "Digital Forensics & Investigations",
        lessonsLabel: "Module 09",
        description:
          "Digital forensics fundamentals, evidence acquisition and chain of custody, disk, memory and network forensics, log analysis, and forensic reporting.",
        units: [
          "Disk image analysis and deleted file recovery",
          "Memory dump investigation & forensic case report",
          "Tools: Autopsy, FTK Imager, Volatility, Wireshark",
        ],
      },
    ],
    careerRolesTitle: "Career pathways",
    careerRoles: [
      "Cybersecurity Analyst",
      "SOC Analyst",
      "VAPT / Penetration Tester",
      "Cloud Security Engineer",
      "AI Security Specialist",
      "Threat Intelligence Analyst",
      "Digital Forensics Investigator",
      "Risk & Governance Consultant",
    ],
    feeAmount: "₹1,20,300",
    feeNote:
      "Complete 100-Hour Combo (₹1,20,300/- saves ₹4,700). Individual levels also available: Level 1 (40 hrs, ₹50,000/-) and Level 2 (60 hrs, ₹75,000/-).",
    feeDetails: [
      { label: "Level 1 (40 Hours)", value: "₹50,000/- · Foundation & Core Security" },
      { label: "Level 2 (60 Hours)", value: "₹75,000/- · Advanced, AI & Cloud Security" },
      { label: "Complete Combo (100 Hours)", value: "₹1,20,300/- (Save ₹4,700)" },
      { label: "Learning Format", value: "40% Classroom · 30% Recorded · 30% Live Online" },
      {
        label: "Certification",
        value: "Co-branded MindLyft AI & C3iHub, IIT Kanpur",
      },
      { label: "Lead Faculty", value: "Aman Raj, Ajinkya Panday, Kuche Ganesh & C3iHub Team" },
    ],
    whyMindLyft: WHY_MINDLYFT_ONLINE,
    instructor: AMAN_RAJ_INSTRUCTOR,
    studentReviews: IIT_STUDENT_REVIEWS,
    faqs: [
      {
        question: "What are the three options in the Cybersecurity Course Portfolio?",
        answer:
          "You can enrol in Level 1 Foundation & Core Security (40 hours, ₹50,000/-), Level 2 Advanced, AI & Cloud Security (60 hours, ₹75,000/-), or the Complete Combo covering all 9 modules across 100 hours for ₹1,20,300/- (saving ₹4,700).",
      },
      {
        question: "How does the 100-hour Hybrid Learning Model work?",
        answer:
          "It blends 40% classroom training, 30% self-paced recorded content, and 30% live online interactive labs, simulations, and mentorship.",
      },
      {
        question: "What certificate do learners receive?",
        answer:
          "Graduates earn a co-branded MindLyft AI & C3iHub, IIT Kanpur Professional Certification.",
      },
    ],
  },
};

PROGRAMS_BY_SLUG["ai-in-cybersecurity-non-technical-track-all-backgrounds"] = {
  ...PROGRAMS_BY_SLUG["75-hours-course-for-non-technical"],
  slug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
};

PROGRAMS_BY_SLUG["ai-in-cybersecurity-technical-track-tech-background"] = {
  ...PROGRAMS_BY_SLUG["75-hours-course-for-technical"],
  slug: "ai-in-cybersecurity-technical-track-tech-background",
};

PROGRAMS_BY_SLUG["data-analytics-with-ai"] = {
  ...PROGRAMS_BY_SLUG["fundamentals-of-data-analytics"],
  slug: "data-analytics-with-ai",
};

PROGRAMS_BY_SLUG["data-science-with-ai"] = {
  ...PROGRAMS_BY_SLUG["machine-learning-with-ai"],
  slug: "data-science-with-ai",
};

PROGRAMS_BY_SLUG["cloud-computing-with-ai"] = {
  ...PROGRAMS_BY_SLUG["python-for-ai-intelligent-automation"],
  slug: "cloud-computing-with-ai",
};

Object.assign(PROGRAMS_BY_SLUG, CDAC_COURSES_BY_SLUG);


