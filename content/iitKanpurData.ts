export interface IitCollaborationCard {
  title: string;
  description: string;
}

export interface IitEcosystemCard {
  title: string;
  description: string;
}

export interface IitComparisonRow {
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
    "MindLyft AI runs these programmes in collaboration with C3iHub, the cybersecurity technology innovation hub at IIT Kanpur, established under India's National Mission on Interdisciplinary Cyber-Physical Systems. The instructors are C3iHub's own — people who have delivered training for government departments, defence and public sector organisations, and who work on live security engagements. On completion you receive a certificate issued jointly by MindLyft AI and C3iHub, IIT Kanpur.",
    "Five programmes, from a non-technical starting point through to advanced practitioner level. All of them are taught from our Akurdi campus in Pimpri-Chinchwad, with online and hybrid options depending on the track.",
  ],
  ctaLabel: "Book a free counselling call",
  ctaHref: "/contact",
  bgImage: "/images/academy-hero-bg.jpg",
  mindlyftLogo: "/images/mindlyft-emblem.png",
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
    { name: "MindLyft AI", image: "/images/mindlyft-emblem.png" },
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
    "Five tracks. The right one depends on your technical background and how much classroom time you want.",
  rows: [
    {
      programme: "75 Hours – Non-Technical",
      audience: ["Managers", "Teachers", "Business Owners"],
      hours: "75",
      format: "Online",
      level: "Beginner, no technical background",
      fee: "₹50,000",
      targetSlug: "75-hours-course-for-non-technical",
    },
    {
      programme: "75 Hours – Technical",
      audience: ["Developers", "Sysadmins", "IT Graduates"],
      hours: "75",
      format: "Online",
      level: "Requires IT fundamentals",
      fee: "₹40,900",
      targetSlug: "75-hours-course-for-technical",
    },
    {
      programme: "Level 1 – Beginner & Intermediate",
      audience: ["Beginners", "Students", "Career Changers"],
      hours: "40",
      format: "Hybrid: 16h classroom, 10h recorded, 8h live",
      level: "Entry to intermediate",
      fee: "₹50,000",
      targetSlug: "level-1-beginner-and-intermediate",
    },
    {
      programme: "Level 2 – Advanced",
      audience: [
        "Level 1 Graduates",
        "IT Professionals",
        "Security Analysts",
      ],
      hours: "60",
      format: "Hybrid: 24h classroom, 15h recorded, 12h live",
      level: "Advanced practitioner",
      fee: "₹75,000",
      targetSlug: "level-2-advanced",
    },
    {
      programme: "100-Hour Professional Certification",
      audience: ["IT Professionals", "Security Analysts", "Consultants"],
      hours: "100",
      format: "Hybrid",
      level: "Full professional certification",
      fee: "₹1,20,300",
      targetSlug: "100-hour-hybrid-learning-program",
    },
  ] as IitComparisonRow[],
};

