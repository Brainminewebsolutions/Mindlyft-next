export interface IitCollaborationCard {
  title: string;
  description: string;
}

export interface IitEcosystemCard {
  title: string;
  description: string;
}

export interface IitComparisonRow {
  category: "Flagship Programme" | "Capsule Programmes";
  programme: string;
  audience: string[];
  hours: string;
  format: string;
  level: string;
  fee: string;
  targetSlug: string;
}

export interface IitCourseCard {
  id: string;
  category: "Flagship Programme" | "Capsule Programmes";
  name: string;
  slug: string;
  href: string;
  durationHours: number;
  mode: "Online" | "Offline";
  image: string;
  description: string;
  priceFormatted: string;
  instructor: string;
  language: string;
  highlights: string[];
  whoThisIsFor: string[];
}

export interface IitAudienceCard {
  title: string;
  description: string;
}

export interface IitJourneyStep {
  num: string;
  title: string;
  description: string;
  accent: string;
}

export interface IitOutcomeMetric {
  value: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface IitInstructor {
  name: string;
  image: string;
  alt: string;
  bio: string;
  roleTag: string;
}

export interface IitFaq {
  question: string;
  answer: string;
}

export const IIT_HERO = {
  headlineMain: "IIT Kanpur cyber security courses in Pune,",
  headlineAccent: "with C3iHub",
  leadStatement:
    "Most cybersecurity certificates in this market are issued by the institute that sold you the course. This one is not.",
  paragraphs: [
    "MindLyft AI runs these programmes in collaboration with C3iHub, the cybersecurity technology innovation hub at IIT Kanpur, established under India's National Mission on Interdisciplinary Cyber-Physical Systems. The instructors are C3iHub's own, people who have delivered training for government departments, defence and public sector organisations, and who work on live security engagements. On completion you receive a certificate issued jointly by MindLyft AI and C3iHub, IIT Kanpur.",
    "Five programmes, from a non-technical starting point through to advanced practitioner level. All of them are taught from our Akurdi campus in Pimpri-Chinchwad, with online and hybrid options depending on the track.",
  ],
  ctaLabel: "Book a free counselling call",
  ctaHref: "/contact",
  bgImage: "/images/academy-hero-bg.webp",
  mindlyftLogo: "/images/mindlyft-emblem.webp",
  c3ihubLogo: "/images/c3ihub-logo.png",
};

export const IIT_COLLABORATION = {
  eyebrow: "The Collaboration",
  heading: "Why the IIT Kanpur collaboration matters",
  subtitle:
    "By bringing together MindLyft AI's industry-facing learning platform and IIT Kanpur C3iHub's research depth in cybersecurity, this partnership bridges academic excellence and industry-ready skills.",
  cards: [
    {
      title: "The certificate is jointly issued",
      description:
        "It carries C3iHub, IIT Kanpur alongside MindLyft AI. A recruiter screening two similar CVs treats that differently from a certificate the training provider issued to itself.",
    },
    {
      title: "The instructors come from C3iHub",
      description:
        "Not MindLyft staff who studied the material. C3iHub cybersecurity instructors, forensic analysts and programme managers, several of whom have delivered training under national cybersecurity initiatives.",
    },
    {
      title: "The curriculum follows an academic standard",
      description:
        "Course design is reviewed against C3iHub's own academic requirements rather than set by a sales team deciding what sounds current.",
    },
  ] as IitCollaborationCard[],
  partners: [
    { name: "MindLyft AI", image: "/images/mindlyft-emblem.webp" },
    { name: "C3iHub IIT Kanpur", image: "/images/c3ihub-logo.png" },
  ],
};

export const IIT_ECOSYSTEM = {
  eyebrow: "The Ecosystem",
  headingTop: "Learn From an Ecosystem",
  headingHighlight: "Built for Innovation",
  subtitle:
    "MindLyft AI collaborates with C3iHub IIT Kanpur to create high-impact learning experiences that combine academic excellence, industry relevance, and practical skill development.",
  cards: [
    {
      title: "Academic Excellence Meets Industry Relevance",
      description:
        "Our programs are designed to bridge the gap between traditional education and rapidly evolving industry requirements. Learners gain practical knowledge that can be applied immediately in professional environments.",
    },
    {
      title: "Designed for Career Growth",
      description:
        "Whether you are a student, working professional, entrepreneur, or aspiring technologist, our programs are structured to help you build expertise in high-growth technology domains.",
    },
  ] as IitEcosystemCard[],
};

export const IIT_PROGRAMMES_COMPARISON = {
  eyebrow: "Programmes",
  heading: "Choose your programme",
  subtitle:
    "Organized into our Flagship Programme and Capsule Programmes based on your technical background and schedule.",
  rows: [
    {
      category: "Flagship Programme",
      programme: "AI-Powered Cybersecurity Professional Certification Program",
      audience: ["IT Professionals", "Security Analysts", "Students"],
      hours: "100",
      format: "Hybrid: 40% classroom, 30% recorded, 30% live",
      level: "Full professional certification (Level 1 + Level 2)",
      fee: "₹1,20,300",
      targetSlug: "ai-powered-cybersecurity-professional-certification",
    },
    {
      category: "Capsule Programmes",
      programme: "AI in Cybersecurity – Technical Track (Tech Background)",
      audience: ["Developers", "Sysadmins", "Tech Graduates"],
      hours: "75",
      format: "Online (60h recorded + 15h live daily)",
      level: "Requires basic computer / technical background",
      fee: "₹4,499",
      targetSlug: "ai-in-cybersecurity-technical-track-tech-background",
    },
    {
      category: "Capsule Programmes",
      programme: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
      audience: ["Students", "Professionals", "All Backgrounds"],
      hours: "75",
      format: "Online (60h recorded + 15h live)",
      level: "Beginner, no technical background required",
      fee: "₹4,499",
      targetSlug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
    },
  ] as IitComparisonRow[],
};

export const IIT_COURSES_SECTION = {
  eyebrow: "Explore Our Courses",
  headingTop: "Find your",
  headingHighlight: "next skill",
  subtitle: "Flagship Programme & Capsule Programmes in partnership with C3iHub, IIT Kanpur.",
  courses: [
    {
      id: "3",
      category: "Flagship Programme",
      name: "AI-Powered Cybersecurity Professional Certification Program",
      slug: "ai-powered-cybersecurity-professional-certification",
      href: "/courses/ai-powered-cybersecurity-professional-certification",
      durationHours: 100,
      mode: "Hybrid",
      image: "/images/iit-100hr.jpg",
      description:
        "A comprehensive 100-hour hybrid learning program bridging academic learning and industry expectations across 9 modules including OS Hardening, Networking, VAPT, AI Security & Governance, OSINT, Cloud Security, Incident Response, and Digital Forensics.",
      priceFormatted: "₹1,20,300",
      instructor: "Aman Raj",
      language: "English",
      highlights: [
        "100-Hour Hybrid Learning (40% Classroom · 30% Recorded · 30% Live)",
        "Level 1 (40h, ₹50,000) · Level 2 (60h, ₹75,000) · Combo (₹1,20,300)",
        "Co-branded MindLyft AI & C3iHub, IIT Kanpur Certification",
      ],
      whoThisIsFor: ["Students", "IT Professionals", "Career Changers"],
    },
    {
      id: "9",
      category: "Capsule Programmes",
      name: "AI in Cybersecurity – Technical Track (Tech Background)",
      slug: "ai-in-cybersecurity-technical-track-tech-background",
      href: "/courses/ai-in-cybersecurity-technical-track-tech-background",
      durationHours: 75,
      mode: "Online",
      image: "/images/iit-tech.jpg",
      description:
        "75-hour online technical cybersecurity program (60h recorded across 6 modules + 15h live online daily sessions) covering the CIA Triad, cyber threat landscape, encryption, network & device security, OWASP application security, and OS hardening.",
      priceFormatted: "₹4,499",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [
        "60 Hours Recorded Learning across 6 Technical Modules",
        "15 Hours Live Online Daily Sessions & Capstone Project",
        "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
      ],
      whoThisIsFor: ["Tech Students", "IT Engineers", "Developers"],
    },
    {
      id: "7",
      category: "Capsule Programmes",
      name: "AI in Cybersecurity – Non-Technical Track (All Backgrounds)",
      slug: "ai-in-cybersecurity-non-technical-track-all-backgrounds",
      href: "/courses/ai-in-cybersecurity-non-technical-track-all-backgrounds",
      durationHours: 75,
      mode: "Online",
      image: "/images/iit-non-tech.jpg",
      description:
        "75-hour online Cybersecurity Skilling Program (60h recorded across 8 modules + 15h live online sessions) designed for learners from all backgrounds. Zero coding required, covering cyber hygiene, phishing, UPI & financial fraud, identity theft, and ransomware.",
      priceFormatted: "₹4,499",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [
        "60 Hours Recorded Learning across 8 Modules (No Coding Needed)",
        "15 Hours Live Online Simulations, Case Studies & Capstone",
        "Joint MindLyft AI & C3iHub, IIT Kanpur Certificate",
      ],
      whoThisIsFor: ["All Backgrounds", "Students", "Professionals"],
    },
  ] as IitCourseCard[],
};

export const IIT_BUILT_FOR = {
  eyebrow: "Who This Is Built For",
  heading: "Who these programmes are for",
  subtitle:
    "What this credential does for you depends on where you're standing right now. Pick the one that's closest to your situation.",
  cards: [
    {
      title: "IT and security professionals",
      description:
        "You already work in technology and want a credential that holds up in a security-specific hiring process. Start with the Technical track or Level 2.",
    },
    {
      title: "Career switchers into cybersecurity",
      description:
        "Coming from another field and want a structured, credentialled route in. Level 1 or the Non-Technical 75-hour track is the entry point.",
    },
    {
      title: "Managers and non-technical staff",
      description:
        "You are accountable for security outcomes without being technical. The Non-Technical track covers what you need to make decisions and brief a team.",
    },
  ] as IitAudienceCard[],
};

export const IIT_LEARNING_JOURNEY = {
  eyebrow: "The IIT Learning Journey",
  headingTop: "How the",
  headingHighlight: "programme runs",
  subtitle:
    "Every IIT program follows a structured journey, designed so you always know where you are and what comes next.",
  steps: [
    {
      num: "01",
      title: "Apply and get assessed",
      description:
        "A short counselling call to match your background to the right track. There is no point putting a beginner in Level 2.",
      accent: "#534C9F",
    },
    {
      num: "02",
      title: "Learn in a mixed format",
      description:
        "Classroom sessions at Akurdi with a C3iHub instructor, recorded material for revision, and live online sessions. The split varies by programme, the table above shows each.",
      accent: "#403A82",
    },
    {
      num: "03",
      title: "Work on labs and case studies",
      description:
        "Simulated attacks, forensic exercises and real incident scenarios rather than closed-book assessment.",
      accent: "#534C9F",
    },
    {
      num: "04",
      title: "Certify",
      description:
        "A joint MindLyft AI and C3iHub, IIT Kanpur certificate on successful completion.",
      accent: "#312D63",
    },
  ] as IitJourneyStep[],
};

export const IIT_OUTCOMES = {
  eyebrow: "Proven Outcomes",
  headingTop: "What happens after you complete",
  headingHighlight: "an IIT program",
  subtitle:
    "Numbers from our IIT program alumni, tracked 6 months after completion.",
  metrics: [
    {
      value: "82%",
      title: "Career advancement within 6 months",
      description:
        "Over 8 in 10 IIT program alumni report a promotion, role change, or new job within 6 months of completing their program.",
      featured: true,
    },
    {
      value: "3×",
      title: "More interview calls with IIT credential",
      description:
        "Alumni report significantly more recruiter responses and interview shortlisting after adding the IIT-affiliated certificate to LinkedIn.",
    },
    {
      value: "₹18L+",
      title: "Average salary of placed alumni",
      description:
        "IIT program alumni placed in AI and ML roles report average annual compensation of ₹18 lakh, up from ₹9–12L before the program.",
    },
    {
      value: "100%",
      title: "Certificate completion rate",
      description:
        "Every learner who completes the program requirements receives both certificates, no hidden criteria, no surprise rejections.",
    },
    {
      value: "20+",
      title: "Companies that have hired our alumni",
      description:
        "From AI-first startups to enterprise tech companies and BFSI firms, our IIT alumni are placed across industries and cities.",
    },
    {
      value: "4.9★",
      title: "Average program rating from learners",
      description:
        "Consistently the highest-rated programs at MindLyft AI, learners cite mentor quality, curriculum depth, and career impact as top reasons.",
    },
  ] as IitOutcomeMetric[],
};

export const IIT_INSTRUCTORS_SECTION = {
  heading: "Your instructors",
  subtitle:
    "The cybersecurity faculty are drawn from C3iHub at IIT Kanpur: instructors, forensic analysts and programme managers who have delivered training across government, defence and public sector organisations, and who work on live security engagements.",
  instructors: [
    {
      name: "Ajinkya Panday",
      image: "/images/about/upskill-ajinkya.jpeg",
      alt: "Ajinkya Panday, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "OT & ICS/SCADA Security",
      bio: "Ajinkya Panday is a cybersecurity professional specializing in OT and ICS/SCADA security, with strong experience securing critical infrastructure and large-scale industrial systems. He has led major OT security initiatives, implemented ISO 27001 frameworks, and focuses on integrating technical controls with operational and regulatory requirements.",
    },
    {
      name: "Aman Raj",
      image: "/images/about/upskill-aman.jpeg",
      alt: "Aman Raj, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Cloud Security & Cyber Operations",
      bio: "Aman Raj is a Cyber Security Instructor and Cloud Security Specialist with expertise in cybersecurity training, cloud technologies, and security operations. He has trained professionals from the Indian Army, CID, Cyber Police, NIC, NHAI, the Ministry of Power, Bhilai Steel Plant (SAIL), and other government organizations and public sector.",
    },
    {
      name: "Amrish Khari",
      image: "/images/about/upskill-amrish.jpeg",
      alt: "Amrish Khari, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Ethical Hacking & VAPT",
      bio: "Amrish Khari is a Cyber Security Instructor at C3iHub, IIT Kanpur, with nearly 10 years of experience in Cybersecurity, Ethical Hacking, Vulnerability Assessment & Penetration Testing (VAPT), Network Security, and Incident Response. He specializes in delivering practical, hands-on cybersecurity training and is known for simplifying complex security concepts.",
    },
    {
      name: "Deexitha Valurowtu",
      image: "/images/about/upskill-deexitha.jpeg",
      alt: "Deexitha Valurowtu, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Digital Forensics · FACTS MHA",
      bio: "Deexitha is a Forensic Analyst at C3iHub, IIT Kanpur, specializing in Digital Forensics, Incident Response, Log Analysis, and Cyber Security Investigations. She holds a Postgraduate degree in Forensic Science and a Postgraduate Certificate in Cyber Security and Cyber Law. She is also qualified in the Forensic Aptitude and Caliber Test (FACTS).",
    },
    {
      name: "Kuche Ganesh",
      image: "/images/about/upskill-ganesh.jpeg",
      alt: "Kuche Ganesh, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Cyber Defense Researcher",
      bio: "Kuche Ganesh is a Cybersecurity Professional, Researcher, and Trainer from Anantapur, Andhra Pradesh. He holds a Master of Science (M.Sc) in Cybersecurity and is currently pursuing a Ph.D. in Cybersecurity, with a focus on advancing research in cyber defense and emerging security technologies.",
    },
    {
      name: "Ivan Das",
      image: "/images/about/upskill-ivan.jpeg",
      alt: "Ivan Das, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Certified EC-Council Instructor (CEI)",
      bio: "Ivan Das is a Cybersecurity Instructor at C3iHub, IIT Kanpur, from Guwahati, Assam, with over 10 years of experience in cybersecurity. He holds a BCA, an MBA in Information Technology, and is currently pursuing an MSc in Information Security. As a Certified EC-Council Instructor (CEI), he specializes in Ethical Hacking, Vulnerability Assessment and Penetration Testing.",
    },
    {
      name: "Kuldeep Sonar",
      image: "/images/about/upskill-kuldeep.jpeg",
      alt: "Kuldeep Sonar, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Senior Program Manager · 15+ Yrs",
      bio: "Kuldeep is a Senior Program Manager with 15+ years of expertise in AI Security, Cyber Security, Application Security, and Supply Chain Security. He holds leading global certifications and has deep experience across ISMS, Dark Web Analysis, ZTNA, ITAM/ITSAM, ITSM, Cyber Threat Intelligence, IAM, IoT Security, DevSecOps.",
    },
    {
      name: "Dr. Satya Prakash",
      image: "/images/about/upskill-satya.jpg",
      alt: "Dr. Satya Prakash, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Senior Program Manager · C3iHub",
      bio: "Satya Prakash is currently working as Senior Program Manager (Cyber Security) at C3iHub, IIT Kanpur. Prior to this, he served as an Assistant Professor at National Law Institute University (NLIU), Bhopal, a Visiting Faculty at National Forensic Sciences University (NFSU), Bhopal, and a Guest Lecturer at ECC, Prayagraj.",
    },
    {
      name: "Shweta Verma",
      image: "/images/about/upskill-shweta.jpeg",
      alt: "Shweta Verma, cyber security instructor, C3iHub IIT Kanpur",
      roleTag: "Senior Lead Cybersecurity Expert",
      bio: "Shweta Verma is currently working at C3iHub IIT Kanpur. She is a Senior Lead Cybersecurity Expert with more than 15 years of experience in Network Administration, Enterprise Firewalls, Ethical Hacking, Digital forensics, and cybercrime investigation. She has successfully trained Engineers, Security professionals, and technology teams.",
    },
  ] as IitInstructor[],
};

export const IIT_FAQS: IitFaq[] = [
  {
    question: "Which programme should I choose?",
    answer:
      "If you work in IT, start with the Technical 75-hour track or Level 2. If you are new to the field, Level 1 or the Non-Technical track. A free counselling call will match you to the right one.",
  },
  {
    question: "Do I need a technical background?",
    answer:
      "Not for the Non-Technical 75-hour track or Level 1. The Technical track and Level 2 assume IT fundamentals.",
  },
  {
    question: "Are these online or classroom?",
    answer:
      "Both, depending on the programme. The two 75-hour tracks are online. Levels 1 and 2 and the 100-hour certification are hybrid, combining classroom sessions at Akurdi with recorded and live online material.",
  },
];

export const IIT_COUNSELLING_CTA = {
  heading: "Talk to a counsellor before you choose",
  description:
    "Five programmes at five price points is a genuinely difficult choice to make from a web page. A short call will place you correctly, and there is no cost or obligation.",
  ctaLabel: "Book a free counselling call",
  ctaHref: "/contact",
};
