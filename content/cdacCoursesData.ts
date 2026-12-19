import type { CourseProgramData } from "@/content/programsData";

const CDAC_WHY_MINDLYFT = [
  {
    number: "01",
    title: "C-DAC & MindLyft AI Structured Curriculum",
    description:
      "Combines MindLyft AI's hands-on classroom training with C-DAC conducted specialization modules.",
  },
  {
    number: "02",
    title: "Industry-Grade Labs & Real Datasets",
    description:
      "Every module includes guided practical exercises, real datasets, and production-style deliverables.",
  },
  {
    number: "03",
    title: "1-on-1 Mentorship at Akurdi & Online",
    description:
      "Learn directly from practising engineers and PhD mentors in small cohorts with live code reviews.",
  },
  {
    number: "04",
    title: "Capstone Portfolio & Placement Support",
    description:
      "Graduate with assessed capstone projects, interview preparation, and dedicated career guidance.",
  },
];

export const CDAC_COURSES_BY_SLUG: Record<string, CourseProgramData> = {
  "advanced-certification-in-data-analytics-with-ai": {
    slug: "advanced-certification-in-data-analytics-with-ai",
    title: "Advanced Certification in Data Analytics with AI",
    eyebrow: "COURSES OFFERED AT MINDLYFT AI BY C-DAC",
    metaTitle: "Advanced Certification in Data Analytics with AI | MindLyft AI x C-DAC",
    metaDescription:
      "Master end-to-end Data Analytics, Excel, SQL, Power BI, Tableau, Python, Generative AI, and C-DAC conducted PySpark, ML, Statistics & Data Pipelines.",
    description:
      "A comprehensive analytics program blending MindLyft AI's practical training in Excel, SQL, Power BI, Tableau, Python, and Generative AI with C-DAC conducted modules in PySpark, Machine Learning, Statistics & Forecasting, and Data Pipelines.",
    certificateBadge: "MindLyft AI x C-DAC Certification",
    heroBadge: "MindLyft AI x C-DAC • Offline & Hybrid • Pune",
    hidePartnerLogos: false,
    pills: [
      "120+ Hours",
      "C-DAC Conducted Modules",
      "Offline & Hybrid",
      "Capstone Projects",
    ],
    primaryCtaLabel: "Book a Free Demo",
    secondaryCtaLabel: "Download Syllabus",
    heroNote:
      "Includes C-DAC conducted modules on PySpark, Machine Learning, Statistics & Data Pipelines.",
    stats: [
      { value: "120+ Hours", label: "End-to-End Analytics + AI" },
      { value: "4 C-DAC Modules", label: "PySpark, ML, Stats & ETL" },
      { value: "₹45,000 + GST", label: "Structured Program Fee" },
      { value: "Akurdi, Pune", label: "Classroom & Hybrid Labs" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekday & Weekend Batches",
        time: "Dates to Be Announced",
        duration: "4 to 5 Months (120+ Hours)",
        trainer: "MindLyft AI & C-DAC Faculty",
      },
      placementSupport: {
        assistance:
          "Structured resume building, SQL/Power BI mock interviews, portfolio reviews, and hiring partner referrals.",
        commitment:
          "Dedicated career readiness coaching covering analytics case studies, business storytelling, and technical rounds.",
        note: "Placement assistance and interview preparation are provided to all learners completing assessments and capstone projects.",
      },
      highlights: [
        "End-to-End Data Analytics Training: Complete workflow from data prep to business insights",
        "Advanced Excel & Business Reporting: Cleaning, formulas, PivotTables, Power Query & dashboards",
        "SQL & Database Management: Relational schemas, business queries, joins & aggregations",
        "Power BI & Business Intelligence: Interactive reports, DAX & data modelling",
        "Tableau & Data Storytelling: Meaningful visualizations & business narratives",
        "Python for Data Analytics: Pandas, NumPy, Matplotlib & exploratory data analysis",
        "Generative AI for Data Analysts: ChatGPT, Gemini & Claude for SQL, Python & insights",
        "Industry-Oriented Projects & Capstone: Sales, e-commerce, HR, finance & customer analytics",
        "Career Readiness & Portfolio Development: Project evidence & analytics interview prep",
        "Certification & Learning Recognition: MindLyft AI & C-DAC certification recognition",
      ],
      targetAudience: [
        "Students & Fresh Graduates",
        "Aspiring Data & Business Analysts",
        "MIS & Reporting Professionals",
        "Career Switchers into Analytics",
      ],
      toolsCategories: [
        {
          title: "Analytics & BI Stack",
          items: ["Advanced Excel", "Power Query", "Power BI", "DAX", "Tableau"],
        },
        {
          title: "Programming & Databases",
          items: ["MySQL", "SQL Server", "Python", "Pandas", "NumPy", "Matplotlib"],
        },
        {
          title: "C-DAC Big Data & ML Stack",
          items: ["PySpark", "Spark DataFrames", "Scikit-learn", "ETL / ELT", "Data Lakes"],
        },
        {
          title: "Generative AI Tools",
          items: ["ChatGPT", "Google Gemini", "Claude"],
        },
      ],
      recommendedPlatforms: [
        "Microsoft Excel",
        "Power BI Desktop",
        "Tableau Public",
        "MySQL Workbench",
        "Jupyter Notebook",
        "Google Colab",
      ],
      teachingMethodology: [
        "Instructor-led Analytics & BI Labs",
        "C-DAC Conducted Specialization Modules",
        "Hands-on SQL & Power BI Dashboards",
        "Generative AI Productivity Workflows",
        "Industry Case Studies (Sales, HR, Finance)",
        "Weekly Graded Assignments & Quizzes",
        "Capstone Portfolio Presentation",
        "Analytics Interview & Resume Prep",
      ],
    },
    outcomesHeading: "End-to-End Analytics & AI",
    outcomesHighlight: "Curriculum Overview",
    outcomesSubtext:
      "Core analytics mastery paired with C-DAC conducted big data, machine learning, forecasting & data pipeline modules and career capstones.",
    outcomes: [
      "End-to-End Data Analytics Training: complete workflow from data preparation and analysis to visualization and business insights",
      "Advanced Excel & Business Reporting: data cleaning, advanced formulas, PivotTables, Power Query and dashboard development",
      "SQL & Database Management: relational databases, business queries, joins, aggregations and analytical data extraction",
      "Power BI & Business Intelligence: interactive reports, DAX, data modelling and business intelligence dashboards",
      "Tableau & Data Storytelling: transforming complex datasets into analytical dashboards and business narratives",
      "Python for Data Analytics: Pandas, NumPy, Matplotlib and exploratory data analysis",
      "Generative AI for Data Analysts: ChatGPT, Google Gemini and Claude for SQL assistance, Python coding and analytical productivity",
      "Industry-Oriented Projects & Capstone across sales, e-commerce, HR, finance and customer analytics",
    ],
    syllabusSubtitle:
      "Core Analytics, BI, Python & Generative AI Modules",
    syllabusModules: [
      {
        id: "cdac-mod-1",
        number: "01",
        title: "End-to-End Data Analytics Training",
        lessonsLabel: "Module 01",
        description: "End-to-End Data Analytics Training (Module 01)",
        units: [
          "Complete analytics lifecycle from raw data preparation to business insights",
          "Structuring analytical questions and KPI frameworks",
        ],
      },
      {
        id: "cdac-mod-2",
        number: "02",
        title: "Advanced Excel & Business Reporting",
        lessonsLabel: "Module 02",
        description: "Advanced Excel & Business Reporting (Module 02)",
        units: [
          "Data cleaning, validation, and lookup/logical formulas",
          "PivotTables, Power Query automation, and executive reporting dashboards",
        ],
      },
      {
        id: "cdac-mod-3",
        number: "03",
        title: "SQL & Database Management",
        lessonsLabel: "Module 03",
        description: "SQL & Database Management (Module 03)",
        units: [
          "Relational databases, schemas, filtering, and business queries",
          "Joins, aggregations, subqueries, and analytical data extraction",
        ],
      },
      {
        id: "cdac-mod-4",
        number: "04",
        title: "Power BI & Business Intelligence",
        lessonsLabel: "Module 04",
        description: "Power BI & Business Intelligence (Module 04)",
        units: [
          "Data modelling, star schemas, and interactive report design",
          "Applying DAX measures and publishing BI dashboards",
        ],
      },
      {
        id: "cdac-mod-5",
        number: "05",
        title: "Tableau & Data Storytelling",
        lessonsLabel: "Module 05",
        description: "Tableau & Data Storytelling (Module 05)",
        units: [
          "Visual analytics best practices and calculated fields",
          "Transforming complex datasets into clear business narratives",
        ],
      },
      {
        id: "cdac-mod-6",
        number: "06",
        title: "Python for Data Analytics",
        lessonsLabel: "Module 06",
        description: "Python for Data Analytics (Module 06)",
        units: [
          "Data manipulation with Pandas and numerical analysis with NumPy",
          "Exploratory Data Analysis (EDA) and charts with Matplotlib",
        ],
      },
      {
        id: "cdac-mod-7",
        number: "07",
        title: "Generative AI for Data Analysts",
        lessonsLabel: "Module 07",
        description: "Generative AI for Data Analysts (Module 07)",
        units: [
          "Applying ChatGPT, Google Gemini, and Claude for SQL & Python assistance",
          "AI-assisted data interpretation and analytical productivity",
        ],
      },
      {
        id: "cdac-mod-8",
        number: "08",
        title: "Industry-Oriented Projects, Career Readiness & Certification",
        lessonsLabel: "Modules 12-14",
        description: "Industry-Oriented Projects, Career Readiness & Certification (Modules 12-14)",
        units: [
          "Practical projects across sales, e-commerce, HR, finance & customer analytics",
          "Portfolio development, interview prep & MindLyft AI / ISO-related certification recognition",
        ],
      },
    ],
    cdacSection: {
      badge: "C-DAC CONDUCTED MODULES",
      title: "C-DAC Conducted Specialization Modules",
      subtitle:
        "Delivered by C-DAC experts to bridge core business analytics with Big Data PySpark, Machine Learning, Statistics, and Cloud Data Pipelines.",
      items: [
        {
          badge: "C-DAC Conducted",
          title: "Advanced Analytics with PySpark",
          points: [
            "Big Data overview & distributed processing architecture",
            "Spark Session, DataFrames and schemas",
            "Transformations, joins, aggregations & ETL performance fundamentals",
          ],
        },
        {
          badge: "C-DAC Conducted",
          title: "Practical Machine Learning for Business",
          points: [
            "Problem framing & feature selection",
            "Regression, classification & clustering algorithms",
            "Train/test split, evaluation metrics, overfitting & data leakage",
          ],
        },
        {
          badge: "C-DAC Conducted",
          title: "Advanced Statistics & Forecasting",
          points: [
            "Sampling distributions & confidence intervals",
            "Hypothesis testing, correlation & regression interpretation",
            "Time-series basics and forecast evaluation",
          ],
        },
        {
          badge: "C-DAC Conducted",
          title: "Data Pipelines & Analytics",
          points: [
            "ETL vs ELT ingestion and data quality validation",
            "Data lakes, data warehouses & lakehouse architectures",
            "Orchestration concepts & cloud architecture pipeline demonstration",
          ],
        },
      ],
    },
    feeAmount: "₹45,000 + GST",
    feeNote: "Includes MindLyft AI classroom/hybrid labs & C-DAC conducted modules",
    feeDetails: [
      { label: "Total Fee", value: "₹45,000 + GST" },
      { label: "Format", value: "Offline (Akurdi, Pune) & Hybrid" },
      { label: "Duration", value: "4 to 5 Months (120+ Hours)" },
      { label: "C-DAC Modules", value: "PySpark, ML, Statistics & Data Pipelines" },
      { label: "Projects", value: "Sales, E-commerce, HR & Finance Capstones" },
    ],
    whyMindLyft: CDAC_WHY_MINDLYFT,
    instructor: {
      name: "Dipak Ghule",
      bio: "Lead Data Analytics & AI Mentor with extensive industry experience across SQL, Power BI, Python, and enterprise analytics systems, joined by C-DAC specialist faculty.",
      teachingBadge: "MindLyft AI & C-DAC Faculty",
      enquiryTitle: "Enquire About Data Analytics with AI",
      enquiryDescription:
        "Speak with our academic counsellor about upcoming batch schedules, C-DAC module coverage, and fee options.",
    },
    careerRolesTitle: "Career Roles After Completion",
    careerRoles: [
      "Data Analyst",
      "Business Intelligence (BI) Developer",
      "Power BI / Tableau Analyst",
      "MIS & Reporting Specialist",
      "Junior Analytics Engineer",
      "Product & Marketing Analyst",
    ],
    faqs: [
      {
        question: "What makes this C-DAC Data Analytics program different?",
        answer:
          "Alongside core analytics tools (Excel, SQL, Power BI, Tableau, Python, and Generative AI), you complete four C-DAC conducted modules covering PySpark, Practical Machine Learning, Advanced Statistics & Forecasting, and Data Pipelines.",
      },
      {
        question: "Do I need prior coding experience to join?",
        answer:
          "No prior coding experience is required. We start from Excel and SQL foundations and progressively build up to Python, Generative AI workflows, and PySpark.",
      },
      {
        question: "What projects will I build during the course?",
        answer:
          "You will build industry-oriented projects and capstones across sales, e-commerce, HR, finance, and customer analytics.",
      },
      {
        question: "What certification do learners receive?",
        answer:
          "Learners receive MindLyft AI programme certification and ISO-related certification recognition, subject to applicable certification terms.",
      },
    ],
  },

  "advanced-certification-in-cloud-computing-aws-core": {
    slug: "advanced-certification-in-cloud-computing-aws-core",
    title: "Advanced Certification in Cloud Computing AWS Core",
    eyebrow: "COURSES OFFERED AT MINDLYFT AI BY C-DAC",
    metaTitle: "Advanced Certification in Cloud Computing AWS Core | MindLyft AI x C-DAC",
    metaDescription:
      "From Cloud Fundamentals to AWS, Multi-Cloud and DevOps Engineering with C-DAC conducted IAM, Networking, Databases & Serverless modules.",
    description:
      "From Cloud Fundamentals to AWS, Multi-Cloud and DevOps Engineering. Master Linux, Networking, Core AWS Services, Multi-Cloud (Azure & GCP), CI/CD, Docker, Kubernetes, Terraform, and C-DAC conducted AWS Core specialization modules.",
    certificateBadge: "MindLyft AI x C-DAC Certification",
    heroBadge: "MindLyft AI x C-DAC • AWS & DevOps • Pune",
    hidePartnerLogos: false,
    pills: [
      "120+ Hours",
      "4 C-DAC AWS Modules",
      "AWS + Multi-Cloud + DevOps",
      "Capstone Projects",
    ],
    primaryCtaLabel: "Book a Free Demo",
    secondaryCtaLabel: "Download Syllabus",
    heroNote:
      "Includes C-DAC conducted deep dives into IAM, Compute & Storage, AWS Networking, AWS Databases, and Serverless Integration.",
    stats: [
      { value: "120+ Hours", label: "Cloud, AWS & DevOps" },
      { value: "4 C-DAC Tracks", label: "IAM, VPC, RDS & Serverless" },
      { value: "₹50,000 + GST", label: "Structured Program Fee" },
      { value: "Akurdi, Pune", label: "Classroom & Hybrid Labs" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekday & Weekend Batches",
        time: "Dates to Be Announced",
        duration: "4 to 5 Months (120+ Hours)",
        trainer: "MindLyft AI & C-DAC Cloud Faculty",
      },
      placementSupport: {
        assistance:
          "Cloud architecture portfolio reviews, AWS/DevOps mock interviews, and placement assistance with hiring partners.",
        commitment:
          "Hands-on troubleshooting, deployment labs, and resume structuring for Cloud & DevOps roles.",
        note: "Placement support is available to learners completing lab assessments and capstone cloud deployments.",
      },
      highlights: [
        "Cloud Computing Fundamentals & Virtualization: IaaS, PaaS, SaaS & cloud architecture",
        "Linux Administration & Shell Scripting: Commands, permissions, Bash & server ops",
        "Networking for Cloud Environments: IP addressing, subnetting, DNS, routing & firewalls",
        "AWS Cloud Computing Core Services: IAM, EC2, EBS, EFS, S3, ELB & Auto Scaling",
        "AWS Networking & Architecture: VPC, subnets, NAT Gateway, Route 53 & CloudFront",
        "AWS Databases & Serverless Computing: RDS, Aurora, DynamoDB, Lambda & API Gateway",
        "AWS Security, Monitoring & Cost Optimization: KMS, CloudWatch, CloudTrail & Well-Architected",
        "Multi-Cloud Fundamentals: Microsoft Azure & Google Cloud Platform (GCP)",
        "DevOps, CI/CD & Containers: Git, Jenkins, GitHub Actions, Docker, EKS & Helm",
        "IaC, Observability, GenAI & Capstones: Terraform, Ansible, Prometheus, Bedrock",
      ],
      targetAudience: [
        "Students & Engineering Graduates",
        "System & Network Administrators",
        "Software Developers Moving to Cloud",
        "Aspiring AWS & DevOps Engineers",
      ],
      toolsCategories: [
        {
          title: "AWS Core & Serverless",
          items: ["IAM", "EC2", "S3", "VPC", "RDS", "Aurora", "DynamoDB", "Lambda", "API Gateway"],
        },
        {
          title: "Containers & CI/CD",
          items: ["Docker", "Kubernetes", "Amazon EKS", "Helm", "Jenkins", "GitHub Actions"],
        },
        {
          title: "IaC, Security & Monitoring",
          items: ["Terraform", "Ansible", "Prometheus", "Grafana", "ELK/EFK", "Trivy", "SonarQube"],
        },
        {
          title: "Multi-Cloud & GenAI",
          items: ["Microsoft Azure", "Google Cloud (GCP)", "Amazon Bedrock", "Bash Scripting"],
        },
      ],
      recommendedPlatforms: [
        "AWS Console & CLI",
        "Linux Ubuntu / Amazon Linux",
        "GitHub & Git",
        "Docker Desktop",
        "Terraform CLI",
        "VS Code",
      ],
      teachingMethodology: [
        "Live AWS Console & CLI Labs",
        "C-DAC Conducted AWS Specialization",
        "Real-World VPC & Serverless Builds",
        "CI/CD & Kubernetes Deployments",
        "Terraform & Ansible Automation",
        "DevSecOps & Observability Labs",
        "Generative AI for Cloud Workflows",
        "Industry-Oriented Capstone Projects",
      ],
    },
    outcomesHeading: "From Cloud Fundamentals to",
    outcomesHighlight: "AWS & DevOps Engineering",
    outcomesSubtext:
      "Structured modules covering Linux, Networking, Core AWS, Multi-Cloud, DevOps & Generative AI, backed by 4 C-DAC conducted AWS Core tracks.",
    outcomes: [
      "Cloud Computing Fundamentals & Virtualization: IaaS, PaaS, SaaS, public/private/hybrid cloud models",
      "Linux Administration & Shell Scripting: user management, permissions, Bash scripting and server operations",
      "Networking for Cloud Environments: IP addressing, subnetting, DNS, HTTP/HTTPS, firewalls, routing and load balancing",
      "AWS Core Services, Networking & Databases: IAM, EC2, EBS, EFS, S3, VPC, Route 53, RDS, Aurora and DynamoDB",
      "Multi-Cloud & DevOps Engineering: Azure, GCP, Git, Jenkins, GitHub Actions, Docker, Kubernetes and Amazon EKS",
      "Infrastructure as Code & Observability: Terraform, Ansible, Prometheus, Grafana, ELK/EFK, Trivy and SonarQube",
      "Generative AI for Cloud & DevOps: Amazon Bedrock, AI coding assistants and responsible AI infrastructure automation",
      "Industry-Oriented Capstone Projects involving cloud architecture, CI/CD, containers and serverless apps",
    ],
    syllabusSubtitle:
      "Core Cloud, AWS, Multi-Cloud & DevOps Curriculum",
    syllabusModules: [
      {
        id: "cdac-mod-9",
        number: "01",
        title: "Cloud Computing Fundamentals, Linux & Networking",
        lessonsLabel: "Foundations",
        description: "Cloud Computing Fundamentals, Linux & Networking (Foundations)",
        units: [
          "Cloud concepts, IaaS/PaaS/SaaS, virtualization & cloud architecture",
          "Linux administration, permissions, Bash scripting & server operations",
          "IP addressing, subnetting, DNS, HTTP/HTTPS, firewalls, routing & load balancing",
        ],
      },
      {
        id: "cdac-mod-10",
        number: "02",
        title: "AWS Core Services & Architecture",
        lessonsLabel: "AWS Core",
        description: "AWS Core Services & Architecture (AWS Core)",
        units: [
          "AWS IAM, EC2, EBS, EFS, S3, load balancing, auto scaling & cloud storage",
          "VPC, public/private subnets, route tables, NAT Gateway, VPC Peering, Route 53 & CloudFront",
        ],
      },
      {
        id: "cdac-mod-11",
        number: "03",
        title: "AWS Databases, Serverless, Security & Cost",
        lessonsLabel: "AWS Services",
        description: "AWS Databases, Serverless, Security & Cost (AWS Services)",
        units: [
          "RDS, Aurora, DynamoDB, Lambda, API Gateway, SQS, SNS & event-driven architecture",
          "IAM security, encryption, KMS, CloudWatch, CloudTrail, DR & AWS Well-Architected",
        ],
      },
      {
        id: "cdac-mod-12",
        number: "04",
        title: "Multi-Cloud, Git & CI/CD Automation",
        lessonsLabel: "Multi-Cloud & CI/CD",
        description: "Multi-Cloud, Git & CI/CD Automation (Multi-Cloud & CI/CD)",
        units: [
          "Multi-cloud fundamentals across Microsoft Azure and Google Cloud Platform (GCP)",
          "DevOps culture, Agile practices, Git & GitHub branching and collaboration",
          "Automated build and deployment pipelines using Jenkins and GitHub Actions",
        ],
      },
      {
        id: "cdac-mod-13",
        number: "05",
        title: "Containers, Kubernetes & Infrastructure as Code",
        lessonsLabel: "DevOps Core",
        description: "Containers, Kubernetes & Infrastructure as Code (DevOps Core)",
        units: [
          "Docker, container management, Kubernetes, Amazon EKS, Helm & app deployment",
          "Infrastructure as Code & configuration management with Terraform and Ansible",
        ],
      },
      {
        id: "cdac-mod-14",
        number: "06",
        title: "Observability, DevSecOps, GenAI & Capstones",
        lessonsLabel: "Production & Capstones",
        description: "Observability, DevSecOps, GenAI & Capstones (Production & Capstones)",
        units: [
          "Prometheus, Grafana, ELK/EFK, OpenTelemetry, Trivy, SonarQube & Gitleaks",
          "Amazon Bedrock, AI coding assistants & AI-supported infrastructure automation",
          "Industry-oriented capstone projects across cloud, CI/CD, containers & serverless",
        ],
      },
    ],
    cdacSection: {
      badge: "C-DAC CONDUCTED AWS CORE",
      title: "C-DAC Conducted AWS Specialization Matrix",
      subtitle:
        "Four dedicated AWS Core deep-dive tracks conducted by C-DAC covering compute, networking, databases, and serverless application integration.",
      items: [
        {
          badge: "C-DAC Track 01",
          title: "IAM, Compute & Storage (C-DAC)",
          points: [
            "AWS Lambda",
            "API Gateway",
            "Event-Driven Architecture",
            "SQS, SNS & EventBridge",
            "AWS Step Functions",
            "AWS Elastic Beanstalk",
          ],
        },
        {
          badge: "C-DAC Track 02",
          title: "AWS Networking (C-DAC)",
          points: [
            "VPC Architecture",
            "Subnets & Route Tables",
            "Internet Gateway & NAT Gateway",
            "Security Groups & NACLs",
            "VPC Peering & Transit Gateway",
            "VPC Endpoints & PrivateLink",
            "Site-to-Site VPN & Direct Connect",
          ],
        },
        {
          badge: "C-DAC Track 03",
          title: "AWS Databases (C-DAC)",
          points: [
            "Database Selection & RDS Engines",
            "Multi-AZ vs Read Replicas",
            "Database Backups & Recovery",
            "Amazon Aurora & Aurora Serverless",
            "DynamoDB Keys, Indexes & Capacity Modes",
            "Amazon ElastiCache & Redis",
          ],
        },
        {
          badge: "C-DAC Track 04",
          title: "Serverless & Application Integration (C-DAC)",
          points: [
            "AWS Lambda",
            "API Gateway",
            "Event-Driven Architecture",
            "Amazon SQS, SNS & EventBridge",
            "AWS Step Functions",
            "AWS Elastic Beanstalk",
            "Serverless REST API Development",
          ],
        },
      ],
    },
    feeAmount: "₹50,000 + GST",
    feeNote: "Includes MindLyft AI Cloud/DevOps labs & C-DAC AWS Core modules",
    feeDetails: [
      { label: "Total Fee", value: "₹50,000 + GST" },
      { label: "Format", value: "Offline (Akurdi, Pune) & Hybrid" },
      { label: "Duration", value: "4 to 5 Months (120+ Hours)" },
      { label: "C-DAC Tracks", value: "IAM/Compute, Networking, Databases & Serverless" },
      { label: "Projects", value: "Cloud, CI/CD, Kubernetes & Serverless Capstones" },
    ],
    whyMindLyft: CDAC_WHY_MINDLYFT,
    instructor: {
      name: "Pravin Joshi",
      bio: "Cloud & DevOps Architect experienced in AWS infrastructure, Kubernetes, Terraform, and production CI/CD pipelines, joined by C-DAC AWS Core specialists.",
      teachingBadge: "MindLyft AI & C-DAC Cloud Faculty",
      enquiryTitle: "Enquire About Cloud Computing AWS Core",
      enquiryDescription:
        "Connect with our admissions team for batch dates, AWS lab access details, and fee structure.",
    },
    careerRolesTitle: "Career Roles After Completion",
    careerRoles: [
      "AWS Cloud Engineer",
      "Cloud Infrastructure Engineer",
      "DevOps Engineer",
      "Site Reliability Engineer (SRE)",
      "Cloud Support Associate",
      "Platform Automation Engineer",
    ],
    faqs: [
      {
        question: "What does the C-DAC conducted AWS Core portion cover?",
        answer:
          "It covers four dedicated tracks: IAM, Compute & Storage; AWS Networking (VPC, Transit Gateway, PrivateLink, Direct Connect); AWS Databases (RDS, Aurora, DynamoDB, ElastiCache); and Serverless & Application Integration (Lambda, API Gateway, SQS, SNS, Step Functions).",
      },
      {
        question: "Are DevOps tools like Docker, Kubernetes, and Terraform included?",
        answer:
          "Yes, the program includes Git/GitHub, Jenkins, GitHub Actions, Docker, Kubernetes, Amazon EKS, Helm, Terraform, Ansible, Prometheus, Grafana, and Amazon Bedrock.",
      },
      {
        question: "Is this suitable for beginners to cloud computing?",
        answer:
          "Yes. It starts with Cloud Computing Fundamentals, Linux Administration, and Networking before advancing into AWS Core, Multi-Cloud, and DevOps.",
      },
    ],
  },

  "advanced-certification-in-agentic-ai-intelligent-automation": {
    slug: "advanced-certification-in-agentic-ai-intelligent-automation",
    title: "Advanced Certification in Agentic AI & Intelligent Automation",
    eyebrow: "COURSES OFFERED AT MINDLYFT AI BY C-DAC",
    metaTitle:
      "Advanced Certification in Agentic AI & Intelligent Automation | MindLyft AI x C-DAC",
    metaDescription:
      "Integrated 120-hour programme taking learners from Python, AI & LLM Foundations (80h) to Agentic AI, LangGraph, n8n & MCP Intelligent Automation (40h).",
    description:
      "An integrated 120-hour programme taking learners from Python programming and data handling to Generative AI, Large Language Models (LLMs), Agentic AI and Intelligent Automation using LangChain, LangGraph, n8n workflows and MCP integrations.",
    certificateBadge: "MindLyft AI x C-DAC Certification",
    heroBadge: "120-Hour Integrated Programme • 80h Foundation + 40h Agentic AI",
    hidePartnerLogos: false,
    pills: [
      "120 Hours Total",
      "17 Detailed Modules",
      "LangGraph, n8n & MCP",
      "Assessed Capstone",
    ],
    primaryCtaLabel: "Book a Free Demo",
    secondaryCtaLabel: "Download Syllabus",
    heroNote:
      "80 hours of Python, AI & LLM Foundations followed by 40 hours of Agentic AI & Intelligent Automation.",
    stats: [
      { value: "120 Hours", label: "80h Foundation + 40h Advanced" },
      { value: "17 Modules", label: "Hands-on Labs & Deliverables" },
      { value: "₹55,000 + GST", label: "Structured Program Fee" },
      { value: "Akurdi, Pune", label: "Classroom & Hybrid Labs" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekday & Weekend Batches",
        time: "Dates to Be Announced",
        duration: "120 Hours (Phase 1: 80h + Phase 2: 40h)",
        trainer: "MindLyft AI & C-DAC AI Faculty",
      },
      placementSupport: {
        assistance:
          "Portfolio review of your LangGraph, n8n, and MCP capstone applications plus mock AI engineering interviews.",
        commitment:
          "Structured career readiness coaching for GenAI, Agentic AI, and Automation Engineer roles.",
        note: "Placement support is provided to learners completing both foundation exercises and the assessed capstone project.",
      },
      highlights: [
        "Phase 1 (80h): Python, NumPy, Pandas, Statistics, ML, Deep Learning, NLP, LLMs & APIs",
        "Phase 2 (40h): Generative AI, Prompt Engineering, LLM APIs & Tool-Calling Agents",
        "Build LLM applications with LangChain chains, LCEL, memory & output parsers",
        "Design stateful multi-step workflows with LangGraph conditional routing & cycles",
        "Automate business workflows with n8n triggers, LLM integrations & data pipelines",
        "Connect Multi-Agent Systems via Model Context Protocol (MCP) servers & tools",
        "Deploy an AI-Powered Intelligent Automation Assistant with FastAPI",
        "17 module deliverables including assessed capstone project & presentation",
      ],
      targetAudience: [
        "Students & Engineering Graduates",
        "Software & Python Developers",
        "Automation & AI Engineers",
        "Working Professionals Upskilling in GenAI",
      ],
      toolsCategories: [
        {
          title: "Python, Data & ML Foundations",
          items: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn", "TensorFlow/PyTorch"],
        },
        {
          title: "LLMs & Prompt Engineering",
          items: ["OpenAI APIs", "ChatGPT", "Gemini", "Claude", "Zero/Few-Shot", "ReAct"],
        },
        {
          title: "Agentic AI & Automation",
          items: ["LangChain", "LangGraph", "n8n Workflows", "MCP (Model Context Protocol)"],
        },
        {
          title: "APIs & Deployment",
          items: ["FastAPI", "REST APIs", "JSON", "SQL", "Git & GitHub"],
        },
      ],
      recommendedPlatforms: [
        "VS Code",
        "Jupyter Notebook",
        "Google Colab",
        "GitHub",
        "n8n",
        "OpenAI / Gemini APIs",
      ],
      teachingMethodology: [
        "80-Hour Foundation Coding Labs",
        "40-Hour Agentic AI Specialization",
        "17 Structured Module Deliverables",
        "Tool-Calling & ReAct Agent Builds",
        "LangGraph Conditional Routing Labs",
        "n8n + LLM Workflow Automation",
        "MCP Server & Multi-Agent Integration",
        "Assessed Capstone & Presentation",
      ],
    },
    outcomesHeading: "From Python & LLMs to",
    outcomesHighlight: "Agentic AI & Automation",
    outcomesSubtext:
      "A 120-hour two-phase syllabus moving from Python, ML, NLP and Transformer foundations to LangChain, LangGraph, n8n and MCP-powered multi-agent systems.",
    outcomes: [
      "Master Python, NumPy, Pandas, statistics, ML, deep learning essentials and NLP pipelines",
      "Understand Generative AI, Transformers, embeddings, semantic search, fine-tuning and grounding",
      "Build API-connected Python chatbots and structured content generators using OpenAI-compatible LLM APIs",
      "Design tool-calling agents using the ReAct framework and LangChain LCEL architectures",
      "Build stateful agent workflows with LangGraph nodes, edges, conditional routing and human-in-the-loop",
      "Automate real-world email and data workflows using n8n connected to LLMs",
      "Implement supervisor-worker multi-agent systems and Model Context Protocol (MCP) tool servers",
      "Deploy a production-ready AI-Powered Intelligent Automation Assistant via FastAPI",
    ],
    syllabusSubtitle:
      "17 Modules Across Phase 1 (80 Hours) & Phase 2 (40 Hours)",
    syllabusModules: [
      {
        id: "cdac-mod-15",
        number: "01",
        title: "Phase 1: Python, NumPy, Pandas & AI Math (Modules 1-3 • 30h)",
        lessonsLabel: "30 Hours",
        description: "Phase 1: Python, NumPy, Pandas & AI Math (Modules 1-3 • 30h) (30 Hours)",
        units: [
          "Python programming, functions, modules, CSV/JSON & OOP",
          "NumPy arrays, broadcasting, Pandas Series/DataFrames & Matplotlib",
          "Descriptive statistics, probability, Bayes' theorem, vectors & matrices",
        ],
      },
      {
        id: "cdac-mod-16",
        number: "02",
        title: "Phase 1: ML, Deep Learning & NLP (Modules 4-6 • 30h)",
        lessonsLabel: "30 Hours",
        description: "Phase 1: ML, Deep Learning & NLP (Modules 4-6 • 30h) (30 Hours)",
        units: [
          "Linear/logistic regression, decision trees, K-means & evaluation metrics",
          "Neural networks, backpropagation, TensorFlow/Keras & PyTorch basics",
          "Tokenisation, TF-IDF, sentiment analysis, NER & word embeddings",
        ],
      },
      {
        id: "cdac-mod-17",
        number: "03",
        title: "Phase 1: GenAI Foundations & API Readiness (Modules 7-8 • 20h)",
        lessonsLabel: "20 Hours",
        description: "Phase 1: GenAI Foundations & API Readiness (Modules 7-8 • 20h) (20 Hours)",
        units: [
          "Tokens, attention, transformers, semantic search, hallucinations & grounding",
          "HTTP/REST, JSON, calling APIs with Python, basic SQL & Git/GitHub",
        ],
      },
      {
        id: "cdac-mod-18",
        number: "04",
        title: "Phase 2: GenAI, Prompting & LLM APIs (Modules 9-11 • 11h)",
        lessonsLabel: "11 Hours",
        description: "Phase 2: GenAI, Prompting & LLM APIs (Modules 9-11 • 11h) (11 Hours)",
        units: [
          "Generative AI overview across ChatGPT, Gemini and Claude",
          "Zero-shot, few-shot, Chain-of-Thought & structured output generation",
          "OpenAI-compatible Python APIs, system/user messages & error handling",
        ],
      },
      {
        id: "cdac-mod-19",
        number: "05",
        title: "Phase 2: Agentic AI, LangChain & LangGraph (Modules 12-14 • 15h)",
        lessonsLabel: "15 Hours",
        description: "Phase 2: Agentic AI, LangChain & LangGraph (Modules 12-14 • 15h) (15 Hours)",
        units: [
          "Agentic AI architecture, reasoning, planning & ReAct tool-calling",
          "LangChain models, prompts, output parsers, LCEL & conversation memory",
          "LangGraph nodes, edges, state, conditional routing & human-in-the-loop",
        ],
      },
      {
        id: "cdac-mod-20",
        number: "06",
        title: "Phase 2: n8n, Multi-Agent MCP & Capstone (Modules 15-17 • 14h)",
        lessonsLabel: "14 Hours",
        description: "Phase 2: n8n, Multi-Agent MCP & Capstone (Modules 15-17 • 14h) (14 Hours)",
        units: [
          "n8n workflows, triggers, actions & automated LLM data/email pipelines",
          "Multi-agent supervisor-worker systems & MCP servers, clients & tools",
          "FastAPI deployment, security, testing & Intelligent Automation Capstone",
        ],
      },
    ],
    phasedCurriculum: [
      {
        phaseTitle: "Phase 1: Foundation Programme: Python, AI & LLM Foundations",
        totalHours: "80 Hours",
        modules: [
          {
            module: "Module 1. Python Programming for AI & Data Science",
            hours: "10",
            coverage:
              "Variables, data types and operators; conditionals and loops; strings, lists, tuples, sets and dictionaries; functions, modules and packages; text, CSV and JSON file handling; exceptions and debugging; object-oriented basics.",
            deliverable:
              "Python practice workbook containing small programs, reusable functions and a file-processing exercise.",
          },
          {
            module: "Module 2. Applied Python, NumPy and Data Handling",
            hours: "10",
            coverage:
              "Packages, pip and virtual environments; NumPy arrays, indexing, broadcasting and matrix operations; Pandas Series and DataFrames; importing, filtering and sorting data; basic Matplotlib charts.",
            deliverable:
              "Python notebook demonstrating array manipulation, vector operations, DataFrame operations and a small data-analysis task.",
          },
          {
            module: "Module 3. Data Analysis, Statistics and Mathematics for AI",
            hours: "10",
            coverage:
              "Data types and data quality; descriptive statistics; probability and Bayes' theorem; vectors, matrices and dot products; derivatives and gradients; sampling, bias and correlation vs causation.",
            deliverable:
              "Mathematics-for-AI exercise set and notebook calculating and visualizing statistical measures.",
          },
          {
            module: "Module 4. Artificial Intelligence and Machine Learning Fundamentals",
            hours: "10",
            coverage:
              "AI domains and AI vs ML vs deep learning; ML workflow; linear regression, logistic regression and decision trees; K-means clustering; overfitting, cross-validation and baselines; accuracy, precision, recall, F1, MAE, MSE and RMSE; scikit-learn model.",
            deliverable:
              "Beginner-level scikit-learn notebook with a trained model, evaluation metrics and short interpretation.",
          },
          {
            module: "Module 5. Deep Learning and Neural Network Essentials",
            hours: "10",
            coverage:
              "Neurons, layers, weights and activation functions; forward propagation; loss, gradient descent and backpropagation; epochs, batch size and learning rate; TensorFlow/Keras or PyTorch basics; CNN and sequence-model overview; beginner network exercise.",
            deliverable:
              "Guided neural-network exercise with a short explanation of architecture, training process and results.",
          },
          {
            module: "Module 6. Natural Language Processing and Text Intelligence",
            hours: "10",
            coverage:
              "NLP tasks and pipeline; text cleaning, tokenisation and sentence segmentation; stop words, stemming, lemmatisation and n-grams; Bag of Words and TF-IDF; text classification, sentiment analysis and NER; word embeddings and similarity; simple NLP baseline.",
            deliverable:
              "Text-processing notebook with a prepared dataset and a basic NLP task or baseline.",
          },
          {
            module: "Module 7. Generative AI, LLM and Transformer Foundations",
            hours: "10",
            coverage:
              "Traditional, predictive and Generative AI; tokens, context windows and next-token prediction; attention and transformer architecture; embeddings and semantic search; pre-training, fine-tuning and instruction tuning; hallucinations and grounding; prompting basics; ChatGPT, Gemini and Claude.",
            deliverable:
              "LLM concept worksheet and prompt exercise set demonstrating structured instructions and output constraints.",
          },
          {
            module: "Module 8. APIs, Developer Workflow and AI Application Readiness",
            hours: "10",
            coverage:
              "HTTP, REST and status codes; JSON; calling APIs with Python requests and error handling; API keys and environment variables; relational databases and basic SQL; Git and GitHub; testing and debugging; privacy, security and human oversight.",
            deliverable:
              "Foundation application exercise: a small Python program that consumes an API, processes JSON and documents its setup.",
          },
        ],
      },
      {
        phaseTitle:
          "Phase 2: Advanced Certification: Agentic AI & Intelligent Automation with Generative AI",
        totalHours: "40 Hours",
        summary:
          "Trainer-led programme: 80 hours of foundation modules followed by a 40-hour advanced certification, with guided practical sessions, assignments and hands-on activities.",
        modules: [
          {
            module: "Module 9. Introduction to Generative AI",
            hours: "3",
            coverage:
              "AI vs Generative AI and applications; Large Language Models and how they work; overview of ChatGPT, Gemini, Claude and other AI tools.",
            deliverable: "Generative AI tool comparison notes.",
          },
          {
            module: "Module 10. Prompt Engineering & LLM Fundamentals",
            hours: "4",
            coverage:
              "Zero-shot, few-shot, role-based and contextual prompting; Chain-of-Thought prompting; structured output generation; LLM hallucinations and limitations.",
            deliverable: "Prompt engineering exercise set for real-world tasks.",
          },
          {
            module: "Module 11. Working with LLM APIs",
            hours: "4",
            coverage:
              "APIs, API keys and authentication; OpenAI-compatible APIs with Python; system and user messages; temperature and token parameters; handling API errors.",
            deliverable:
              "Python AI chatbot and AI content generator (emails, summaries, structured content).",
          },
          {
            module: "Module 12. Introduction to Agentic AI",
            hours: "5",
            coverage:
              "Agentic AI; assistants vs agents; agent characteristics and architecture; reasoning, planning and task execution; tool and function calling; ReAct framework; real-world applications.",
            deliverable: "Tool-calling AI agent.",
          },
          {
            module: "Module 13. Building AI Applications Using LangChain",
            hours: "5",
            coverage:
              "LangChain architecture; models, prompts, templates and output parsers; chains and LCEL; memory and conversation history; tools; building a basic LLM application.",
            deliverable: "LangChain LLM-powered application.",
          },
          {
            module: "Module 14. AI Agent Development & LangGraph",
            hours: "5",
            coverage:
              "Agent workflows and tool-using agents; LangGraph nodes, edges and state; conditional routing, cycles and loops; human-in-the-loop; building a simple agent workflow.",
            deliverable: "LangGraph agent workflow with conditional routing.",
          },
          {
            module: "Module 15. Intelligent Workflow Automation",
            hours: "5",
            coverage:
              "Traditional vs AI-powered automation; n8n workflows, triggers and actions; API integration; connecting LLMs to workflows; automated email and data-processing workflows.",
            deliverable: "n8n automated workflow with LLM integration.",
          },
          {
            module: "Module 16. Multi-Agent Systems & Model Context Protocol (MCP)",
            hours: "5",
            coverage:
              "Single-agent vs multi-agent systems; collaboration and task delegation; supervisor and worker architecture; MCP architecture, servers, clients, tools and resources; connecting agents to external tools.",
            deliverable:
              "AI application connected to an MCP server with tool execution.",
          },
          {
            module: "Module 17. AI Application Deployment & Capstone Project",
            hours: "4",
            coverage:
              "FastAPI endpoints; integrating agents with backend applications; environment variables and API key security; testing, debugging and deployment basics; capstone development and demonstration.",
            deliverable:
              "Capstone: AI-Powered Intelligent Automation Assistant.",
          },
        ],
      },
    ],
    feeAmount: "₹55,000 + GST",
    feeNote: "Integrated 120-hour certification (80h Foundation + 40h Agentic AI)",
    feeDetails: [
      { label: "Total Fee", value: "₹55,000 + GST" },
      { label: "Format", value: "Offline (Akurdi, Pune) & Hybrid" },
      { label: "Duration", value: "120 Hours (17 Modules)" },
      { label: "Structure", value: "80h Foundation + 40h Agentic AI & Automation" },
      { label: "Capstone", value: "AI-Powered Intelligent Automation Assistant" },
    ],
    whyMindLyft: CDAC_WHY_MINDLYFT,
    instructor: {
      name: "Dr. Pallavi Bangare",
      bio: "PhD in AI & Intelligent Systems with hands-on leadership in LLM engineering, LangGraph multi-agent systems, and enterprise workflow automation.",
      teachingBadge: "MindLyft AI & C-DAC Faculty",
      enquiryTitle: "Enquire About Agentic AI & Intelligent Automation",
      enquiryDescription:
        "Speak with our academic counsellor about the 120-hour syllabus, module deliverables, and upcoming cohort dates.",
    },
    careerRolesTitle: "Career Roles After Completion",
    careerRoles: [
      "Agentic AI Developer",
      "Generative AI Engineer",
      "AI Workflow Automation Engineer",
      "LLM Application Developer",
      "LangGraph / MCP Systems Builder",
      "AI Solutions Engineer",
    ],
    faqs: [
      {
        question: "How is the 120-hour programme divided?",
        answer:
          "Phase 1 covers 80 hours of Python, Data Handling, Statistics, ML, Deep Learning, NLP, LLM Foundations, and APIs across 8 modules. Phase 2 covers 40 hours of Generative AI, Prompting, LLM APIs, LangChain, LangGraph, n8n, MCP, and FastAPI deployment across 9 modules.",
      },
      {
        question: "Do we build real n8n and MCP projects?",
        answer:
          "Yes. Module 15 delivers an n8n automated workflow with LLM integration, Module 16 delivers an AI application connected to an MCP server with tool execution, and Module 17 delivers an AI-Powered Intelligent Automation Assistant capstone.",
      },
    ],
  },

  "advanced-certification-in-deep-learning-neural-network-applications": {
    slug: "advanced-certification-in-deep-learning-neural-network-applications",
    title: "Advanced Certification in Deep Learning & Neural Network Applications",
    eyebrow: "COURSES OFFERED AT MINDLYFT AI BY C-DAC",
    metaTitle:
      "Advanced Certification in Deep Learning & Neural Network Applications | MindLyft AI x C-DAC",
    metaDescription:
      "Integrated 120-hour programme covering AI & ML Foundations (80h) and Deep Learning, CNNs, RNN/LSTM/GRU & Model Deployment (40h).",
    description:
      "An integrated 120-hour programme taking learners from Python and the mathematics of machine learning (80 hours) to practical deep learning, CNNs for computer vision, RNN/LSTM/GRU sequence models, and API deployment (40 hours).",
    certificateBadge: "MindLyft AI x C-DAC Certification",
    heroBadge: "120-Hour Integrated Programme • 80h ML + 40h Deep Learning",
    hidePartnerLogos: false,
    pills: [
      "120 Hours Total",
      "13 Detailed Modules",
      "CNN, LSTM & GRU",
      "2 Assessed Capstones",
    ],
    primaryCtaLabel: "Book a Free Demo",
    secondaryCtaLabel: "Download Syllabus",
    heroNote:
      "80 hours of AI & Machine Learning Foundations followed by 40 hours of Deep Learning & Neural Network Applications.",
    stats: [
      { value: "120 Hours", label: "80h Foundation + 40h Deep Learning" },
      { value: "13 Modules", label: "11 Core + 2 Capstones" },
      { value: "₹55,000 + GST", label: "Structured Program Fee" },
      { value: "Akurdi, Pune", label: "Classroom & Hybrid Labs" },
    ],
    brochure: {
      upcomingBatch: {
        startDate: "Dates to Be Announced",
        days: "Weekday & Weekend Batches",
        time: "Dates to Be Announced",
        duration: "120 Hours (Phase 1: 80h + Phase 2: 40h)",
        trainer: "MindLyft AI & C-DAC Deep Learning Faculty",
      },
      placementSupport: {
        assistance:
          "Detailed review of your Foundation ML Capstone and Advanced Deep Learning Capstone with mock interviews.",
        commitment:
          "Career readiness support for Machine Learning, Computer Vision, and Deep Learning Engineer positions.",
        note: "Placement assistance is available to learners completing both assessed capstone projects.",
      },
      highlights: [
        "Phase 1 (80h): Python, NumPy, Pandas, ML Math, EDA, Supervised & Unsupervised ML",
        "Foundation Capstone: End-to-end scikit-learn workflow, joblib saving & presentation",
        "Phase 2 (40h): Perceptrons, MLP, Backpropagation, Optimizers (SGD, Adam) & Regularization",
        "Computer Vision with CNNs: Convolution, pooling, augmentation & transfer learning",
        "Sequence Modeling: RNN, LSTM & GRU for time-series forecasting & text classification",
        "Model Deployment: Experiment tracking, lightweight API inference & responsible AI",
        "13 module deliverables with guided coding exercises & model evaluation reports",
        "Two assessed capstones: Foundation ML Capstone & Advanced Deep Learning Capstone",
      ],
      targetAudience: [
        "BE / BTech & CS/IT Graduates",
        "Aspiring ML & Deep Learning Engineers",
        "Data Scientists Deepening Neural Skills",
        "Researchers & Technical Professionals",
      ],
      toolsCategories: [
        {
          title: "Python & Classical ML",
          items: ["Python", "NumPy", "Pandas", "Matplotlib", "Seikit-learn", "Joblib"],
        },
        {
          title: "Deep Learning Architectures",
          items: ["MLP", "CNN", "Transfer Learning", "RNN", "LSTM", "GRU"],
        },
        {
          title: "Optimization & Evaluation",
          items: ["SGD / Adam", "BatchNorm", "Dropout", "F1-Score", "Confusion Matrix", "RMSE"],
        },
        {
          title: "Workflow & Deployment",
          items: ["Jupyter", "VS Code", "Git", "Lightweight APIs", "Experiment Tracking"],
        },
      ],
      recommendedPlatforms: [
        "Jupyter Notebook",
        "VS Code",
        "Google Colab",
        "Git & GitHub",
        "Python 3.x",
      ],
      teachingMethodology: [
        "80-Hour ML Foundation Labs",
        "40-Hour Deep Learning Specialization",
        "Mathematics & Optimization Walkthroughs",
        "CNN Image Classification Labs",
        "LSTM/GRU Sequence Modelling",
        "Model Evaluation & Error Analysis",
        "Lightweight API Deployment",
        "2 Assessed Capstone Projects",
      ],
    },
    outcomesHeading: "From ML Mathematics to",
    outcomesHighlight: "Deep Neural Networks",
    outcomesSubtext:
      "A 120-hour two-phase curriculum progressing from Python, NumPy, Pandas and classical ML to backpropagation, CNNs, RNN/LSTM/GRU and production inference.",
    outcomes: [
      "Write clean Python, NumPy array pipelines and Pandas data cleaning & EDA workflows",
      "Apply linear algebra, derivatives, probability, Bayes' theorem and statistical validation to ML",
      "Train and evaluate supervised & unsupervised scikit-learn models with cross-validation",
      "Build Multi-Layer Perceptrons (MLP) with forward propagation, loss functions and activation layers",
      "Optimize neural networks using backpropagation, SGD, Momentum, RMSprop, Adam, Dropout & BatchNorm",
      "Develop CNN image classification pipelines with data augmentation and transfer learning",
      "Build RNN, LSTM and GRU sequence models for time-series forecasting and text classification",
      "Track experiments, package saved models and deploy inference behind a lightweight API",
    ],
    syllabusSubtitle:
      "13 Modules Across Phase 1 (80 Hours) & Phase 2 (40 Hours)",
    syllabusModules: [
      {
        id: "cdac-mod-21",
        number: "01",
        title: "Phase 1: Python, NumPy & Pandas (Modules 1-3 • 30h)",
        lessonsLabel: "30 Hours",
        description: "Phase 1: Python, NumPy & Pandas (Modules 1-3 • 30h) (30 Hours)",
        units: [
          "Variables, loops, data structures, functions, file handling & OOP",
          "NumPy ndarray, broadcasting, vector math & synthetic data",
          "Pandas Series/DataFrame, missing values, duplicates, groupby & EDA",
        ],
      },
      {
        id: "cdac-mod-22",
        number: "02",
        title: "Phase 1: ML Math, EDA & Data Prep (Modules 4-5 • 20h)",
        lessonsLabel: "20 Hours",
        description: "Phase 1: ML Math, EDA & Data Prep (Modules 4-5 • 20h) (20 Hours)",
        units: [
          "Derivatives, gradients, Bayes' theorem, sampling & correlation vs causation",
          "Matplotlib/Seaborn plots, encoding, scaling, train/test split & leakage prevention",
        ],
      },
      {
        id: "cdac-mod-23",
        number: "03",
        title: "Phase 1: Supervised, Unsupervised ML & Capstone (Modules 6-8 • 30h)",
        lessonsLabel: "30 Hours",
        description: "Phase 1: Supervised, Unsupervised ML & Capstone (Modules 6-8 • 30h) (30 Hours)",
        units: [
          "Linear/logistic regression, KNN, decision trees, K-means & PCA",
          "Confusion matrix, precision, recall, F1, cross-validation & tuning",
          "Git workflow, joblib model saving & Foundation ML Capstone",
        ],
      },
      {
        id: "cdac-mod-24",
        number: "04",
        title: "Phase 2: Deep Learning Foundations & Training (Modules 9-10 • 16h)",
        lessonsLabel: "16 Hours",
        description: "Phase 2: Deep Learning Foundations & Training (Modules 9-10 • 16h) (16 Hours)",
        units: [
          "Perceptron, MLP, forward propagation, Sigmoid/Tanh/ReLU/Softmax & loss functions",
          "Backpropagation, SGD/Momentum/RMSprop/Adam, Dropout, L1/L2 & BatchNorm",
        ],
      },
      {
        id: "cdac-mod-25",
        number: "05",
        title: "Phase 2: CNN Computer Vision & Sequence Models (Modules 11-12 • 16h)",
        lessonsLabel: "16 Hours",
        description: "Phase 2: CNN Computer Vision & Sequence Models (Modules 11-12 • 16h) (16 Hours)",
        units: [
          "Convolution, filters, pooling, CNNs, augmentation & transfer learning",
          "Time-series windowing, vanishing gradients, RNN, LSTM & GRU forecasting/text",
        ],
      },
      {
        id: "cdac-mod-26",
        number: "06",
        title: "Phase 2: Applied Deep Learning & Deployment Capstone (Module 13 • 8h)",
        lessonsLabel: "8 Hours",
        description: "Phase 2: Applied Deep Learning & Deployment Capstone (Module 13 • 8h) (8 Hours)",
        units: [
          "Architecture selection, experiment tracking, model saving & lightweight API deployment",
          "Bias, privacy, responsible AI & final Deep Learning Capstone presentation",
        ],
      },
    ],
    phasedCurriculum: [
      {
        phaseTitle: "Phase 1: Foundation Programme: AI & Machine Learning Foundations",
        totalHours: "80 Hours",
        modules: [
          {
            module: "Module 1. Python Programming for AI & Data Science",
            hours: "10",
            coverage:
              "Variables, data types and operators; conditionals and loops; strings, lists, tuples, sets and dictionaries; functions, modules and packages; file handling and exceptions; object-oriented basics.",
            deliverable:
              "Python practice workbook containing small programs, reusable functions and a file-processing exercise.",
          },
          {
            module: "Module 2. Numerical Computing with NumPy",
            hours: "10",
            coverage:
              "Lists vs arrays; ndarray creation, shape, indexing and slicing; vectorization, broadcasting and aggregation; vectors, matrices and dot product; reshaping, sorting and filtering; random sampling and synthetic data.",
            deliverable:
              "NumPy notebook demonstrating array manipulation, vector operations and a small numerical analysis task.",
          },
          {
            module: "Module 3. Data Handling and Analysis with Pandas",
            hours: "10",
            coverage:
              "Series and DataFrame; importing CSV/Excel data; loc, iloc and filtering; cleaning missing values, duplicates and outliers; grouping, aggregation and merging; exploratory analysis and analysis-ready data.",
            deliverable:
              "Cleaned dataset with a short exploratory data analysis report and reproducible notebook.",
          },
          {
            module: "Module 4. Mathematics and Statistics for Machine Learning",
            hours: "10",
            coverage:
              "Functions, exponents and logarithms; vectors, matrices and dot products; derivatives and gradients; descriptive statistics; probability, Bayes' theorem and distributions; sampling, bias and correlation vs causation.",
            deliverable:
              "Mathematics-for-ML exercise set and a notebook calculating and visualizing statistical measures.",
          },
          {
            module: "Module 5. Data Visualization, EDA and Data Preparation",
            hours: "10",
            coverage:
              "Chart selection and misleading visuals; Matplotlib and Seaborn plots; univariate and bivariate analysis; missing values, encoding and scaling; train/validation/test split and data leakage; feature engineering and preprocessing pipelines.",
            deliverable:
              "EDA and preprocessing notebook with visualizations and a documented, model-ready dataset.",
          },
          {
            module: "Module 6. Machine Learning Fundamentals and Supervised Learning",
            hours: "10",
            coverage:
              "AI vs ML vs deep learning; supervised, unsupervised and reinforcement learning; ML workflow and baselines; linear and logistic regression; k-nearest neighbors and decision trees; scikit-learn implementation.",
            deliverable:
              "Two beginner-level scikit-learn notebooks: one regression task and one classification task.",
          },
          {
            module: "Module 7. Unsupervised Learning, Evaluation and Model Improvement",
            hours: "10",
            coverage:
              "K-means clustering and PCA; MAE, MSE, RMSE and R-squared; confusion matrix, precision, recall, F1-score and class imbalance; overfitting, cross-validation and introductory hyperparameter tuning.",
            deliverable:
              "Model evaluation report comparing baseline models and explaining the selected metrics.",
          },
          {
            module: "Module 8. AI Development Tools, ML Workflow and Foundation Capstone",
            hours: "10",
            coverage:
              "Python environment, Jupyter and VS Code; project organization and Git basics; end-to-end ML workflow; saving models with joblib and inference; privacy, bias and documentation; capstone build and presentation.",
            deliverable:
              "Foundation capstone: documented notebook/code, saved model, evaluation summary and short presentation.",
          },
        ],
      },
      {
        phaseTitle:
          "Phase 2: Advanced Specialization: Deep Learning & Neural Network Applications",
        totalHours: "40 Hours",
        summary:
          "Trainer-led programme: 80 hours of foundation modules followed by a 40-hour advanced specialization, with guided practical sessions, assignments and two assessed capstone projects.",
        modules: [
          {
            module: "Module 9. Deep Learning Foundations & Neural Network Fundamentals",
            hours: "8",
            coverage:
              "AI, ML and deep learning overview; perceptron and multilayer perceptron; layers and forward propagation; activation functions (Sigmoid, Tanh, ReLU, Softmax); loss functions; data splits; building a basic neural network.",
            deliverable:
              "Working neural network notebook for a basic classification problem.",
          },
          {
            module: "Module 10. Training Neural Networks & Model Optimization",
            hours: "8",
            coverage:
              "Backpropagation and the chain rule; gradient descent and optimizers (SGD, Momentum, RMSprop, Adam); learning rate and batch size; weight initialization; overfitting, dropout, L1/L2 and batch normalization; learning curves and checkpointing.",
            deliverable:
              "Trained and optimized neural network with an evaluation report.",
          },
          {
            module: "Module 11. Convolutional Neural Networks (CNN) & Computer Vision",
            hours: "8",
            coverage:
              "Image representation and preprocessing; convolution, filters, stride, padding and pooling; CNN architecture; data augmentation; transfer learning; image classification with confusion matrix, precision, recall and F1-score.",
            deliverable:
              "CNN-based image classification project with performance metrics.",
          },
          {
            module: "Module 12. Sequence Models: RNN, LSTM & GRU",
            hours: "8",
            coverage:
              "Time-series data and windowing; RNN architecture and hidden states; vanishing and exploding gradients; LSTM and GRU; sequence-to-one and sequence-to-sequence tasks; forecasting or text classification.",
            deliverable:
              "Sequence-model notebook for time-series forecasting or text classification.",
          },
          {
            module: "Module 13. Applied Deep Learning, Model Deployment & Capstone",
            hours: "8",
            coverage:
              "Choosing suitable architectures; end-to-end workflow and experiment tracking; saving models and inference; deployment with a lightweight API; limitations, bias, privacy and responsible AI; capstone implementation and presentation.",
            deliverable:
              "Completed capstone project, source notebook/code and project presentation.",
          },
        ],
      },
    ],
    feeAmount: "₹55,000 + GST",
    feeNote: "Integrated 120-hour certification (80h ML + 40h Deep Learning)",
    feeDetails: [
      { label: "Total Fee", value: "₹55,000 + GST" },
      { label: "Format", value: "Offline (Akurdi, Pune) & Hybrid" },
      { label: "Duration", value: "120 Hours (13 Modules)" },
      { label: "Structure", value: "80h Foundation ML + 40h Deep Learning" },
      { label: "Capstones", value: "Foundation Capstone + Assessed Advanced Capstone" },
    ],
    whyMindLyft: CDAC_WHY_MINDLYFT,
    instructor: {
      name: "Dr. Pallavi Bangare",
      bio: "PhD in AI & Machine Learning mentoring learners from mathematical foundations through CNNs, sequence models, and production deep learning deployments.",
      teachingBadge: "MindLyft AI & C-DAC Faculty",
      enquiryTitle: "Enquire About Deep Learning & Neural Networks",
      enquiryDescription:
        "Connect with our admissions counsellor for batch schedules, prerequisite guidance, and fee details.",
    },
    careerRolesTitle: "Career Roles After Completion",
    careerRoles: [
      "Deep Learning Engineer",
      "Computer Vision Engineer",
      "Machine Learning Engineer",
      "NLP & Sequence Modelling Engineer",
      "AI Research Associate",
      "Applied AI Developer",
    ],
    faqs: [
      {
        question: "What are the two phases in this 120-hour Deep Learning program?",
        answer:
          "Phase 1 (80 hours) covers Python, NumPy, Pandas, ML Mathematics, EDA, Supervised/Unsupervised ML, and a Foundation Capstone. Phase 2 (40 hours) covers Neural Network Fundamentals, Optimization, CNNs for Computer Vision, RNN/LSTM/GRU Sequence Models, and API Deployment.",
      },
      {
        question: "How many capstone projects are included?",
        answer:
          "You complete two assessed capstone projects: a Foundation ML Capstone in Module 8 and an Advanced Deep Learning Capstone in Module 13.",
      },
    ],
  },
};
