export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface HeroSlide {
  id: string;
  headlineTop: string;
  headlineBottom: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CourseItem {
  step: string;
  title: string;
  description: string;
  date: string;
  time: string;
  instructor: string;
  image: string;
  imageAlt: string;
}

export interface CompanyLogo {
  name: string;
  image: string;
  row: 1 | 2;
}

export interface HubFeature {
  number: string;
  title: string;
  description: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface TestimonialItem {
  id: number;
  name: string;
  quote: string;
  rating: string;
  image: string;
  backdrop: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  instructor: string;
  image: string;
}

export interface LabSlide {
  id: string;
  title: string;
  image: string;
}

export interface MentorItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  guided: string;
  image: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", active: true },
  { label: "Academy", href: "/#training-hub" },
  { label: "Courses", href: "/courses" },
  { label: "Blogs", href: "/#workshops" },
  { label: "Resources", href: "/#experience" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "#contact" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "ai-builders-lab",
    headlineTop: "Learn AI by building it.",
    headlineBottom: "Launch a career that lasts.",
    description:
      "Master Data Analytics, Generative AI, Agentic AI & Cybersecurity through hands-on projects, expert mentorship, and IIT Kanpur's C3iHub joint certification.",
    image: "/images/lab-1.jpg",
    imageAlt: "Mentor guiding learners building AI pipelines at MindLyft Kalam Lab",
  },
  {
    id: "kalam-lab",
    headlineTop: "Build production AI systems.",
    headlineBottom: "Train inside the Kalam Lab.",
    description:
      "Collaborate directly with industry architects on LLM pipelines, Agentic workflows, and enterprise data engineering at our Akurdi, Pune innovation center.",
    image: "/images/course-1.jpg",
    imageAlt: "Neural AI architecture & enterprise intelligence systems",
  },
  {
    id: "cyber-war-room",
    headlineTop: "Hands-on mentorship.",
    headlineBottom: "Real industry readiness.",
    description:
      "From foundational Python and Analytics to Cybersecurity War Room simulations, every cohort is designed around real hiring benchmarks.",
    image: "/images/lab-2.jpg",
    imageAlt: "Learners collaborating on analytics and AI projects at MindLyft campus",
  },
];

export const COURSES: CourseItem[] = [
  {
    step: "01",
    title: "Agentic AI, LLM & Generative AI Systems Program",
    description:
      "Explore how Generative AI and Agentic AI work, with practical applications for productivity, creativity, and everyday tasks.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-1.jpg",
    imageAlt: "Laptop showing glowing AI neural circuit",
  },
  {
    step: "02",
    title: "Advanced AI & ML Certification Program",
    description:
      "Master deep learning architectures, model deployment, and end-to-end MLOps pipelines with production-grade datasets and real mentor reviews.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-2.jpg",
    imageAlt: "Laptop in high-performance AI server data center",
  },
  {
    step: "03",
    title: "AI Assisted Software Development & Automation",
    description:
      "Accelerate full-stack software engineering with AI copilots, automated test generation, CI/CD workflows, and intelligent system orchestration.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-4.jpg",
    imageAlt: "AI assistant robot collaborating on laptop workflows",
  },
  {
    step: "04",
    title: "Professional Prompt Engineering & AI Communication",
    description:
      "Design structured prompts, retrieval workflows, and multi-step reasoning frameworks for enterprise AI assistants and content automation.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-3.jpg",
    imageAlt: "Human and AI robot strategizing over chess board",
  },
  {
    step: "05",
    title: "AI Powered Data Analytics & Business Intelligence",
    description:
      "Transform raw enterprise data into executive dashboards, predictive insights, and automated KPI storytelling using SQL, Power BI, and AI.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-5.jpg",
    imageAlt: "Data specialist presenting holographic analytics charts",
  },
  {
    step: "06",
    title: "Python for AI & Intelligent Automation",
    description:
      "Build rock-solid programming foundations in Python, data structures, APIs, and workflow automation tailored for modern AI engineering.",
    date: "20 November 2026",
    time: "6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-6.jpg",
    imageAlt: "Glowing Python emblem on futuristic AI grid",
  },
];

export const COMPANY_LOGOS: CompanyLogo[] = [
  { name: "Motilal Oswal", image: "/images/company-motilal.png", row: 1 },
  { name: "Citibank", image: "/images/company-citibank.png", row: 1 },
  { name: "KPMG", image: "/images/company-kpmg.png", row: 1 },
  { name: "eClerx", image: "/images/company-eclerx.png", row: 1 },
  { name: "TCS", image: "/images/company-tcs.png", row: 1 },
  { name: "Acuity Knowledge Partners", image: "/images/company-acuity.png", row: 1 },
  { name: "Clearwater Analytics", image: "/images/company-clearwater.png", row: 2 },
  { name: "Capita", image: "/images/company-capita.png", row: 2 },
  { name: "HSBC", image: "/images/company-hsbc.png", row: 2 },
  { name: "Infosys", image: "/images/company-infosys.png", row: 2 },
  { name: "PwC", image: "/images/company-pwc.png", row: 2 },
  { name: "SS&C", image: "/images/company-ssc.png", row: 2 },
];

export const HUB_FEATURES: HubFeature[] = [
  {
    number: "1",
    title: "MindLyft Training Hub",
    description: "Students get admission through our MindLyft Hub.",
    position: "top-left",
  },
  {
    number: "2",
    title: "Learn from Industry Experts",
    description: "Get trained by industry experts and build in-demand skills.",
    position: "top-right",
  },
  {
    number: "3",
    title: "Practice on Live Projects",
    description: "Apply your learning by working on real-time projects.",
    position: "bottom-left",
  },
  {
    number: "4",
    title: "Work on Live Projects",
    description: "Learn by applying your skills to real-world projects.",
    position: "bottom-right",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Sanket Khabiya",
    quote:
      "Mindlyft AI is a great place for anyone looking to explore and upskill in the field of Artificial Intelligence. The facility is well-organized, the environment is professional, and the team is knowledgeable and supportive.",
    rating: "4.5/5",
    image: "/images/testimonial-1.png",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 2,
    name: "Sneha Kulkarni",
    quote:
      "Mindlyft AI is a great place for anyone looking to explore and upskill in the field of Artificial Intelligence. The facility is well-organized, the environment is professional, and the team is knowledgeable and supportive.",
    rating: "4.8/5",
    image: "/images/testimonial-2.png",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    quote:
      "The live project mentorship at Akurdi campus helped me transition into Generative AI engineering. Every concept from RAG to multi-agent systems was taught hands-on with real datasets.",
    rating: "4.9/5",
    image: "/images/mentor-5.png",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F3ECE2 100%)",
  },
  {
    id: 4,
    name: "Aditi Joshi",
    quote:
      "Working inside the Kalam Lab alongside experienced practitioners gave me complete confidence during technical interviews. The curriculum aligns directly with what Pune tech teams hire for.",
    rating: "4.7/5",
    image: "/images/mentor-4.png",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 5,
    name: "Aarav Patil",
    quote:
      "From Python fundamentals to deploying production LLM apps, the mentors guided every step personally. Their mock interviews and portfolio reviews made all the difference.",
    rating: "4.8/5",
    image: "/images/mentor-2.png",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 6,
    name: "Priya Nair",
    quote:
      "Hands-on workshops, structured doubt-solving, and IIT Kanpur C3iHub joint certification gave my analytics career a huge boost within months.",
    rating: "4.9/5",
    image: "/images/mentor-1.png",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 7,
    name: "Vikram Shinde",
    quote:
      "The faculty genuinely cares until you land the role. The practical labs and peer learning culture at MindLyft AI are unmatched in Pune.",
    rating: "4.8/5",
    image: "/images/mentor-3.png",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: "gen-agentic-ai",
    title: "Generative and Agentic AI",
    description:
      "An introduction to generative AI tools and techniques, focusing on productivity, creativity, and practical workplace applications.",
    dateTime: "2026-11-20 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-1.jpg",
  },
  {
    id: "data-analytics-ai",
    title: "Data Analytics with AI",
    description:
      "Discover how AI-assisted SQL, automated dashboards, and predictive storytelling turn complex business datasets into clear executive decisions.",
    dateTime: "2026-11-22 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-2.jpg",
  },
  {
    id: "python-using-ai",
    title: "Python Using AI",
    description:
      "Learn Python programming essentials accelerated by AI coding workflows, automation scripts, and real-world API integrations.",
    dateTime: "2026-11-24 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-3.jpg",
  },
  {
    id: "data-science-ml",
    title: "Data Science with Machine Learning",
    description:
      "Build, train, and evaluate end-to-end supervised and unsupervised machine learning models using live industry case studies.",
    dateTime: "2026-11-26 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-4.jpg",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    description:
      "Master structured prompting, chain-of-thought reasoning, and reusable prompt templates for reliable enterprise LLM outputs.",
    dateTime: "2026-11-28 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-5.jpg",
  },
  {
    id: "career-accelerator",
    title: "Data Science Career Accelerator",
    description:
      "Prepare your AI portfolio, system design case studies, and technical interview strategy with hiring leaders in Pune.",
    dateTime: "2026-11-30 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-6.jpg",
  },
  {
    id: "smart-ai-llm-rag",
    title: "Smart AI Systems using LLM + RAG",
    description:
      "Architect retrieval-augmented generation pipelines with vector databases, hybrid search, and grounded enterprise citations.",
    dateTime: "2026-12-02 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-7.jpg",
  },
  {
    id: "next-gen-neural",
    title: "Next-Gen AI: Neural Networks & Applications",
    description:
      "Explore modern deep neural network architectures, vision-language models, and real-time edge inference applications.",
    dateTime: "2026-12-04 6:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/workshop-8.jpg",
  },
];

