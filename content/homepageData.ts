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
  href?: string;
}

export interface CourseItem {
  step: string;
  title: string;
  description: string;
  date: string;
  time: string;
  instructor: string;
  price?: string;
  offerBadge?: string;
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
  role?: string;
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
    id: "cdac-programs",
    title: "C\u2011DAC ACTS Programmes",
    subtitle: "Advanced Certification in Data, Cloud, Agentic AI & Deep Learning",
    href: "/c-dac-acts-programs",
    tag: "C\u2011DAC ACTS",
  },
  {
    id: "iit-programs",
    title: "IIT Programmes",
    subtitle: "C3iHub, IIT Kanpur Joint Cyber Security Certification",
    href: "/iit-kanpur-cyber-security-course",
    tag: "IIT Kanpur",
  },
  {
    id: "india-russia-internship",
    title: "International Internship",
    subtitle: "India × Russia programme with Russian industry partners",
    href: "/india-russia-internship",
    tag: "Russia",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "ai-builders-lab",
    headlineTop: "Learn AI by building it.",
    headlineBottom: "Launch a career that lasts.",
    description:
      "Master Data Analytics, Generative AI, Agentic AI & Cybersecurity through hands-on projects, expert mentorship, and IIT Kanpur's C3iHub joint certification.",
    image: "/images/lab-1.webp",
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
    id: "india-russia-internship",
    headlineTop: "Bridging Borders.",
    headlineBottom: "Building Global Careers.",
    description:
      "A 2-month, 60-hour live online India × Russia International Internship with Russian industry partners, in collaboration with Kalam Centre.",
    image: "/images/lab-1.webp",
    imageAlt: "2-month India × Russia internship with Russian industry partners",
    href: "/india-russia-internship",
  },
];

export const COURSES: CourseItem[] = [
  {
    step: "01",
    title: "Agentic AI, LLMs and Generative AI Systems Program",
    description:
      "Master Python, Machine Learning, Deep Learning, NLP, Generative AI, LLMs, RAG, and Agentic AI across 120 teaching hours over 5 months.",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare",
    price: "₹90,000 + GST",
    offerBadge: "Limited Offer",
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
    price: "₹80,000 + GST",
    offerBadge: "Limited Offer",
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
    price: "₹90,000 + GST",
    offerBadge: "Limited Offer",
    image: "/images/course-portfolio-1.webp",
    imageAlt: "Data science neural architecture visualization",
  },
  {
    step: "04",
    title: "Cloud Computing with AI",
    description:
      "150-hour Cloud & DevOps programme with AWS Core modules covering AWS, Azure, GCP, Docker, Kubernetes, Terraform, CI/CD, and GenAI on cloud.",
    date: "Dates to Be Announced",
    time: "Hybrid",
    instructor: "",
    price: "₹80,000 + GST",
    offerBadge: "Limited Offer",
    image: "/images/course-2.jpg",
    imageAlt: "Cloud computing and DevOps server infrastructure",
  },
];

