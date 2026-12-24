export type WorkshopMode = "Online" | "Offline";

export interface WorkshopSummary {
  slug: string;
  title: string;
  mode: WorkshopMode;
  category: string;
  date: string;
  time: string;
  duration: string;
  durationHours: number;
  language: string;
  fee: string;
  instructor: string;
  instructorInitials: string;
  description: string;
  image: string;
  hasDetailPage: boolean;
}

export interface WorkshopLabLayer {
  key: string;
  label: string;
  chip: string;
  text: string;
}

export interface WorkshopDetailData extends WorkshopSummary {
  heroTitleStart: string;
  heroTitleHighlight: string;
  marqueeItems: string[];
  marqueeSubItems: string[];
  bannerNotice: string;
  venueName: string;
  venueAddress: string;
  venueMapsUrl: string;
  whatsappHref: string;
  terminalTitle: string;
  terminalLines: { label: string; text: string }[];
  instructorBio: string;
  labEyebrow: string;
  labTitleLine1: string;
  labTitleLine2: string;
  labSubtitle: string;
  labBaseLabel: string;
  labBaseText: string;
  labLayers: WorkshopLabLayer[];
  labOutputs: [string, string, string, string];
  labLabels: [string, string, string, string];
  relatedSlugs: [string, string, string];
}

const ALL_WORKSHOPS: WorkshopSummary[] = [
  {
    slug: "agentic-ai-llms-and-generative-ai-systems-program",
    title: "Agentic AI, LLMs and Generative AI Systems Program",
    mode: "Online",
    category: "AGENTIC AI",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "2h",
    durationHours: 2,
    language: "English",
    fee: "Free",
    instructor: "Dr. Pallavi Bangare",
    instructorInitials: "PB",
    description:
      "An introduction to Generative AI, LLMs, RAG, and Agentic AI systems for practical workplace and engineering applications.",
    image: "/images/workshop-1.jpg",
    hasDetailPage: true,
  },
  {
    slug: "data-science-with-ai",
    title: "Data Science with AI",
    mode: "Offline",
    category: "DATA SCIENCE",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Dr. Pallavi Bangare",
    instructorInitials: "PB",
    description:
      "Turn raw data into insights, predictive ML models, and deployed AI-powered solutions.",
    image: "/images/workshop-4.jpg",
    hasDetailPage: true,
  },
  {
    slug: "cloud-computing-with-ai",
    title: "Cloud Computing with AI",
    mode: "Online",
    category: "CLOUD & DEVOPS",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "2h",
    durationHours: 2,
    language: "English",
    fee: "Free",
    instructor: "Mahesh Panhale",
    instructorInitials: "MP",
    description:
      "Hands-on introduction to AWS cloud architecture, containers, Kubernetes, CI/CD, and GenAI workflows on cloud.",
    image: "/images/workshop-3.jpg",
    hasDetailPage: true,
  },
  {
    slug: "generative-and-agentic-ai",
    title: "Generative and Agentic AI",
    mode: "Online",
    category: "AGENTIC AI",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "2h",
    durationHours: 2,
    language: "English",
    fee: "Free",
    instructor: "Dr. Pallavi Bangare",
    instructorInitials: "PB",
    description:
      "An introduction to generative AI tools and techniques for productivity, creativity and workplace use.",
    image: "/images/workshop-1.jpg",
    hasDetailPage: true,
  },
  {
    slug: "data-analytics-with-ai",
    title: "Data Analytics with AI",
    mode: "Online",
    category: "DATA ANALYTICS",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "2h",
    durationHours: 2,
    language: "English",
    fee: "Free",
    instructor: "Mr. Dipak Ghule",
    instructorInitials: "DG",
    description:
      "Practical experience in data analytics to solve real-world business problems.",
    image: "/images/workshop-2.jpg",
    hasDetailPage: true,
  },
  {
    slug: "python-using-ai-3",
    title: "Python Using AI",
    mode: "Offline",
    category: "PYTHON",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Mahesh Panhale",
    instructorInitials: "MP",
    description:
      "Write Python that lets language models reason, remember and call APIs, then build multi-agent workflows.",
    image: "/images/workshop-3.jpg",
    hasDetailPage: true,
  },
  {
    slug: "data-science-with-machine-learning-2",
    title: "Data Science with Machine Learning",
    mode: "Offline",
    category: "DATA SCIENCE",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Dr. Pallavi Bangare",
    instructorInitials: "PB",
    description:
      "Turn raw data into insights, predictions and real-world solutions.",
    image: "/images/workshop-4.jpg",
    hasDetailPage: true,
  },
  {
    slug: "prompt-engineering-4",
    title: "Prompt Engineering",
    mode: "Offline",
    category: "PROMPT",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Vishal Dahibhate",
    instructorInitials: "VD",
    description:
      "Master prompt engineering for precise, creative, high-quality AI output.",
    image: "/images/workshop-5.jpg",
    hasDetailPage: true,
  },
  {
    slug: "data-science-career-accelerator-5",
    title: "Data Science Career Accelerator",
    mode: "Offline",
    category: "CAREER",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Dipak Ghule",
    instructorInitials: "DG",
    description:
      "A faster transition into data analyst and data science roles, with career guidance.",
    image: "/images/workshop-6.webp",
    hasDetailPage: true,
  },
  {
    slug: "smart-ai-systems-using-llm-rag",
    title: "Smart AI Systems using LLM + RAG",
    mode: "Offline",
    category: "LLM + RAG",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Mahesh Panhale",
    instructorInitials: "MP",
    description:
      "Build a basic RAG pipeline over your own data sources.",
    image: "/images/workshop-7.jpg",
    hasDetailPage: true,
  },
  {
    slug: "next-gen-ai-neural-networks-applications",
    title: "Next-Gen AI: Neural Networks & Applications",
    mode: "Offline",
    category: "NEURAL NETWORKS",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Dr. Pallavi Bangare",
    instructorInitials: "PB",
    description:
      "Core neural network concepts, and how to design and train a basic network.",
    image: "/images/workshop-8.jpg",
    hasDetailPage: true,
  },
  {
    slug: "data-analysis-with-power-bi-tableau",
    title: "Data Analysis With Power BI & Tableau",
    mode: "Offline",
    category: "BI & ANALYTICS",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Dipak Ghule",
    instructorInitials: "DG",
    description: "Data analysis fundamentals and interactive dashboards.",
    image: "/images/lab-1.webp",
    hasDetailPage: true,
  },
  {
    slug: "ai-for-everyone",
    title: "AI for Everyone",
    mode: "Offline",
    category: "AI FOUNDATIONS",
    date: "Dates to Be Announced",
    time: "Dates to Be Announced",
    duration: "3h",
    durationHours: 3,
    language: "English",
    fee: "Free",
    instructor: "Vishal Dahibhate",
    instructorInitials: "VD",
    description:
      "AI in the simplest practical way, and how generative tools are changing work and daily life.",
    image: "/images/lab-2.jpg",
    hasDetailPage: true,
  },
];

