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

export interface AcademyDropdownItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  tag: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", active: true },
  { label: "Academy", href: "/academy" },
  { label: "Courses", href: "/courses" },
  { label: "Blogs", href: "/blog" },
  { label: "Workshops", href: "/ai-workshops" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

export const ACADEMY_DROPDOWN_ITEMS: AcademyDropdownItem[] = [
  {
    id: "iit-programs",
    title: "IIT Programs",
    subtitle: "C3iHub, IIT Kanpur Joint Cyber Security Certification",
    href: "/iit-kanpur-cyber-security-course",
    tag: "IIT Kanpur",
  },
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
];

export const COURSES: CourseItem[] = [
  {
    step: "01",
    title: "Agentic AI, LLMs and Generative AI Systems Program",
    description:
      "Master Python, Machine Learning, Deep Learning, NLP, Generative AI, LLMs, RAG, and Agentic AI across 120 teaching hours over 5 months.",
    date: "21 Dec 2026",
    time: "11:00 AM – 1:00 PM",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-1.jpg",
    imageAlt: "Laptop showing glowing AI neural circuit",
  },
  {
    step: "02",
    title: "Data Analytics with AI",
    description:
      "Master Excel, SQL, Statistics, Power BI dashboards, and AI assistants for business storytelling across 120–130 hours.",
    date: "Dates to Be Announced",
    time: "2 hrs/day",
    instructor: "Mr. Dipak Ghule",
    image: "/images/course-5.jpg",
    imageAlt: "Data specialist presenting holographic analytics charts",
  },
  {
    step: "03",
    title: "Data Science with AI",
    description:
      "Progress from Core Python and Advanced SQL through Statistics, Machine Learning, CNNs, NLP, and Agentic AI to deploy your own AI solution.",
    date: "Dates to Be Announced",
    time: "Hybrid",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-portfolio-1.jpg",
    imageAlt: "Data science neural architecture visualization",
  },
  {
    step: "04",
    title: "AI-Powered Cybersecurity Professional Certification",
    description:
      "100-hour Hybrid Portfolio with C3iHub, IIT Kanpur covering OS Hardening, Networking, VAPT, AI Security, OSINT, Cloud Security, and Digital Forensics.",
    date: "Dates to Be Announced",
    time: "Hybrid",
    instructor: "Aman Raj",
    image: "/images/course-portfolio-3.jpg",
    imageAlt: "AI-powered cybersecurity operations dashboard",
  },
  {
    step: "05",
    title: "AI in Cybersecurity – Technical Track (Tech Background)",
    description:
      "75-hour online technical cybersecurity program with C3iHub, IIT Kanpur covering system, network, encryption, OWASP AppSec, and OS protection.",
    date: "Dates to Be Announced",
    time: "Online",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-4.jpg",
    imageAlt: "Cybersecurity systems and network protection interface",
  },
  {
    step: "06",
    title: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
    description:
      "75-hour beginner-friendly cybersecurity skilling program with C3iHub, IIT Kanpur covering cyber hygiene, UPI fraud prevention, and digital safety.",
    date: "Dates to Be Announced",
    time: "Online",
    instructor: "Dr. Pallavi Bangare",
    image: "/images/course-3.jpg",
    imageAlt: "Digital safety and cyber hygiene training",
  },
  {
    step: "07",
    title: "Cloud Computing with AI",
    description:
      "150-hour Cloud & DevOps program with C-DAC AWS Core modules covering AWS, Azure, GCP, Docker, Kubernetes, Terraform, CI/CD, and GenAI on cloud.",
    date: "Dates to Be Announced",
    time: "Hybrid",
    instructor: "MindLyft AI & C-DAC Faculty",
    image: "/images/course-2.jpg",
    imageAlt: "Cloud computing and DevOps server infrastructure",
  },
];

export const COMPANY_LOGOS: CompanyLogo[] = [
  { name: "Motilal Oswal", image: "/images/company-motilal.png", row: 1 },
  { name: "Citibank", image: "/images/company-citibank.png", row: 1 },
  { name: "KPMG", image: "/images/company-kpmg.png", row: 1 },
  { name: "eClerx", image: "/images/company-eclerx.png", row: 1 },
  { name: "TCS", image: "/images/Tata_Consultancy_Services_old_logo.svg.webp", row: 1 },
  { name: "Acuity Knowledge Partners", image: "/images/company-acuity.webp", row: 1 },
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
    name: "Atharva Thakare",
    quote:
      "MindLyft AI gave me hands-on exposure to Python, Machine Learning, and Generative AI projects. The in-person mentorship and structured guidance at the Akurdi campus helped me build real confidence for technical interviews.",
    rating: "4.8/5",
    image: "/images/01_Atharva Thakare_5_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 2,
    name: "Dhananjay Solanke",
    quote:
      "The live project mentorship and practical labs at MindLyft AI bridged the gap between classroom concepts and production engineering. Every module was focused on real-world problem solving.",
    rating: "4.9/5",
    image: "/images/02_Dhananjay Solanke_11_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 3,
    name: "Mrunmayee Pusadkar",
    quote:
      "From data analytics to AI workflows, the trainers explain every concept clearly and support you through every assignment. The portfolio projects and mock interviews made a huge difference.",
    rating: "4.8/5",
    image: "/images/03_Mrunmayee Pusadkar_5_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F3ECE2 100%)",
  },
  {
    id: 4,
    name: "Vaishnavi Ingale",
    quote:
      "Working inside the MindLyft AI lab alongside experienced mentors gave me complete clarity on modern AI tools and deployment. The curriculum directly matches what tech teams hire for.",
    rating: "4.9/5",
    image: "/images/04_Vaishnavi Ingale_7_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 5,
    name: "Vallabh Padhye",
    quote:
      "From Python foundations to building end-to-end LLM and RAG applications, the mentors guided every step personally. Their code reviews and career support were invaluable.",
    rating: "4.9/5",
    image: "/images/05_Vallabh Padhye_10_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 6,
    name: "Surita Sahu",
    quote:
      "Hands-on workshops, structured doubt-solving, and supportive faculty created the best learning environment. I gained practical skills I could immediately demonstrate in interviews.",
    rating: "4.8/5",
    image: "/images/06_Surita Sahu_4_LPA.jpeg",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: "gen-agentic-ai",
    title: "Generative and Agentic AI",
    description:
      "An introduction to generative AI tools and techniques, focusing on productivity, creativity, and practical workplace applications.",
    dateTime: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare · AI, ML & Security",
    image: "/images/workshop-1.jpg",
  },
  {
    id: "data-analytics-ai",
    title: "Data Analytics with AI",
    description:
      "Discover how AI-assisted SQL, automated dashboards, and predictive storytelling turn complex business datasets into clear executive decisions.",
    dateTime: "Dates to Be Announced",
    instructor: "Dipak Ghule · Data Analytics & BI",
    image: "/images/workshop-2.jpg",
  },
  {
    id: "python-using-ai",
    title: "Python Using AI",
    description:
      "Learn Python programming essentials accelerated by AI coding workflows, automation scripts, and real-world API integrations.",
    dateTime: "Dates to Be Announced",
    instructor: "Mahesh Panhale · AI Systems & Engineering",
    image: "/images/workshop-3.jpg",
  },
  {
    id: "data-science-ml",
    title: "Data Science with Machine Learning",
    description:
      "Build, train, and evaluate end-to-end supervised and unsupervised machine learning models using live industry case studies.",
    dateTime: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare · AI & Machine Learning",
    image: "/images/workshop-4.jpg",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    description:
      "Master structured prompting, chain-of-thought reasoning, and reusable prompt templates for reliable enterprise LLM outputs.",
    dateTime: "Dates to Be Announced",
    instructor: "Vishal Dahibhate · Applied AI & Automation",
    image: "/images/workshop-5.jpg",
  },
  {
    id: "career-accelerator",
    title: "Data Science Career Accelerator",
    description:
      "Prepare your AI portfolio, system design case studies, and technical interview strategy with hiring leaders in Pune.",
    dateTime: "Dates to Be Announced",
    instructor: "Dipak Ghule · Data Analytics & BI",
    image: "/images/workshop-6.jpg",
  },
  {
    id: "smart-ai-llm-rag",
    title: "Smart AI Systems using LLM + RAG",
    description:
      "Architect retrieval-augmented generation pipelines with vector databases, hybrid search, and grounded enterprise citations.",
    dateTime: "Dates to Be Announced",
    instructor: "Mahesh Panhale · AI Systems & Engineering",
    image: "/images/workshop-7.jpg",
  },
  {
    id: "next-gen-neural",
    title: "Next-Gen AI: Neural Networks & Applications",
    description:
      "Explore modern deep neural network architectures, vision-language models, and real-time edge inference applications.",
    dateTime: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare · AI & Machine Learning",
    image: "/images/workshop-8.jpg",
  },
];