export const COMPANY_LOGOS: CompanyLogo[] = [
  { name: "Motilal Oswal", image: "/images/company-motilal.webp", row: 1 },
  { name: "Citibank", image: "/images/company-citibank.png", row: 1 },
  { name: "KPMG", image: "/images/company-kpmg.webp", row: 1 },
  { name: "eClerx", image: "/images/company-eclerx.jpg", row: 1 },
  { name: "TCS", image: "/images/Tata_Consultancy_Services_old_logo.svg.webp", row: 1 },
  { name: "Acuity Knowledge Partners", image: "/images/company-acuity.webp", row: 1 },
  { name: "Clearwater Analytics", image: "/images/company-clearwater.png", row: 2 },
  { name: "Capita", image: "/images/company-capita.webp", row: 2 },
  { name: "HSBC", image: "/images/company-hsbc.png", row: 2 },
  { name: "Infosys", image: "/images/company-infosys.webp", row: 2 },
  { name: "PwC", image: "/images/company-pwc.webp", row: 2 },
  { name: "SS&C", image: "/images/company-ssc.jpg", row: 2 },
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
    image: "/images/01_Atharva Thakare_5_LPA.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 2,
    name: "Dhananjay Solanke",
    quote:
      "The live project mentorship and practical labs at MindLyft AI bridged the gap between classroom concepts and production engineering. Every module was focused on real-world problem solving.",
    rating: "4.9/5",
    image: "/images/02_Dhananjay Solanke_11_LPA.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 3,
    name: "Mrunmayee Pusadkar",
    quote:
      "From data analytics to AI workflows, the trainers explain every concept clearly and support you through every assignment. The portfolio projects and mock interviews made a huge difference.",
    rating: "4.8/5",
    image: "/images/03_Mrunmayee Pusadkar_5_LPA.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F3ECE2 100%)",
  },
  {
    id: 4,
    name: "Vaishnavi Ingale",
    quote:
      "Working inside the MindLyft AI lab alongside experienced mentors gave me complete clarity on modern AI tools and deployment. The curriculum directly matches what tech teams hire for.",
    rating: "4.9/5",
    image: "/images/04_Vaishnavi Ingale_7_LPA.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 5,
    name: "Vallabh Padhye",
    quote:
      "From Python foundations to building end-to-end LLM and RAG applications, the mentors guided every step personally. Their code reviews and career support were invaluable.",
    rating: "4.9/5",
    image: "/images/05_Vallabh Padhye_10_LPA.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 6,
    name: "Surita Sahu",
    quote:
      "Hands-on workshops, structured doubt-solving, and supportive faculty created the best learning environment. I gained practical skills I could immediately demonstrate in interviews.",
    rating: "4.8/5",
    image: "/images/06_Surita Sahu_4_LPA.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 7,
    name: "Aniket Wankhade",
    role: "Student",
    quote:
      "Honestly, before this I had only used ChatGPT. At MindLyft AI I actually built my own AI agents. The mentors at the Akurdi campus explained everything patiently, and now I understand how LLM apps really work.",
    rating: "4.6/5",
    image: "/images/Aniket Wankhade.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 8,
    name: "Ankita Kamble",
    role: "Working Professional",
    quote:
      "I joined to upskill alongside my job, and it was totally worth it. With every module we moved to something bigger, from prompt engineering to LLMs to building full agent workflows. The mentors always connected topics to real business use cases, so I could apply things at work while still in the course.",
    rating: "4.8/5",
    image: "/images/Ankita Kamble.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 9,
    name: "Anushka Dahibhate",
    role: "Student",
    quote:
      "I was scared at first because my Python was very basic. But the labs were step by step, and by the end I had my own AI agent project to show in interviews. Thank you, MindLyft AI team!",
    rating: "4.7/5",
    image: "/images/Anushka Dahibhate.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F3ECE2 100%)",
  },
  {
    id: 10,
    name: "Atul Pimpalkar",
    role: "Working Professional",
    quote:
      "I always wondered what actually happens behind tools like ChatGPT. This program cleared it up for me: LLMs, RAG, agents, everything. The live sessions were really helpful.",
    rating: "4.7/5",
    image: "/images/Atul Pimpalkar.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 11,
    name: "Krishna Ghorpade",
    role: "Student",
    quote:
      "Best part was the mentorship. No doubt was too small to ask, even towards the end of the program. Every module we built something on our own, so the concepts actually stayed in my head. The capstone project was tough but it brought everything together.",
    rating: "4.5/5",
    image: "/images/Krishna Ghorpade.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 12,
    name: "Nirav Gandhi",
    role: "Student",
    quote:
      "In college we only studied theory, but here we actually built things. Throughout the program I worked on real projects with LLMs, vector databases and AI agents. By the final project I could design a GenAI application on my own, which I never thought I would be able to do.",
    rating: "4.4/5",
    image: "/images/Nirav Gandhi.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 13,
    name: "Nitin Waykole",
    role: "Working Professional",
    quote:
      "As a working professional I had limited time, but the sessions were well planned. Topics like fine-tuning and multi-agent systems sounded complicated, but the trainers made them simple. I've already started using some of these ideas to automate small tasks at my office.",
    rating: "4.9/5",
    image: "/images/Nitin Waykole.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 14,
    name: "Prathmesh Bharamkar",
    role: "Student",
    quote:
      "The curriculum is very up to date, and the trainers kept adding new tools as they came out. We started with prompt engineering and ended with complete agentic systems. By the end I had a proper portfolio of GenAI projects to show, not just a certificate.",
    rating: "4.7/5",
    image: "/images/Prathmesh Bharamkar.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
  {
    id: 15,
    name: "Tejas Malode",
    role: "Student",
    quote:
      "Loved the hands-on labs! Every week there was something new to build: chatbots, RAG pipelines, and later multi-agent projects. It was a long program, but it never felt boring. The mentors pushed us to finish each project properly, and that discipline helped me a lot.",
    rating: "4.8/5",
    image: "/images/Tejas Malode.webp",
    backdrop: "linear-gradient(180deg, #FFFBF6 0%, #F7EFE5 100%)",
  },
  {
    id: 16,
    name: "Yashwant Khallarkar",
    role: "Student",
    quote:
      "One of the best decisions I made for my career. The learning path is structured, the projects are real, and the mentors are always ready to help. I finally understand how modern AI systems are built end to end.",
    rating: "4.8/5",
    image: "/images/Yashwant Khallarkar.webp",
    backdrop: "linear-gradient(180deg, #F1F2F4 0%, #D9DCE1 100%)",
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: "agentic-ai-llms-and-generative-ai-systems-program",
    title: "Agentic AI, LLMs and Generative AI Systems Program",
    description:
      "An introduction to Generative AI, LLMs, RAG, and Agentic AI systems for practical workplace and engineering applications.",
    dateTime: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare · AI, ML & Security",
    image: "/images/workshop-1.jpg",
  },
  {
    id: "data-analytics-with-ai",
    title: "Data Analytics with AI",
    description:
      "Discover how AI-assisted SQL, automated dashboards, and predictive storytelling turn complex business datasets into clear executive decisions.",
    dateTime: "Dates to Be Announced",
    instructor: "Mr. Dipak Ghule · Data Analytics & BI",
    image: "/images/workshop-2.jpg",
  },
  {
    id: "data-science-with-ai",
    title: "Data Science with AI",
    description:
      "Build, train, and evaluate end-to-end supervised and unsupervised machine learning models and deploy AI-powered solutions.",
    dateTime: "Dates to Be Announced",
    instructor: "Dr. Pallavi Bangare · AI & Machine Learning",
    image: "/images/workshop-4.jpg",
  },
  {
    id: "cloud-computing-with-ai",
    title: "Cloud Computing with AI",
    description:
      "Hands-on introduction to AWS cloud architecture, containers, Kubernetes, CI/CD, and GenAI workflows on cloud.",
    dateTime: "Dates to Be Announced",
    instructor: "Mahesh Panhale · Cloud & DevOps",
    image: "/images/workshop-3.jpg",
  },
];