export const LAB_SLIDES: LabSlide[] = [
  {
    id: "kalam-lab",
    title: "Kalam Lab — Collaborative AI Engineering",
    image: "/images/lab-1.jpg",
  },
  {
    id: "cyber-war-room",
    title: "Cybersecurity War Room & Center",
    image: "/images/lab-3.jpg",
  },
  {
    id: "project-studio",
    title: "Applied ML & Data Studio",
    image: "/images/lab-2.jpg",
  },
];

export const MENTORS: MentorItem[] = [
  {
    id: "ananya-deshmukh",
    name: "Dr. Ananya Deshmukh",
    role: "Principal AI Research Mentor",
    experience: "9+ Year Experience",
    guided: "400+ Students",
    image: "/images/mentor-1.png",
  },
  {
    id: "rohit-kulkarni",
    name: "Rohit Kulkarni",
    role: "Lead ML Systems Architect",
    experience: "8+ Year Experience",
    guided: "350+ Students",
    image: "/images/mentor-2.png",
  },
  {
    id: "tushar-sharma",
    name: "Tushar Sharma",
    role: "Industry Expert & Lead Mentor",
    experience: "10+ Year Experience",
    guided: "500+ Students",
    image: "/images/mentor-3.png",
  },
  {
    id: "meera-joshi",
    name: "Meera Joshi",
    role: "Generative AI & NLP Lead",
    experience: "7+ Year Experience",
    guided: "320+ Students",
    image: "/images/mentor-4.png",
  },
  {
    id: "siddharth-patil",
    name: "Siddharth Patil",
    role: "Cybersecurity & Data Mentor",
    experience: "11+ Year Experience",
    guided: "450+ Students",
    image: "/images/mentor-5.png",
  },
];