export const LAB_SLIDES: LabSlide[] = [
  {
    id: "exp-1",
    title: "MindLyft AI Classroom",
    image: "/images/classroom.jpg",
  },
  {
    id: "exp-2",
    title: "Kalam Lab",
    image: "/images/IMG_3560.JPG.webp",
  },
  {
    id: "exp-3",
    title: "MindLyft AI Reception",
    image: "/images/IMG_3594.JPG.webp",
  },
  {
    id: "exp-4",
    title: "MindLyft AI Campus",
    image: "/images/IMG_3541.JPG.jpeg",
  },
];

export const MENTORS: MentorItem[] = [
  {
    id: "dipak-ghule",
    name: "Dipak Ghule",
    role: "Data Analytics & BI Mentor",
    experience: "8+ Year Experience",
    guided: "350+ Students",
    image: "/images/Dipak Ghule.jpeg",
  },
  {
    id: "mahesh-panhale",
    name: "Mahesh Panhale",
    role: "AI Systems & Engineering Mentor",
    experience: "10+ Year Experience",
    guided: "450+ Students",
    image: "/images/Mahesh Panhale.jpeg",
  },
  {
    id: "pallavi-bangare",
    name: "Dr. Pallavi Bangare",
    role: "PhD · AI, ML & Security Lead",
    experience: "19+ Year Experience",
    guided: "1,000+ Students",
    image: "/images/Pallavi Bangare.jpeg",
  },
  {
    id: "vishal-dahibhate",
    name: "Vishal Dahibhate",
    role: "Applied AI & Automation Mentor",
    experience: "7+ Year Experience",
    guided: "300+ Students",
    image: "/images/Vishal Dahibhate.jpeg",
  },
];
