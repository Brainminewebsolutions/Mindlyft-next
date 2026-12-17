export interface JourneyStat {
  value: string;
  label: string;
  detail: string;
}

export interface StoryChapter {
  step: string;
  badge: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface JourneySpotlight {
  id: "events" | "impact";
  eyebrow: string;
  title: string;
  description: string;
  subQuote?: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  metrics: { value: string; label: string }[];
}

export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export interface WhatWeDoTrack {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface PartnerCard {
  name: string;
  subtitle: string;
  image: string;
}

export interface CollaborationLogo {
  name: string;
  image: string;
  width: number;
  height: number;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  image: string;
  badge?: string;
  category?: string;
}

export type TeamCategoryKey =
  | "All"
  | "Founder & Co-Founder"
  | "Advisors"
  | "Board of Directors"
  | "Experts"
  | "Upskill Faculty";

export const ABOUT_HERO = {
  eyebrow: "About MindLyft AI · Our Journey",
  headlineTop: "About MindLyft AI.",
  headlineGradient: "Built with purpose. Driven by impact.",
  subtitle:
    "From a small idea in Pune to a growing national platform — here's the story of how MindLyft AI came to be and where it's headed.",
  paragraphs: [
    "MindLyft AI is an AI education and solutions company based in Pune. We teach people to build with artificial intelligence, and we help organisations put it to work.",
    "Most of what we do happens in a classroom at our Akurdi campus: hands-on programmes in generative AI, machine learning, data analytics and cybersecurity, taught in person by people who work in these fields. Alongside that, our solutions team builds AI systems for businesses — automation, analytics and custom software.",
    "The two sides inform each other. What we learn delivering real projects goes straight back into what we teach.",
  ],
  heroImage: "/images/about/hero.jpeg",
  heroImageAlt: "Learners working together at MindLyft AI",
  metrics: [
    {
      value: "500+",
      label: "Students Enrolled",
      detail: "Hands-on classroom & hybrid learners",
    },
    {
      value: "10+",
      label: "Courses Delivered",
      detail: "Foundations to IIT Kanpur tracks",
    },
    {
      value: "5+",
      label: "Cities Reached",
      detail: "Pune campus & national workshops",
    },
    {
      value: "95%",
      label: "Learner Satisfaction",
      detail: "Practical project-driven cohorts",
    },
    {
      value: "85%",
      label: "Placement Rate",
      detail: "Join 25,000+ learners in AI",
    },
    {
      value: "100+",
      label: "Industries Served",
      detail: "50+ AI Solutions · 80+ Global Clients",
    },
  ] as JourneyStat[],
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    step: "01",
    badge: "Our Story · Why We Started",
    title: "AI is a force that raises what people are capable of — if they can use it.",
    summary:
      "Our founder's starting point was simple: AI is not just a technology, it is a force that can raise what people are capable of — but only if they can actually use it.",
    highlight: "Practical capability over passive theory",
  },
  {
    step: "02",
    badge: "The Gap We Closed",
    title: "Too much AI education stops at vocabulary.",
    summary:
      "People finish courses able to describe a large language model and unable to build anything with one. MindLyft AI was set up to close that gap.",
    highlight: "Moving from knowing terms to building systems",
  },
  {
    step: "03",
    badge: "The Akurdi Campus",
    title: "Project-built teaching & mentors who practise what they teach.",
    summary:
      "With teaching built around projects, instructors who practise what they teach, and a campus where you can ask a question the moment you are stuck.",
    highlight: "In-person mentorship at Akurdi, Pune",
  },
  {
    step: "04",
    badge: "Our Journey · National Scale",
    title: "From a small idea in Pune to a growing national platform.",
    summary:
      "From a small idea in Pune to a growing national platform — here's the story of how MindLyft AI came to be and where it's headed.",
    highlight: "500+ students · 85% placement · 25,000+ learner community",
  },
];

export const JOURNEY_SPOTLIGHTS: JourneySpotlight[] = [
  {
    id: "events",
    eyebrow: "Explore · Two Ways to Follow Our Story",
    title: "Our Events",
    description:
      "Every event we've hosted has been a milestone — bringing learners, experts, and innovators together.",
    subQuote:
      "Workshops, seminars, and hands-on campus sessions built for builders.",
    image: "/images/about/journey-events.jpg",
    imageAlt: "MindlyftAI Events",
    ctaLabel: "View All Events & Workshops",
    ctaHref: "/#workshops",
    metrics: [
      { value: "50+", label: "Events Hosted" },
      { value: "10K+", label: "Attendees" },
      { value: "30+", label: "Cities Covered" },
      { value: "200+", label: "Expert Speakers" },
    ],
  },
  {
    id: "impact",
    eyebrow: "Explore · Real Numbers, Real Stories",
    title: "Our Impact",
    description:
      "Real numbers, real stories — see how MindLyft AI has transformed careers and communities across India.",
    subQuote:
      "Every number represents a life changed, a career launched, and a future built with AI. Join 25,000+ learners transforming their careers with AI.",
    image: "/images/about/journey-impact.jpg",
    imageAlt: "Our Impact",
    ctaLabel: "Explore Courses",
    ctaHref: "/courses",
    metrics: [
      { value: "85%", label: "Placement Rate" },
      { value: "10+", label: "Industry Awards" },
      { value: "25,000+", label: "Learners Community" },
      { value: "95%", label: "Learner Satisfaction" },
    ],
  },
];

export const VISION_MISSION = {
  eyebrow: "Our Purpose",
  heading: "Vision & Mission",
  subheading:
    "Making artificial intelligence practical, accessible, and genuinely useful for learners and organisations.",
  vision: {
    title: "Vision",
    description:
      "To make artificial intelligence practical, accessible and genuinely useful — for the people learning it and the organisations adopting it.",
  },
  mission: {
    title: "Mission",
    points: [
      "Teach AI through building, not memorising",
      "Keep curriculum aligned with what the industry actually hires for",
      "Build secure, scalable AI solutions that deliver measurable results",
      "Make quality AI education available outside the usual metro and elite-institution routes",
    ],
  },
  enterpriseStats: [
    { value: "100+", label: "Industries Served" },
    { value: "50+", label: "AI Solutions Delivered" },
    { value: "80+", label: "Global Clients" },
  ],
};

export const OUR_VALUES: ValueItem[] = [
  {
    number: "01",
    title: "Practical over theoretical",
    description:
      "If it can't be built, deployed or demonstrated, it isn't finished.",
  },
  {
    number: "02",
    title: "Integrity",
    description:
      "We say what our programmes include and what they don't. No inflated promises about jobs or outcomes.",
  },
  {
    number: "03",
    title: "People first",
    description:
      "Technology should serve the people using it, not the other way round.",
  },
  {
    number: "04",
    title: "Outcomes that can be measured",
    description:
      "For learners, that means a portfolio. For clients, it means a result they can point to.",
  },
];

export const WHAT_WE_DO = {
  eyebrow: "What we do",
  heading: "What We Do Across Education & Enterprise AI",
  image: "/images/about/whoweare.png",
  imageAlt: "MindLyft AI education and AI solutions",
  tracks: [
    {
      number: "01",
      title: "AI education and training",
      subtitle: "Classroom & Hybrid Programmes",
      description:
        "Classroom programmes in agentic AI and LLMs, machine learning, data analytics and applied AI tools, from beginner level to advanced. Every programme is built around real projects, so learners leave with a portfolio rather than only a certificate.",
      badge: "Portfolio-Driven",
    },
    {
      number: "02",
      title: "IIT Kanpur programmes, with C3iHub",
      subtitle: "Cybersecurity & Digital Forensics Track",
      description:
        "A dedicated track delivered in collaboration with C3iHub at IIT Kanpur, running from beginner through advanced levels, with instructors drawn from C3iHub's own team. The cybersecurity programmes cover ethical hacking, threat intelligence, digital forensics and incident response. Programmes on this track carry a joint MindLyft AI and C3iHub IIT Kanpur certification.",
      badge: "Joint Certification",
    },
    {
      number: "03",
      title: "AI solutions for business",
      subtitle: "Enterprise Automation & Custom Software",
      description:
        "For organisations, we build machine learning models, intelligent automation, data analytics systems and custom software — designed around a measurable business outcome rather than technology for its own sake.",
      badge: "80+ Global Clients",
    },
  ] as WhatWeDoTrack[],
};

export const PARTNERS_DATA = {
  eyebrow: "Our Partners",
  heading: "With Acknowledgement & Support From",
  partners: [
    {
      name: "HOMI Lab",
      subtitle: "Science, AI & Future Skills Innovation",
      image: "/images/about/partner-homi.png",
    },
    {
      name: "Kalam Centre",
      subtitle: "Dr. A.P.J. Abdul Kalam Centre",
      image: "/images/about/partner-kalam.png",
    },
  ] as PartnerCard[],
  collaborationsEyebrow: "Our Members Work With",
  collaborationsHeading: "Strategic Collaborations Driving AI Innovation",
  collaborationsStrip: "/images/about/members-work-with.png",
  collaborationsAlt: "Members Work With",
  collaborationsRow1: [
    {
      name: "NASA",
      image: "/images/about/collabs/nasa.png",
      width: 157,
      height: 126,
    },
    {
      name: "ISRO",
      image: "/images/about/collabs/isro.png",
      width: 158,
      height: 144,
    },
    {
      name: "U.S. Space & Rocket Center",
      image: "/images/about/collabs/us-space-rocket-center.png",
      width: 261,
      height: 151,
    },
    {
      name: "Office of the Principal Scientific Adviser, Govt. of India",
      image: "/images/about/collabs/principal-scientific-adviser.png",
      width: 441,
      height: 92,
    },
    {
      name: "Ministry of Culture, Government of India",
      image: "/images/about/collabs/ministry-of-culture.png",
      width: 262,
      height: 72,
    },
    {
      name: "Digital India",
      image: "/images/about/collabs/digital-india.png",
      width: 231,
      height: 126,
    },
    {
      name: "C-DAC",
      image: "/images/about/collabs/cdac.png",
      width: 169,
      height: 157,
    },
    {
      name: "Smart Cities Mission",
      image: "/images/about/collabs/smart-city.png",
      width: 161,
      height: 160,
    },
    {
      name: "Government of Haryana",
      image: "/images/about/collabs/govt-of-haryana.png",
      width: 147,
      height: 140,
    },
    {
      name: "Advantage India Mission",
      image: "/images/about/collabs/advantage-india-mission.png",
      width: 218,
      height: 109,
    },
    {
      name: "Pan-STARRS",
      image: "/images/about/collabs/pan-starrs.png",
      width: 182,
      height: 119,
    },
    {
      name: "IASC",
      image: "/images/about/collabs/iasc.png",
      width: 112,
      height: 138,
    },
    {
      name: "Galaxy Cruise",
      image: "/images/about/collabs/galaxy-cruise.png",
      width: 258,
      height: 116,
    },
  ] as CollaborationLogo[],
  collaborationsRow2: [
    {
      name: "Harvard University",
      image: "/images/about/collabs/harvard-university.png",
      width: 112,
      height: 132,
    },
    {
      name: "IIT Bombay",
      image: "/images/about/collabs/iit-bombay.png",
      width: 155,
      height: 146,
    },
    {
      name: "IIM Ahmedabad",
      image: "/images/about/collabs/iim-ahmedabad.png",
      width: 139,
      height: 143,
    },
    {
      name: "IISER Mohali",
      image: "/images/about/collabs/iiser-mohali.png",
      width: 121,
      height: 126,
    },
    {
      name: "Sally Ride Science",
      image: "/images/about/collabs/sally-ride-science.png",
      width: 191,
      height: 84,
    },
    {
      name: "National Geographic",
      image: "/images/about/collabs/national-geographic.png",
      width: 297,
      height: 94,
    },
    {
      name: "The Hindu",
      image: "/images/about/collabs/the-hindu.png",
      width: 206,
      height: 97,
    },
    {
      name: "The Times of India",
      image: "/images/about/collabs/times-of-india.png",
      width: 239,
      height: 65,
    },
    {
      name: "The Indian Express",
      image: "/images/about/collabs/indian-express.png",
      width: 296,
      height: 39,
    },
    {
      name: "NDTV",
      image: "/images/about/collabs/ndtv.png",
      width: 220,
      height: 50,
    },
    {
      name: "India Today",
      image: "/images/about/collabs/india-today.png",
      width: 248,
      height: 116,
    },
    {
      name: "ThePrint",
      image: "/images/about/collabs/the-print.png",
      width: 120,
      height: 114,
    },
    {
      name: "Penguin",
      image: "/images/about/collabs/penguin.png",
      width: 112,
      height: 145,
    },
  ] as CollaborationLogo[],
  institutions: [
    "Ministry of Culture, Government of India",
    "ISRO",
    "Advantage India Mission",
    "Government of Haryana",
    "U.S. Space & Rocket Center",
    "CDAC",
  ],
};

export const LEADERSHIP_SPOTLIGHT = {
  chairman: {
    eyebrow: "Leadership",
    heading: "Meet our Honorary Chairman",
    name: "Mr. Srijan Pal Singh",
    role: "Honorary Chairman",
    bio: "Srijan Pal Singh is a scientist, author, public speaker, and education innovator, and a Gold Medalist from IIM Ahmedabad. Former Advisor to President Dr. A.P.J. Abdul Kalam, he is Founder & CEO of the Dr. A.P.J. Abdul Kalam Centre and co-author of bestselling books with Dr. Kalam, contributing to innovation, education, and national development initiatives.",
    image: "/images/about/srijan-pal-singh.jpg",
  },
  founderMessage: {
    eyebrow: "Message from our Founder & MD",
    name: "Ms. Pooja Ahire",
    role: "Founder & MD",
    image: "/images/about/pooja-ahire-message.jpg",
    paragraphs: [
      "In an era where intelligence defines innovation, we envisioned a platform that empowers every individual and organisation to embrace the future with confidence.",
      "Our journey began with a simple belief — AI is not just a technology; it is a transformative force that can elevate human potential.",
      "As the founder, my vision is to make AI accessible, understandable, and impactful for everyone. We are not just building technology — we are building a future where intelligence meets innovation. Together, let's create, learn, and lead in this exciting era of AI.",
    ],
  },
  introVideo: {
    title: "Watch a Short Introduction Video About Our Company.",
    description:
      "Discover who we are, what we do, and how we create value for our customers.",
    src: "/videos/introvideo.mp4",
  },
};

export const TEAM_INTRO = {
  eyebrow: "Our Team",
  heading: "Our faculty",
  description:
    "Our instructors teach what they practise. The AI and data faculty combine doctoral research with industry and corporate training experience. The cybersecurity faculty include instructors, forensic analysts and programme managers from C3iHub, IIT Kanpur, who have trained professionals across government, defence and public sector organisations.",
};

export const TEAM_CATEGORIES: TeamCategoryKey[] = [
  "All",
  "Founder & Co-Founder",
  "Advisors",
  "Board of Directors",
  "Experts",
  "Upskill Faculty",
];

const CORE_TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ms. Pooja Ahire",
    role: "Founder & MD | Vice President at Kalam Center",
    image: "/images/about/founder-pooja.jpg",
    bio: "Pooja Ahire is the Founder and Managing Director of Mindlyft AI, focused on making Artificial Intelligence accessible to all through practical, student-centered education. With a Political Science background, she promotes curiosity-driven learning. She also serves as Vice President at Kalam Centre, youth empowerment and innovation initiatives.",
    badge: "Founder & Co-Founder",
    category: "Founder & Co-Founder",
  },
  {
    name: "Mr. Mahesh Shinde",
    role: "Co-Founder & Director | Director at Dnyandeep Academy",
    image: "/images/about/founder-mahesh.jpg",
    bio: "Adv. Mahesh R. Shinde is an educator, author, and mentor with academic qualifications in Agriculture, Economics, and Law from SPPU, Pune. He has authored 12+ widely referenced books for UPSC and MPSC aspirants and actively guides students preparing for Civil Services examinations. As Founder & Director of Dnyandeep Academy, Pune, he has built a strong presence in the education sector.",
    badge: "Founder & Co-Founder",
    category: "Founder & Co-Founder",
  },
  {
    name: "Mrs. Aanchal Agawane",
    role: "Director",
    image: "/images/about/founder-aanchal.jpg",
    bio: "CA Aanchal Agawane is a Director and AI strategist who turns tech innovation into measurable business growth. With a foundation as a Chartered Accountant, she brings a disciplined, ROI-focused lens to AI adoption for global enterprises. Over the last decade, Aanchal has trained 10,000+ professionals across 12 countries including teams at Fortune 100 companies to help them move forward with AI.",
    badge: "Founder & Co-Founder",
    category: "Founder & Co-Founder",
  },
  {
    name: "Dr. Tushar Kute",
    role: "Senior Data Scientist | AI & Data",
    image: "/images/about/advisor-tushar.png",
    bio: "Dr. Tushar B. Kute is a Senior Data Scientist and AI Trainer with 20+ years of experience in AI, Data Science, Machine Learning, and IoT, known for leading impactful industry projects, research, and large-scale professional training initiatives.",
    badge: "Advisors",
    category: "Advisors",
  },
  {
    name: "Dr. Lucian Ngeze",
    role: "PHD Educational Technology IIT Bombay | Lecturer",
    image: "/images/about/advisor-lucian.jpg",
    bio: "Dr. Lucian Ngeze is a lecturer and researcher at the University of Dodoma (Tanzania) with a Ph.D. in Educational Technology from IIT Bombay. His work focuses on technology integration in education, teacher professional development, online learning design, and open distance education.",
    badge: "Advisors",
    category: "Advisors",
  },
  {
    name: "Ashish Pandey",
    role: "Advisor",
    image: "/images/about/advisor-ashish.jpg",
    bio: "Dr. Ashish Pandey is the Professor with Shailesh J. Mehta School of Management, Indian Institute of Technology Bombay in Mumbai and visiting Professor at IIM Ahmedabad where he teaches courses related to Organization Development, Human Resource Management, Self-Management and Leadership. Prof Ashish has designed and conducted more than hundred consulting and long-term training projects for the organization and leadership development across industries and for institutions in last 18 years. He has published more than fifty research articles in the field of organization climate, leadership, mindfulness, Yoga and positive psychology in globally reputed journals like Journal of Management, Journal of Business Ethics, Acta Psychologica, Personnel Review, Journal of Human Values and other.",
    badge: "Advisors",
    category: "Advisors",
  },
  {
    name: "Mr. Shubham Jadhav",
    role: "Software Engineer | SGI",
    image: "/images/about/board-shubham.jpg",
    bio: "Shubham Jadhav is a software Engineer with 5 years of experience in AI, Advanced Software Systems and Intelligent System Designs. He has successfully led and contributed to multiple high-impact projects focused on automation and machine learning projects, developing scalable and enable intelligent digital transformation.",
    badge: "Board of Directors",
    category: "Board of Directors",
  },
  {
    name: "Ms. Rutuja Botre",
    role: "MS Petroleum Engineering | Texas A & M | USA",
    image: "/images/about/board-rutuja.jpg",
    bio: "Rutuja Botre is a Petroleum Engineer with an M.S. in Petroleum Engineering from Texas A&M University,USA. She has two years of experience as a Production Engineer in the oil industry, specializing in reservoir engineering, production optimization, and data-driven analysis. Her work includes applying neural networks to oil production forecasting.",
    badge: "Board of Directors",
    category: "Board of Directors",
  },
  {
    name: "Ms. Ashwini Andhale",
    role: "Instrumental Engineer COEP | XLRI, Management",
    image: "/images/about/board-ashwini.jpg",
    badge: "Board of Directors",
    category: "Board of Directors",
  },
  {
    name: "Mrs. Ishika",
    role: "AI & Education Researcher | IIT Bombay",
    image: "/images/about/expert-ishika.jpg",
    bio: "Mrs. Ishika is a researcher and teacher educator specializing in AI and educational technology, currently a Prime Minister Research Fellow at the Centre for Educational Technology, IIT Bombay. A gold medalist in M.Ed. with an M.Phil. in Education, she has received the PMRF, JRF, and the IEEE TCLT Student Award (2024).",
    badge: "Experts",
    category: "Experts",
  },
  {
    name: "Dr. Sagar Kalane",
    role: "Mathematical Modeller | Geometric Analyst | PhD IISER Mohali",
    image: "/images/about/expert-sagar.jpg",
    bio: "Dr. Sagar B. Kalane is a Postdoctoral Fellow at The Institute of Mathematical Sciences (IMSc), Chennai, with a Ph.D. in Mathematics from IISER Mohali and an M.Sc. from IIT Madras. An NBHM Postdoctoral Fellow and Visiting Researcher at Institute Henri Poincaré, Paris.",
    badge: "Experts",
    category: "Experts",
  },
  {
    name: "Dr. Pallavi Shinde",
    role: "BioMEMS Innovator | Research Engineer | PhD IIT Madras",
    image: "/images/about/expert-pallavi-shinde.jpg",
    bio: "Dr. Pallavi Shinde is a Research Engineer (III) at Saint-Gobain Research India, specializing in BioMEMS design, biosensing systems, and micro/nano-scale fabrication. A Ph.D. graduate from IIT Madras, she translates advanced micro-engineered technologies into clinically and commercially relevant solutions.",
    badge: "Experts",
    category: "Experts",
  },
  {
    name: "Dr. Vandana K.",
    role: "Education & Policy Studies | IIT Delhi",
    image: "/images/about/expert-vandana.jpg",
    bio: "Dr. Vandana K. is a Research Scholar at IIT Delhi with a background in Sociology from Delhi School of Economics and Delhi University. Her work focuses on education, social inequality, and policy studies, with expertise in qualitative research and institutional analysis.",
    badge: "Experts",
    category: "Experts",
  },
  {
    name: "Dr. Pallavi Bangare",
    role: "Academician & AI Consultant · PhD (Pune University)",
    image: "/images/about/faculty-pallavi-bangare.png",
    bio: "Dr. Pallavi Bangare, a highly experienced academician and AI Consultant. She has completed PhD from Pune University specially in Machine learning and security. Dr. Pallavi brings over 19 years of teaching/Corporate Training experience. In addition to her academic career, she has 3 years of hands-on experience.",
    badge: "Upskill Faculty",
    category: "Upskill Faculty",
  },
  {
    name: "Mr. Dipak Ghule",
    role: "Meet Our Trainer – Dipak Ghule · Industry & Training Experience",
    image: "/images/about/faculty-dipak-ghule.jpg",
    bio: "With 8+ years of experience across the IT industry, data analytics, and professional training, Dipak brings a combination of industry experience and practical teaching expertise into the classroom. He has worked with organizations including Cybage Software and West Pharma.",
    badge: "Upskill Faculty",
    category: "Upskill Faculty",
  },
];