const FEATURED_WORKSHOP_SLUGS = new Set([
  "agentic-ai-llms-and-generative-ai-systems-program",
  "data-analytics-with-ai",
  "data-science-with-ai",
  "cloud-computing-with-ai",
]);

export const WORKSHOPS_LIST: WorkshopSummary[] = ALL_WORKSHOPS.filter((w) =>
  FEATURED_WORKSHOP_SLUGS.has(w.slug)
);

const bySlug = (slug: string) =>
  ALL_WORKSHOPS.find((w) => w.slug === slug)!;

export const WORKSHOP_DETAILS: Record<string, WorkshopDetailData> = {
  "prompt-engineering-4": {
    ...bySlug("prompt-engineering-4"),
    heroTitleStart: "Prompt",
    heroTitleHighlight: "Engineering",
    description:
      "Master the art of prompt engineering to unlock the full potential of AI, creating precise, creative and high-quality outputs for real-world applications.",
    marqueeItems: ["Role", "Task", "Context", "Format", "Tone", "Examples"],
    marqueeSubItems: [
      "Precise",
      "Creative",
      "High-Quality",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Prompt%20Engineering%20workshop%20is.",
    terminalTitle: "LIVE PROMPT STRUCTURE",
    terminalLines: [
      { label: "Role", text: "Senior marketing analyst." },
      { label: "Task", text: "Summarise the survey." },
      { label: "Format", text: "5 short bullets." },
    ],
    instructorBio:
      "Leads hands-on sessions at the MindLyft AI Akurdi campus, including this Prompt Engineering workshop and Smart AI Systems using LLM + RAG.",
    labEyebrow: "Prompt lab · try it",
    labTitleLine1: "Build A Better Prompt,",
    labTitleLine2: "One Layer At A Time",
    labSubtitle:
      "Tap the ingredients and watch a vague request turn into a sharp one. This is an illustrative demo of prompt basics, not the workshop agenda.",
    labBaseLabel: "Base",
    labBaseText: "Write about our survey.",
    labLayers: [
      {
        key: "role",
        label: "Role",
        chip: "+ Role",
        text: "Act as a senior marketing analyst.",
      },
      {
        key: "task",
        label: "Task",
        chip: "+ Task",
        text: "Summarise the Q3 survey into 5 key insights.",
      },
      {
        key: "ctx",
        label: "Context",
        chip: "+ Context",
        text: "Audience: busy executives with 2 minutes.",
      },
      {
        key: "fmt",
        label: "Format",
        chip: "+ Format",
        text: "Format: 5 short bullets, then one recommended action.",
      },
      {
        key: "tone",
        label: "Tone",
        chip: "+ Tone",
        text: "Tone: clear and confident, no jargon.",
      },
    ],
    labOutputs: [
      "Our survey had many results. There are various findings about customers and several things we could consider doing next.",
      "Key findings from the survey: customers like the product and some want changes. We should look at improving the service.",
      "1. Delivery speed is the top complaint.\n2. Pricing is seen as fair.\n3. Support praised for friendliness.\n4. New users want better onboarding.\n5. Loyal users ask for more features.",
      "Recommended action: fix delivery speed first.\n\n• Delivery speed: top complaint\n• Pricing: seen as fair\n• Support: praised, keep it\n• Onboarding: needs a guide\n• Features: plan the next release\n\nClear, short and ready to send.",
    ],
    labLabels: ["Vague", "Better", "Good", "Sharp"],
    relatedSlugs: [
      "python-using-ai-3",
      "smart-ai-systems-using-llm-rag",
      "generative-and-agentic-ai",
    ],
  },

  "generative-and-agentic-ai": {
    ...bySlug("generative-and-agentic-ai"),
    heroTitleStart: "Generative &",
    heroTitleHighlight: "Agentic AI",
    description:
      "An introduction to generative AI tools and autonomous agent workflows for productivity, creativity and practical workplace automation.",
    marqueeItems: [
      "Agents",
      "Tool Calling",
      "Memory",
      "Planning",
      "Workflows",
      "Automation",
    ],
    marqueeSubItems: [
      "Live Online",
      "Agentic Systems",
      "Practical",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "Live Online Session",
    venueAddress: "Interactive live cohort hosted by MindLyft AI faculty.",
    venueMapsUrl: "https://www.mindlyftai.com/ai-workshops",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Generative%20and%20Agentic%20AI%20workshop%20is.",
    terminalTitle: "AGENT WORKFLOW TRACE",
    terminalLines: [
      { label: "Goal", text: "Research & draft weekly brief." },
      { label: "Tool", text: "search_docs() -> summarise()" },
      { label: "Verify", text: "Citations checked · Ready." },
    ],
    instructorBio:
      "Academic lead and senior AI mentor at MindLyft AI, guiding learners through Generative AI, Agentic Systems, and production LLM workflows.",
    labEyebrow: "Agent lab · try it",
    labTitleLine1: "Turn A Single Prompt",
    labTitleLine2: "Into An Agent Workflow",
    labSubtitle:
      "Toggle agent capabilities below to see how a static chatbot becomes a reliable multi-step AI assistant.",
    labBaseLabel: "Prompt",
    labBaseText: "Prepare a competitor update for Monday's standup.",
    labLayers: [
      {
        key: "plan",
        label: "Planner",
        chip: "+ Planner",
        text: "Break the goal into 3 verifiable research steps.",
      },
      {
        key: "tools",
        label: "Tools",
        chip: "+ Tool Use",
        text: "Call web_search() and release_notes_api().",
      },
      {
        key: "mem",
        label: "Memory",
        chip: "+ Memory",
        text: "Compare against last week's saved brief.",
      },
      {
        key: "guard",
        label: "Guardrail",
        chip: "+ Guardrail",
        text: "Verify every claim has a source link.",
      },
      {
        key: "out",
        label: "Action",
        chip: "+ Action",
        text: "Format as Slack summary and schedule review.",
      },
    ],
    labOutputs: [
      "Competitors released updates recently. Some features changed and pricing may vary across plans.",
      "Step 1: Found 2 product updates.\nStep 2: Summarised release notes.\nReady for manual review.",
      "• Competitor A launched API v2 (linked).\n• Competitor B adjusted team tier.\n• Diffed against last week's brief.",
      "Weekly Brief Ready:\n• 3 verified updates with source URLs\n• Delta vs last week highlighted\n• Action item assigned to Product Lead.",
    ],
    labLabels: ["Static", "Assisted", "Agentic", "Production"],
    relatedSlugs: [
      "smart-ai-systems-using-llm-rag",
      "python-using-ai-3",
      "prompt-engineering-4",
    ],
  },

  "data-analytics-with-ai": {
    ...bySlug("data-analytics-with-ai"),
    heroTitleStart: "Data Analytics",
    heroTitleHighlight: "With AI",
    description:
      "Gain practical experience in AI-assisted data analytics, SQL generation, and automated insights to solve real-world business problems.",
    marqueeItems: [
      "SQL + AI",
      "Dashboards",
      "Cleaning",
      "KPIs",
      "Forecasting",
      "Storytelling",
    ],
    marqueeSubItems: [
      "Live Online",
      "Business Data",
      "Hands-On",
      "No Fluff",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "Live Online Session",
    venueAddress: "Interactive live analytics session hosted by MindLyft AI.",
    venueMapsUrl: "https://www.mindlyftai.com/ai-workshops",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Data%20Analytics%20with%20AI%20workshop%20is.",
    terminalTitle: "AI ANALYTICS PIPELINE",
    terminalLines: [
      { label: "Data", text: "orders_q3.csv (42,800 rows)" },
      { label: "Query", text: "Find top churn drivers by region." },
      { label: "Chart", text: "Cohort retention table ready." },
    ],
    instructorBio:
      "Data analytics practitioner and MindLyft AI mentor specializing in SQL, business intelligence, and AI-accelerated decision support.",
    labEyebrow: "Analytics lab · try it",
    labTitleLine1: "Turn Raw Spreadsheets",
    labTitleLine2: "Into Executive Decisions",
    labSubtitle:
      "Add analytics stages below to see how AI transforms messy tables into decision-ready insights.",
    labBaseLabel: "Input",
    labBaseText: "Analyse Q3 sales CSV (42,800 rows).",
    labLayers: [
      {
        key: "clean",
        label: "Clean",
        chip: "+ Data Clean",
        text: "Deduplicate order IDs and normalize currency.",
      },
      {
        key: "sql",
        label: "SQL",
        chip: "+ AI SQL",
        text: "Group revenue & churn by region and cohort.",
      },
      {
        key: "anom",
        label: "Outliers",
        chip: "+ Anomaly",
        text: "Flag 18% drop in West region renewals.",
      },
      {
        key: "viz",
        label: "Visual",
        chip: "+ Chart",
        text: "Generate cohort heatmap + trendline.",
      },
      {
        key: "rec",
        label: "Action",
        chip: "+ Decision",
        text: "Recommend targeted onboarding fix.",
      },
    ],
    labOutputs: [
      "Sales CSV has 42,800 rows with several columns including dates, amounts, and customer regions.",
      "Cleaned 312 duplicate rows. West region shows lower repeat purchases compared to Q2.",
      "• Net Revenue: ₹1.42 Cr (+6% QoQ)\n• Churn spike: West region (-18%)\n• Top driver: delayed onboarding.",
      "Executive Summary:\n• Revenue up 6% QoQ\n• Fix West onboarding to recover ₹18L ARR\n• Dashboard + SQL query exported.",
    ],
    labLabels: ["Raw", "Cleaned", "Analysed", "Actionable"],
    relatedSlugs: [
      "data-analysis-with-power-bi-tableau",
      "data-science-with-machine-learning-2",
      "data-science-career-accelerator-5",
    ],
  },

  "python-using-ai-3": {
    ...bySlug("python-using-ai-3"),
    heroTitleStart: "Python",
    heroTitleHighlight: "Using AI",
    description:
      "Write Python that lets language models reason, remember and call APIs, then build practical multi-step automation workflows.",
    marqueeItems: [
      "Python",
      "REST APIs",
      "Tool Calling",
      "JSON Mode",
      "Async Loops",
      "Automation",
    ],
    marqueeSubItems: [
      "Hands-On Code",
      "Akurdi Campus",
      "3 Hours",
      "Live Build",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Python%20Using%20AI%20workshop%20is.",
    terminalTitle: "PYTHON + LLM SCRIPT",
    terminalLines: [
      { label: "Import", text: "from openai import OpenAI" },
      { label: "Call", text: "client.responses.create(...)" },
      { label: "Run", text: "200 OK · JSON parsed cleanly." },
    ],
    instructorBio:
      "Python & AI systems instructor at MindLyft AI, helping learners bridge foundational Python scripting with real LLM APIs and automation.",
    labEyebrow: "Code lab · try it",
    labTitleLine1: "From Basic Script",
    labTitleLine2: "To AI-Powered Python",
    labSubtitle:
      "Layer production Python patterns onto a simple API call to see how reliable AI scripts are built.",
    labBaseLabel: "Script",
    labBaseText: "def ask_ai(prompt): return llm(prompt)",
    labLayers: [
      {
        key: "env",
        label: "Config",
        chip: "+ Env Keys",
        text: "Load API_KEY securely from .env",
      },
      {
        key: "schema",
        label: "Pydantic",
        chip: "+ Schema",
        text: "Enforce typed JSON output with Pydantic.",
      },
      {
        key: "tool",
        label: "Function",
        chip: "+ Tool Call",
        text: "Bind fetch_weather() & db_lookup() tools.",
      },
      {
        key: "retry",
        label: "Retries",
        chip: "+ Error Guard",
        text: "Add exponential backoff & timeout handling.",
      },
      {
        key: "cli",
        label: "Export",
        chip: "+ FastAPI",
        text: "Expose endpoint via FastAPI route.",
      },
    ],
    labOutputs: [
      "Unstructured string response returned. Hard to parse reliably in downstream code.",
      "API key secured. Response validated against Pydantic model with zero key errors.",
      "Model invoked fetch_weather() tool, merged live data, and handled rate-limit retry.",
      "Production FastAPI service ready:\n• Typed JSON schema\n• Safe tool execution\n• Resilient retries.",
    ],
    labLabels: ["Script", "Typed", "Connected", "Production"],
    relatedSlugs: [
      "smart-ai-systems-using-llm-rag",
      "generative-and-agentic-ai",
      "prompt-engineering-4",
    ],
  },

  "data-science-with-machine-learning-2": {
    ...bySlug("data-science-with-machine-learning-2"),
    heroTitleStart: "Data Science &",
    heroTitleHighlight: "Machine Learning",
    description:
      "Explore end-to-end data science and machine learning, transforming raw datasets into accurate predictions and real-world solutions.",
    marqueeItems: [
      "Features",
      "Regression",
      "Classification",
      "Validation",
      "Scikit-Learn",
      "Metrics",
    ],
    marqueeSubItems: [
      "Akurdi Campus",
      "Live Models",
      "3 Hours",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Data%20Science%20with%20ML%20workshop%20is.",
    terminalTitle: "ML TRAINING PIPELINE",
    terminalLines: [
      { label: "Split", text: "train_test_split(X, y, 0.2)" },
      { label: "Fit", text: "RandomForestClassifier.fit()" },
      { label: "Score", text: "F1: 0.91 · ROC-AUC: 0.94" },
    ],
    instructorBio:
      "Machine Learning and Data Science faculty at MindLyft AI, mentoring cohorts on statistical modeling, feature engineering, and production ML.",
    labEyebrow: "ML lab · try it",
    labTitleLine1: "Build A Reliable",
    labTitleLine2: "ML Model Step By Step",
    labSubtitle:
      "Add each ML pipeline stage to see how raw data becomes a validated predictive model.",
    labBaseLabel: "Data",
    labBaseText: "customer_churn.csv (12 features)",
    labLayers: [
      {
        key: "split",
        label: "Split",
        chip: "+ Train/Test",
        text: "Stratified 80/20 split before any scaling.",
      },
      {
        key: "feat",
        label: "Features",
        chip: "+ Features",
        text: "Encode categories & impute missing values.",
      },
      {
        key: "cv",
        label: "Cross-Val",
        chip: "+ K-Fold CV",
        text: "5-fold cross-validation to prevent leakage.",
      },
      {
        key: "tune",
        label: "Tuning",
        chip: "+ Hyperparams",
        text: "Tune tree depth & regularization.",
      },
      {
        key: "eval",
        label: "Metrics",
        chip: "+ Precision/F1",
        text: "Inspect confusion matrix & feature importance.",
      },
    ],
    labOutputs: [
      "Raw dataset loaded. Training directly on uncleaned data risks leakage and overfitting.",
      "Clean train/test split established. Features encoded without data leakage.",
      "5-fold CV complete. Model generalizes steadily across unseen validation folds.",
      "Validated Churn Model:\n• ROC-AUC: 0.94 | F1: 0.91\n• Top drivers ranked\n• Ready for API deployment.",
    ],
    labLabels: ["Raw", "Prepared", "Validated", "Deployable"],
    relatedSlugs: [
      "data-analytics-with-ai",
      "data-science-career-accelerator-5",
      "next-gen-ai-neural-networks-applications",
    ],
  },

  "data-science-career-accelerator-5": {
    ...bySlug("data-science-career-accelerator-5"),
    heroTitleStart: "Data Science",
    heroTitleHighlight: "Career Accelerator",
    description:
      "A practical roadmap for a faster transition into data analyst and data science roles, covering portfolios, case studies, and interviews.",
    marqueeItems: [
      "Portfolio",
      "Case Studies",
      "SQL Rounds",
      "ML Design",
      "Resume",
      "Interviews",
    ],
    marqueeSubItems: [
      "Career Roadmap",
      "Akurdi Campus",
      "3 Hours",
      "Mentor-Led",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Data%20Science%20Career%20Accelerator%20workshop%20is.",
    terminalTitle: "PORTFOLIO READINESS",
    terminalLines: [
      { label: "Skill", text: "SQL + Python + ML verified" },
      { label: "Proof", text: "2 deployed end-to-end projects" },
      { label: "Mock", text: "System & case interview passed" },
    ],
    instructorBio:
      "Senior mentor and career strategist at MindLyft AI, guiding working professionals and graduates into Data Science and AI engineering roles.",
    labEyebrow: "Career lab · try it",
    labTitleLine1: "Build An Interview-Ready",
    labTitleLine2: "Data Science Profile",
    labSubtitle:
      "Add the core hiring signals recruiters look for to turn a generic resume into an interview magnet.",
    labBaseLabel: "Profile",
    labBaseText: "Completed online courses, seeking Data Role.",
    labLayers: [
      {
        key: "proj",
        label: "Projects",
        chip: "+ Real Projects",
        text: "2 end-to-end builds with live demos.",
      },
      {
        key: "sql",
        label: "SQL",
        chip: "+ SQL Mastery",
        text: "Window functions, CTEs & query optimization.",
      },
      {
        key: "biz",
        label: "Impact",
        chip: "+ Business KPI",
        text: "Frame metrics as revenue/cost saved.",
      },
      {
        key: "git",
        label: "GitHub",
        chip: "+ Clean Repo",
        text: "Clear README, architecture diagram & tests.",
      },
      {
        key: "mock",
        label: "Mocks",
        chip: "+ Mock Rounds",
        text: "Live whiteboarding & case-study practice.",
      },
    ],
    labOutputs: [
      "Generic certificate list without business context or proof of deployed work.",
      "Real projects and SQL depth added, profile now stands out in initial screening.",
      "Impact metrics and clean GitHub repos give hiring managers clear technical signal.",
      "Offer-Ready Profile:\n• Deployed portfolio\n• Quantified business impact\n• Practised live case rounds.",
    ],
    labLabels: ["Generic", "Credible", "Strong", "Offer-Ready"],
    relatedSlugs: [
      "data-science-with-machine-learning-2",
      "data-analytics-with-ai",
      "prompt-engineering-4",
    ],
  },

  "smart-ai-systems-using-llm-rag": {
    ...bySlug("smart-ai-systems-using-llm-rag"),
    heroTitleStart: "Smart AI Systems",
    heroTitleHighlight: "LLM + RAG",
    description:
      "Architect and build a working Retrieval-Augmented Generation (RAG) pipeline over your own documents with grounded citations.",
    marqueeItems: [
      "Embeddings",
      "Chunking",
      "Vector DB",
      "Hybrid Search",
      "Reranking",
      "Citations",
    ],
    marqueeSubItems: [
      "Akurdi Campus",
      "RAG Pipeline",
      "3 Hours",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20LLM%20RAG%20workshop%20is.",
    terminalTitle: "RAG RETRIEVAL PIPELINE",
    terminalLines: [
      { label: "Index", text: "1,240 chunks -> FAISS store" },
      { label: "Query", text: "Top-k=5 hybrid search" },
      { label: "Answer", text: "Grounded response + [Doc p.12]" },
    ],
    instructorBio:
      "Leads hands-on AI engineering sessions at the MindLyft AI Akurdi campus, including Prompt Engineering and Smart AI Systems using LLM + RAG.",
    labEyebrow: "RAG lab · try it",
    labTitleLine1: "Ground Your LLM",
    labTitleLine2: "In Your Own Data",
    labSubtitle:
      "Toggle RAG pipeline stages to see how hallucinations drop and grounded citations appear.",
    labBaseLabel: "Query",
    labBaseText: "What is our refund policy for enterprise plans?",
    labLayers: [
      {
        key: "chunk",
        label: "Chunking",
        chip: "+ Smart Chunks",
        text: "Split PDFs with 512-token overlap.",
      },
      {
        key: "embed",
        label: "Vectors",
        chip: "+ Embeddings",
        text: "Index semantic vectors in FAISS.",
      },
      {
        key: "hybrid",
        label: "Hybrid",
        chip: "+ Hybrid Search",
        text: "Combine BM25 keyword + vector similarity.",
      },
      {
        key: "rerank",
        label: "Rerank",
        chip: "+ Reranker",
        text: "Score top candidates for exact relevance.",
      },
      {
        key: "cite",
        label: "Cite",
        chip: "+ Citations",
        text: "Force inline page & clause references.",
      },
    ],
    labOutputs: [
      "Generic LLM guess: 'Most companies offer a 30-day refund...' (No access to your actual policy).",
      "Policy chunks indexed. Relevant section retrieved from enterprise_terms.pdf.",
      "Hybrid search + reranking isolated Clause 4.2 with 96% relevance score.",
      "Grounded Answer:\n• Enterprise plans have a 14-day SLA window.\n• Source: enterprise_terms.pdf (Clause 4.2, p.7).",
    ],
    labLabels: ["Hallucinating", "Indexed", "Accurate", "Grounded"],
    relatedSlugs: [
      "prompt-engineering-4",
      "generative-and-agentic-ai",
      "python-using-ai-3",
    ],
  },

  "next-gen-ai-neural-networks-applications": {
    ...bySlug("next-gen-ai-neural-networks-applications"),
    heroTitleStart: "Next-Gen AI:",
    heroTitleHighlight: "Neural Networks",
    description:
      "Understand core neural network concepts, layers, activations, backpropagation, and learn how to design and train a working network.",
    marqueeItems: [
      "Perceptrons",
      "Backprop",
      "CNNs",
      "Transformers",
      "PyTorch",
      "Inference",
    ],
    marqueeSubItems: [
      "Deep Learning",
      "Akurdi Campus",
      "3 Hours",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Neural%20Networks%20workshop%20is.",
    terminalTitle: "NEURAL NET TRAINING",
    terminalLines: [
      { label: "Arch", text: "Linear(784,256) -> ReLU -> Out" },
      { label: "Epoch", text: "Epoch 12/12 · loss=0.048" },
      { label: "Val", text: "98.2% accuracy on test set" },
    ],
    instructorBio:
      "Deep learning and data science mentor at MindLyft AI, focused on intuitive neural architecture design and real-world vision/NLP applications.",
    labEyebrow: "Neural lab · try it",
    labTitleLine1: "Design A Neural Network",
    labTitleLine2: "Layer By Layer",
    labSubtitle:
      "Add core deep learning building blocks to watch a raw linear layer converge accurately.",
    labBaseLabel: "Model",
    labBaseText: "nn.Linear(in_features, num_classes)",
    labLayers: [
      {
        key: "act",
        label: "ReLU",
        chip: "+ Non-Linearity",
        text: "Add ReLU activations between hidden layers.",
      },
      {
        key: "norm",
        label: "BatchNorm",
        chip: "+ BatchNorm",
        text: "Stabilize gradients across mini-batches.",
      },
      {
        key: "drop",
        label: "Dropout",
        chip: "+ Dropout",
        text: "Apply p=0.2 dropout to curb overfitting.",
      },
      {
        key: "opt",
        label: "AdamW",
        chip: "+ AdamW + LR",
        text: "Use AdamW with cosine learning-rate decay.",
      },
      {
        key: "stop",
        label: "Eval",
        chip: "+ Early Stop",
        text: "Checkpoint best validation loss weights.",
      },
    ],
    labOutputs: [
      "Single linear layer cannot learn non-linear boundaries. Validation accuracy plateaus at 61%.",
      "Hidden layers + ReLU added. Network now captures complex patterns (84% acc).",
      "BatchNorm + Dropout stabilized training; overfitting gap closed.",
      "Converged Network:\n• 98.2% validation accuracy\n• Smooth loss curve\n• Exported to ONNX for fast inference.",
    ],
    labLabels: ["Linear", "Deep", "Regularized", "Converged"],
    relatedSlugs: [
      "data-science-with-machine-learning-2",
      "smart-ai-systems-using-llm-rag",
      "python-using-ai-3",
    ],
  },

  "data-analysis-with-power-bi-tableau": {
    ...bySlug("data-analysis-with-power-bi-tableau"),
    heroTitleStart: "Power BI &",
    heroTitleHighlight: "Tableau",
    description:
      "Data analysis fundamentals and interactive executive dashboards using Power BI and Tableau with real business datasets.",
    marqueeItems: [
      "Power BI",
      "Tableau",
      "DAX",
      "KPI Cards",
      "Drill-Downs",
      "Storytelling",
    ],
    marqueeSubItems: [
      "Dashboards",
      "Akurdi Campus",
      "3 Hours",
      "Hands-On",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20Power%20BI%20and%20Tableau%20workshop%20is.",
    terminalTitle: "BI DASHBOARD SPEC",
    terminalLines: [
      { label: "Model", text: "Star schema · 4 fact/dim tables" },
      { label: "DAX", text: "YoY Growth = DIVIDE(Diff, PY)" },
      { label: "View", text: "Interactive regional drilldown" },
    ],
    instructorBio:
      "Data science and BI mentor at MindLyft AI, teaching practical data modeling, DAX, and executive visual storytelling.",
    labEyebrow: "BI lab · try it",
    labTitleLine1: "Build An Executive",
    labTitleLine2: "Dashboard Step By Step",
    labSubtitle:
      "Add BI modeling layers to transform flat tables into interactive executive reporting.",
    labBaseLabel: "Table",
    labBaseText: "Flat Excel export (18 columns)",
    labLayers: [
      {
        key: "star",
        label: "Schema",
        chip: "+ Star Schema",
        text: "Separate FactSales from DimDate & DimCustomer.",
      },
      {
        key: "dax",
        label: "DAX",
        chip: "+ Measures",
        text: "Create YoY% and Gross Margin DAX measures.",
      },
      {
        key: "kpi",
        label: "KPIs",
        chip: "+ KPI Cards",
        text: "Pin top 4 executive metrics with targets.",
      },
      {
        key: "slice",
        label: "Slicers",
        chip: "+ Drill-Down",
        text: "Add Region -> City -> Category cross-filters.",
      },
      {
        key: "pub",
        label: "Share",
        chip: "+ Auto Refresh",
        text: "Publish scheduled workspace report.",
      },
    ],
    labOutputs: [
      "Static spreadsheet chart with manual copy-paste updates every Monday.",
      "Clean star schema + DAX measures eliminate formula errors.",
      "Interactive slicers let stakeholders filter by region and quarter in one click.",
      "Executive BI Report:\n• Live KPI targets\n• Drill-down tooltips\n• Scheduled daily refresh.",
    ],
    labLabels: ["Static", "Modeled", "Interactive", "Executive"],
    relatedSlugs: [
      "data-analytics-with-ai",
      "data-science-with-machine-learning-2",
      "data-science-career-accelerator-5",
    ],
  },

  "ai-for-everyone": {
    ...bySlug("ai-for-everyone"),
    heroTitleStart: "AI For",
    heroTitleHighlight: "Everyone",
    description:
      "AI explained in the simplest practical way, showing how generative tools are transforming everyday work, productivity, and careers.",
    marqueeItems: [
      "AI Basics",
      "Productivity",
      "Writing",
      "Research",
      "Safety",
      "Career Paths",
    ],
    marqueeSubItems: [
      "Beginner Friendly",
      "No Coding",
      "Akurdi Campus",
      "3 Hours",
      "Free",
    ],
    bannerNotice:
      "Upcoming session dates to be announced. Contact us for registration details.",
    venueName: "MindLyft AI Campus, Akurdi",
    venueAddress: "Opposite Akurdi Railway Station, PCMC, Pune.",
    venueMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=MindLyft+AI+Campus+Akurdi+Pune",
    whatsappHref:
      "https://wa.me/919960820303?text=Hi%2C%20please%20let%20me%20know%20when%20the%20next%20AI%20for%20Everyone%20workshop%20is.",
    terminalTitle: "EVERYDAY AI WORKFLOW",
    terminalLines: [
      { label: "Task", text: "Draft client proposal outline" },
      { label: "Check", text: "Verify numbers & tone" },
      { label: "Save", text: "45 mins saved · Ready to send" },
    ],
    instructorBio:
      "Faculty mentor at MindLyft AI, passionate about making AI approachable and practical for non-technical professionals and students.",
    labEyebrow: "Starter lab · try it",
    labTitleLine1: "Use AI Safely",
    labTitleLine2: "In Daily Work",
    labSubtitle:
      "Add simple habits to get reliable, time-saving results from AI tools without any coding.",
    labBaseLabel: "Goal",
    labBaseText: "Use AI to help with weekly work.",
    labLayers: [
      {
        key: "clar",
        label: "Clarity",
        chip: "+ Clear Goal",
        text: "State who the output is for and why.",
      },
      {
        key: "ex",
        label: "Example",
        chip: "+ 1 Example",
        text: "Paste one sample of your writing style.",
      },
      {
        key: "priv",
        label: "Privacy",
        chip: "+ Privacy",
        text: "Remove customer PII before pasting.",
      },
      {
        key: "chk",
        label: "Verify",
        chip: "+ Fact Check",
        text: "Double-check dates, names, and figures.",
      },
      {
        key: "iter",
        label: "Refine",
        chip: "+ Iterate",
        text: "Ask for 2 shorter, clearer revisions.",
      },
    ],
    labOutputs: [
      "Generic AI answer that sounds robotic and needs heavy rewriting.",
      "Clearer structure tailored to your audience and tone.",
      "Safe, privacy-clean workflow with verified facts.",
      "Practical Daily Habit:\n• 3x faster first drafts\n• Your natural voice preserved\n• Zero sensitive data leaked.",
    ],
    labLabels: ["Basic", "Guided", "Safe", "Confident"],
    relatedSlugs: [
      "prompt-engineering-4",
      "generative-and-agentic-ai",
      "data-analytics-with-ai",
    ],
  },
};

WORKSHOP_DETAILS["agentic-ai-llms-and-generative-ai-systems-program"] = {
  ...WORKSHOP_DETAILS["generative-and-agentic-ai"],
  slug: "agentic-ai-llms-and-generative-ai-systems-program",
  title: "Agentic AI, LLMs and Generative AI Systems Program",
  date: "Dates to Be Announced",
};

WORKSHOP_DETAILS["data-science-with-ai"] = {
  ...WORKSHOP_DETAILS["data-science-with-machine-learning-2"],
  slug: "data-science-with-ai",
  title: "Data Science with AI",
  date: "Dates to Be Announced",
};

WORKSHOP_DETAILS["cloud-computing-with-ai"] = {
  ...WORKSHOP_DETAILS["python-using-ai-3"],
  slug: "cloud-computing-with-ai",
  title: "Cloud Computing with AI",
  category: "CLOUD & DEVOPS",
  date: "Dates to Be Announced",
  description:
    "Hands-on introduction to AWS cloud architecture, containers, Kubernetes, CI/CD, and GenAI workflows on cloud.",
};

export const WORKSHOP_MAIN_MARQUEE = [
  "Prompt Engineering",
  "Python Using AI",
  "Data Analytics",
  "LLM + RAG",
  "Neural Networks",
  "Power BI & Tableau",
];

export const WORKSHOP_FAQS = [
  {
    question: "Are the workshops really free?",
    answer: "Yes. No fee, no card details, no deposit.",
  },
  {
    question: "Do I need any background in AI or coding?",
    answer:
      "No. Sessions are pitched so that someone with no technical background can follow along. Where a workshop does assume prior knowledge, it says so on its own page.",
  },
  {
    question: "Is this just a sales pitch for your paid courses?",
    answer:
      "No. You will learn something usable in the session itself. Counsellors are available if you want to ask about full programmes, and will not approach you if you do not.",
  },
  {
    question: "Where are the workshops held?",
    answer:
      "At our Akurdi campus in Pimpri-Chinchwad, two minutes from Akurdi Railway Station. A few sessions run online, each listing says which.",
  },
  {
    question: "Will I get a certificate?",
    answer: "Yes.",
  },
];