export const IIT_COURSES_SECTION = {
  eyebrow: "Explore Our Courses",
  headingTop: "Find your",
  headingHighlight: "next skill",
  subtitle: "5 courses across AI, cybersecurity, technology, and more.",
  courses: [
    {
      id: "7",
      name: "75 Hours Course for Non-Technical",
      slug: "75-hours-course-for-non-technical",
      href: "/courses/75-hours-course-for-non-technical",
      durationHours: 75,
      mode: "Online",
      image: "/images/iit-non-tech.jpg",
      description:
        "The Cybersecurity Skilling Program is a comprehensive, beginner-friendly course designed for students and professionals with little or no technical background. It builds a strong foundation in cyber awareness, digital safety, cybercrime prevention, and online privacy through real-world case studies and practical demonstrations. Participants learn to identify phishing attacks, financial fraud, identity theft, ransomware, and social engineering techniques while adopting industry best practices for cyber hygiene. The program combines theory with hands-on lab simulations, enabling learners to recognize, prevent, and respond to modern cyber threats confidently. By the end of the course, learners will possess essential cybersecurity skills, practical experience, and the confidence to protect themselves and contribute to a safer digital ecosystem.",
      priceFormatted: "₹50,000",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [],
      whoThisIsFor: ["Students", "Professionals", "Career Changers"],
    },
    {
      id: "9",
      name: "75 Hours Course for Technical",
      slug: "75-hours-course-for-technical",
      href: "/courses/75-hours-course-for-technical",
      durationHours: 75,
      mode: "Online",
      image: "/images/iit-tech.jpg",
      description:
        "The Cybersecurity Skilling Program (Technical Course) is a comprehensive online program designed to provide both foundational and practical expertise in modern cybersecurity. Covering system security, network security, application security, cryptography, and operating system protection, the course combines theoretical concepts with hands-on virtual lab exercises. Learners gain real-world exposure to cyber threats, malware analysis, secure coding, encryption, and incident prevention using industry-standard tools and techniques. Through practical demonstrations and security-focused projects, participants develop the skills required to identify vulnerabilities, protect digital assets, and respond effectively to evolving cyber threats. By the end of the program, learners will have a strong technical foundation to pursue careers in cybersecurity or strengthen their existing IT expertise.",
      priceFormatted: "₹40,900",
      instructor: "Dr. Pallavi Bangare",
      language: "English",
      highlights: [],
      whoThisIsFor: ["Students", "Professionals", "Career Changers"],
    },
    {
      id: "10",
      name: "Level 2 – Advanced",
      slug: "level-2-advanced",
      href: "/courses/level-2-advanced",
      durationHours: 60,
      mode: "Offline",
      image: "/images/iit-level-2.jpg",
      description:
        "Build industry-ready skills in Cybersecurity, Artificial Intelligence, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a comprehensive hybrid learning experience designed for the digital age.",
      priceFormatted: "₹90,000",
      instructor: "Ajinkya Panday",
      language: "English",
      highlights: [
        "24 Hours Classroom Training by MindLyft Faculty",
        "15 Hours Recorded Learning Content",
        "12 Hours Live Online Sessions",
        "9 Hours Advanced Expert Sessions",
      ],
      whoThisIsFor: ["Students", "Professionals", "Career Changers"],
    },
    {
      id: "8",
      name: "Level 1- Beginner and Intermediate",
      slug: "level-1-beginner-and-intermediate",
      href: "/courses/level-1-beginner-and-intermediate",
      durationHours: 40,
      mode: "Offline",
      image: "/images/iit-level-1.jpg",
      description:
        "Build industry-ready skills in Cybersecurity, Artificial Intelligence, Cloud Security, Threat Intelligence, Digital Forensics, and Security Operations through a comprehensive hybrid learning experience designed for the digital age.",
      priceFormatted: "₹60,000",
      instructor: "Kuche Ganesh",
      language: "English",
      highlights: [
        "16 Hours Classroom Training by MindLyft Faculty",
        "10 Hours Recorded Learning Content",
        "8 Hours Live Online Sessions",
        "6 Hours Expert Sessions",
      ],
      whoThisIsFor: ["Students", "Professionals", "Career Changers"],
    },
    {
      id: "3",
      name: "100-Hour Hybrid Learning Program",
      slug: "100-hour-hybrid-learning-program",
      href: "/courses/100-hour-hybrid-learning-program",
      durationHours: 100,
      mode: "Offline",
      image: "/images/iit-100hr.jpg",
      description:
        "The AI in Cybersecurity Professional Certification Program is designed to bridge the gap between academic learning and industry expectations. This industry-focused program provides a strong foundation in cybersecurity fundamentals while introducing learners to advanced security concepts, AI governance, cloud security, threat intelligence, digital forensics, and modern security operations. Whether you are beginning your journey or enhancing your existing skills, this program prepares you to confidently navigate today’s cybersecurity landscape.",
      priceFormatted: "₹1,50,000",
      instructor: "Aman Raj",
      language: "English",
      highlights: [
        "100-Hour Hybrid Learning Experience",
        "Industry-Oriented Curriculum",
        "AI-Powered Cybersecurity Concepts",
      ],
      whoThisIsFor: ["Students", "Professionals", "Career Changers"],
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
    "Every IIT program follows a structured journey — designed so you always know where you are and what comes next.",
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
        "Classroom sessions at Akurdi with a C3iHub instructor, recorded material for revision, and live online sessions. The split varies by programme — the table above shows each.",
      accent: "#403A82",
    },
    {
      num: "03",
      title: "Work on labs and case studies",
      description:
        "Simulated attacks, forensic exercises and real incident scenarios rather than closed-book assessment.",
      accent: "#3B82F6",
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
    "Numbers from our IIT program alumni — tracked 6 months after completion.",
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
        "IIT program alumni placed in AI and ML roles report average annual compensation of ₹18 lakh — up from ₹9–12L before the program.",
    },
    {
      value: "100%",
      title: "Certificate completion rate",
      description:
        "Every learner who completes the program requirements receives both certificates — no hidden criteria, no surprise rejections.",
    },
    {
      value: "20+",
      title: "Companies that have hired our alumni",
      description:
        "From AI-first startups to enterprise tech companies and BFSI firms — our IIT alumni are placed across industries and cities.",
    },
    {
      value: "4.9★",
      title: "Average program rating from learners",
      description:
        "Consistently the highest-rated programs at MindLyft AI — learners cite mentor quality, curriculum depth, and career impact as top reasons.",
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