export const TEAM_BY_CATEGORY: Record<TeamCategoryKey, TeamMember[]> = {
  All: CORE_TEAM_MEMBERS,
  "Founder & Co-Founder": CORE_TEAM_MEMBERS.filter(
    (m) => m.category === "Founder & Co-Founder"
  ),
  Advisors: CORE_TEAM_MEMBERS.filter((m) => m.category === "Advisors"),
  "Board of Directors": CORE_TEAM_MEMBERS.filter(
    (m) => m.category === "Board of Directors"
  ),
  Experts: CORE_TEAM_MEMBERS.filter((m) => m.category === "Experts"),
  "Upskill Faculty": CORE_TEAM_MEMBERS.filter(
    (m) => m.category === "Upskill Faculty"
  ),
};

export const UPSKILL_TEAM = {
  eyebrow: "Meet Our Expert Upskill Team",
  heading: "Meet Our Expert Upskill Team",
  subheading:
    "Learn from experienced mentors who turn potential into performance and ambition into achievement.",
  members: [
    {
      name: "Ajinkya Panday",
      role: "Artificial Intelligence & Machine Learning · 10+ Years",
      image: "/images/about/upskill-ajinkya.jpeg",
      bio: "Expert in Artificial Intelligence and Machine Learning with 10+ years of experience.",
      badge: "AI & ML",
    },
    {
      name: "Aman Raj",
      role: "Cyber Security Instructor & Cloud Security Specialist",
      image: "/images/about/upskill-aman.jpeg",
      bio: "Aman Raj is a Cyber Security Instructor and Cloud Security Specialist with expertise in cybersecurity training, cloud technologies, and security operations. He has trained professionals from the Indian Army, CID, Cyber Police, NIC, NHAI, the Ministry of Power, Bhilai Steel Plant (SAIL), and other government organizations and public sector enterprises under national-level cybersecurity initiatives. He has worked with C3iHub, IIT Kanpur, on projects supported by the Ministry of Home Affairs (MHA), where he has delivered hands-on training in ethical hacking, cyber threat intelligence (CTI), OSINT, cloud security, Linux hardening, and cybercrime investigation. His work focuses on strengthening cyber resilience by equipping professionals with the practical skills needed to identify, investigate, and respond to evolving cyber threats.",
      badge: "C3iHub · IIT Kanpur",
    },
    {
      name: "Amrish Khari",
      role: "Cyber Security Instructor | C3iHub, IIT Kanpur",
      image: "/images/about/upskill-amrish.jpeg",
      bio: "Cyber Security Instructor | C3iHub, IIT Kanpur- Amrish Khari is a Cyber Security Instructor at C3iHub, IIT Kanpur, with nearly 10 years of experience in Cybersecurity, Ethical Hacking, Vulnerability Assessment & Penetration Testing (VAPT), Network Security, and Incident Response. He specializes in delivering practical, hands-on cybersecurity training and is known for simplifying complex security concepts into engaging and accessible learning experiences. Areas of Expertise: VAPT, Ethical Hacking, Network Security, Web Application Security, Incident Response, Cybersecurity Awareness, CTF Development, and Hands-on Cybersecurity Training.",
      badge: "C3iHub · IIT Kanpur",
    },
    {
      name: "Deexitha Valurowtu",
      role: "Forensic Analyst | Digital Forensics & Cyber Security",
      image: "/images/about/upskill-deexitha.jpeg",
      bio: "Forensic Analyst | Digital Forensics & Cyber Security- Deexitha is a Forensic Analyst at C3iHub, IIT Kanpur, specializing in Digital Forensics, Incident Response, Log Analysis, and Cyber Security Investigations. She holds a Postgraduate degree in Forensic Science and a Postgraduate Certificate in Cyber Security and Cyber Law. She is also qualified in the Forensic Aptitude and Caliber Test (FACTS) conducted by the Ministry of Home Affairs (MHA), Government of India.",
      badge: "C3iHub · FACTS MHA",
    },
    {
      name: "Ganesh",
      role: "Cybersecurity Professional, Researcher & Trainer",
      image: "/images/about/upskill-ganesh.jpeg",
      bio: "Kuche Ganesh is a Cybersecurity Professional, Researcher, and Trainer from Anantapur, Andhra Pradesh. He holds a Master of Science (M.Sc) in Cybersecurity and is currently pursuing a Ph.D. in Cybersecurity, with a focus on advancing research in cyber defense and emerging security technologies. The Combined industry and training experience in cybersecurity and cloud security includes Cyber Defense, Vulnerability Assessment and Penetration Testing (VAPT), Ethical Hacking, Network Security, Cloud Security, Digital Forensics, and Security Operations — delivering hands-on cybersecurity training programs, workshops, and practical labs for students, professionals, and government personnel.",
      badge: "Cyber Defense & Cloud",
    },
    {
      name: "Ivan Das",
      role: "Cybersecurity Instructor | C3iHub, IIT Kanpur · CEI",
      image: "/images/about/upskill-ivan.jpeg",
      bio: "Ivan Das is a Cybersecurity Instructor at C3iHub, IIT Kanpur, from Guwahati, Assam, with over 10 years of experience in cybersecurity. He holds a BCA, an MBA in Information Technology, and is currently pursuing an MSc in Information Security. As a Certified EC-Council Instructor (CEI), he specializes in Ethical Hacking, Vulnerability Assessment and Penetration Testing (VAPT), Digital Forensics, Incident Response, and SOC Operations. Ivan has trained and mentored hundreds of students and professionals and has contributed to live VAPT projects for government and private organizations on behalf of CERT-In empaneled organizations, helping strengthen their security posture against evolving cyber threats. He is passionate about cybersecurity awareness, CTF development, gamified learning, and hands-on skill development. He also volunteers as a Cyber Crime Intervention Officer, assisting cybercrime victims and promoting cyber safety.",
      badge: "C3iHub · CEI",
    },
    {
      name: "Kuldeep Sonar",
      role: "Senior Program Manager · 15+ Years AI & Cyber Security",
      image: "/images/about/upskill-kuldeep.jpeg",
      bio: "Kuldeep is a Senior Program Manager with 15+ years of expertise in AI Security, Cyber Security, Application Security, and Supply Chain Security. He holds leading global certifications and has deep experience across ISMS, Dark Web Analysis, ZTNA, ITAM/ITSAM, ITSM, Cyber Threat Intelligence, IAM, IoT Security, DevSecOps. Delivering high‑impact training for global certification bodies and diverse sectors including Defence, IT, BFSI, Telecom, Government, Healthcare, and Manufacturing. His work includes designing tailored courseware, labs, and assessments that drive measurable skill development.",
      badge: "15+ Years Security",
    },
    {
      name: "Dr. Satya Prakash",
      role: "Senior Program Manager (Cyber Security) | C3iHub, IIT Kanpur",
      image: "/images/about/upskill-satya.jpg",
      bio: "Satya Prakash is currently working as Senior Program Manager (Cyber Security) at C3iHub, IIT Kanpur. Prior to this, he served as an Assistant Professor at National Law Institute University (NLIU), Bhopal, a Visiting Faculty at National Forensic Sciences University (NFSU), Bhopal, and a Guest Lecturer at ECC, Prayagraj. He has been actively involved in conducting cybersecurity training programs and in designing academic and professional course curricula.",
      badge: "C3iHub · IIT Kanpur",
    },
    {
      name: "Shweta Verma",
      role: "Senior Lead Cybersecurity Expert | C3iHub, IIT Kanpur",
      image: "/images/about/upskill-shweta.jpeg",
      bio: "Shweta Verma is currently working at C3iHub IIT Kanpur. She is a Senior Lead Cybersecurity Expert with more than 15 years of experience in Network Administration, Enterprise Firewalls, Ethical Hacking, Digital forensics, and cybercrime investigation. She has successfully trained Engineers, Security professionals, and technology teams across leading global organizations, delivering both foundational and advanced cybersecurity programs.",
      badge: "C3iHub · 15+ Years",
    },
  ] as TeamMember[],
};

export const CAMPUS_VISIT = {
  eyebrow: "Visit our campus",
  heading: "Visit our campus in Akurdi, Pune",
  description:
    "Our Learning and Innovation Centre in Pimpri-Chinchwad is two minutes from Akurdi Railway Station. Come in, meet the faculty, see where classes actually happen, and sit down with a counsellor before you decide anything.",
  address:
    "2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411035",
  email: "info@mindlyftai.com",
  phone: "+91 9975670303",
  ctaLabel: "Book a free counselling session",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7560.673552288859!2d73.76281667344641!3d18.648877565245808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9a508295d79%3A0x290a04edf96f1893!2sABC%20Tiara!5e0!3m2!1sen!2sin!4v1780921043729!5m2!1sen!2sin",
};