export const LAB_SLIDES: LabSlide[] = [
  {
    id: "exp-1",
    title: "MindLyft AI Classroom",
    image: "/images/classroom.webp",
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
    image: "/images/IMG_3541.JPG.webp",
  },
];

export const MENTORS: MentorItem[] = [
  {
    id: "dipak-ghule",
    name: "Dipak Ghule",
    role: "Data Analytics & BI Mentor",
    experience: "8+ Year Experience",
    guided: "350+ Students",
    image: "/images/Dipak Ghule.webp",
  },
  {
    id: "mahesh-panhale",
    name: "Mahesh Panhale",
    role: "AI Systems & Engineering Mentor",
    experience: "10+ Year Experience",
    guided: "450+ Students",
    image: "/images/Mahesh Panhale.webp",
  },
  {
    id: "pallavi-bangare",
    name: "Dr. Pallavi Bangare",
    role: "PhD · AI, ML & Security Lead",
    experience: "19+ Year Experience",
    guided: "1,000+ Students",
    image: "/images/Pallavi Bangare.webp",
  },
  {
    id: "vishal-dahibhate",
    name: "Vishal Dahibhate",
    role: "Applied AI & Automation Mentor",
    experience: "7+ Year Experience",
    guided: "300+ Students",
    image: "/images/Vishal Dahibhate.webp",
  },
];
