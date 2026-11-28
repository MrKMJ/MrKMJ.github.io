// Central content for the site. Edit these values to update the page —
// no need to touch component files for text/link/list changes.

export const profile = {
  name: "Khawaja Moinuddin Jamal",
  firstName: "Khawaja",
  initials: "KMJ",
  role: "AI Engineer & Full-Stack Developer",
  lede:
    "I build LLM and RAG applications end to end: models and tool-calling agents on the backend, React and Next.js interfaces on the front, and the APIs, databases and deployment that hold them together.",
  // Set to false to hide the "Open to opportunities" pill in the hero.
  available: true,
  location: "Karachi, Pakistan",
  github: "https://github.com/MrKMJ",
  githubHandle: "@MrKMJ",
  linkedin: "https://www.linkedin.com/in/khawajamoinuddinjamal",
  linkedinHandle: "/khawajamoinuddinjamal",
  email: "kmoinjamal786@gmail.com",
};

// The syntax-highlighted card in the hero renders from this object.
export const codeCard = {
  file: "khawaja.ts",
  role: profile.role,
  focus: "LLM & RAG apps",
  education: "M.S. Artificial Intelligence",
  stack: ["Python", "TypeScript", "React", "FastAPI"],
};

export const stats = [
  { value: "6", label: "Projects on GitHub", detail: "AI, full-stack and data work" },
  { value: "8", label: "Job simulations", detail: "JPMorgan · BCG X · Datacom · HPE and more" },
  { value: "2", label: "Competitions", detail: "lablab.ai hackathon · Kaggle NeurIPS" },
];

export const about = {
  heading: "AI that works in production, not just in notebooks",
  paragraph:
    "I'm an AI engineer and full-stack developer with an M.S. in Artificial Intelligence from NED University. I build LLM and RAG applications, tool-calling agents and the web products around them: React and Next.js on the front, FastAPI, Django and NestJS behind, PostgreSQL underneath. My projects share one habit: keep the business logic deterministic and testable, and let the model do what models are good at.",
  specs: [
    { k: "Focus", v: "LLM & RAG apps" },
    { k: "Stack", v: "Python + MERN full-stack" },
    { k: "Education", v: "M.S. AI, NEDUET · 2026" },
    { k: "Based in", v: profile.location },
  ],
};

export type IconKey = "chat" | "layout" | "shield" | "server";

export type Service = { icon: IconKey; title: string; body: string };

export const services: Service[] = [
  {
    icon: "chat",
    title: "LLM & RAG applications",
    body: "Chat assistants, retrieval and tool-calling features wired to real data, with per-thread memory and sensible guardrails.",
  },
  {
    icon: "layout",
    title: "Full-stack web apps",
    body: "React and Next.js interfaces on Node, NestJS, FastAPI or Django backends, shipped as installable PWAs when that helps.",
  },
  {
    icon: "shield",
    title: "AI agents & automation",
    body: "Agents that act through approved tools, with workflows and human sign-off for anything sensitive.",
  },
  {
    icon: "server",
    title: "APIs & data backends",
    body: "Auth, role-based access, PostgreSQL schemas, background jobs and Docker deployment, covered by tests.",
  },
];

export type Accent = "coral" | "mustard" | "ink" | "surface";

export type SkillCard = { category: string; items: string[]; accent: Accent };

export const skills: SkillCard[] = [
  {
    category: "AI & LLM Engineering",
    items: ["LLM tool calling", "RAG", "Prompt design", "LangChain", "scikit-learn", "NumPy · pandas · SciPy"],
    accent: "coral",
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "PWAs"],
    accent: "mustard",
  },
  {
    category: "Backend & APIs",
    items: ["Python", "FastAPI", "Django", "Flask", "Node.js · NestJS", "Spring Boot", "REST · Socket.IO"],
    accent: "ink",
  },
  {
    category: "Data & DevOps",
    items: ["PostgreSQL", "MongoDB", "Redis", "SQLAlchemy · Prisma", "Docker", "GitHub Actions", "Git"],
    accent: "surface",
  },
];

export type ProjectVisual = "load" | "ledger" | "chat" | "voice" | "curve" | "finance";

export type Project = {
  title: string;
  description: string;
  highlight: string;
  tags: string[];
  cover: "coral" | "mustard" | "ink";
  visual: ProjectVisual;
  // Short label shown on the cover, e.g. "Hackathon". Optional.
  badge?: string;
  repoUrl?: string;
  demoUrl?: string;
};

// A project with no badge, repoUrl or demoUrl shows a "Placeholder" tag —
// add more entries here as you ship new work.
export const projects: Project[] = [
  {
    title: "Smart Energy Load Calculator",
    description:
      "An installable PWA for home energy planning: appliance load and surge calculation, bill estimation, inverter, battery, solar and generator sizing, and PDF reports.",
    highlight:
      "Every electrical formula lives in one versioned calculation engine, so the API, reports and future clients share the same math.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    cover: "coral",
    visual: "load",
    repoUrl: "https://github.com/MrKMJ/SmartElectricityLoadCalculator",
  },
  {
    title: "AI ERP",
    description:
      "An AI-powered ERP for SMEs with a deterministic, auditable core (double-entry accounting, inventory ledger, RBAC, approvals) and an LLM tool-calling automation layer.",
    highlight:
      "The AI selects tools and narrates results. It never computes a financial figure or acts without a human approving it.",
    tags: ["FastAPI", "PostgreSQL", "Next.js", "Docker"],
    cover: "mustard",
    visual: "ledger",
    repoUrl: "https://github.com/MrKMJ/ai-erp",
  },
  {
    title: "AI Teaching Assistant",
    description:
      "A real-time AI teaching assistant built for the lablab.ai DeepSeek hackathon: DeepSeek V3 through the AIML API, a Flask-SocketIO backend and a React and TypeScript frontend.",
    highlight: "Each conversation thread keeps its own memory, and messages travel over a live Socket.IO connection.",
    tags: ["Flask", "Socket.IO", "DeepSeek V3", "React"],
    cover: "ink",
    visual: "chat",
    badge: "Hackathon",
    repoUrl: "https://github.com/MrKMJ/AI-Teaching-Assistant",
  },
  {
    title: "Voice AI Patient Registration",
    description:
      "Call a phone number, talk to an AI intake coordinator, and the patient record is saved to a database and exposed through a REST API and a small dashboard. Call back and the agent recognises you.",
    highlight:
      "Telephony and speech stay in Vapi, while the REST API and the voice tools share one data layer and one set of validation rules.",
    tags: ["FastAPI", "Vapi", "SQLAlchemy", "PostgreSQL"],
    cover: "ink",
    visual: "voice",
    repoUrl: "https://github.com/MrKMJ/voice-ai-patient-registration",
  },
  {
    title: "NeurIPS Ariel Data Challenge 2024",
    description:
      "A Kaggle entry that calibrates raw Ariel space-telescope spectroscopy: dark-current, flat-field and linear corrections, CDS binning, phase detection and polynomial signal fitting.",
    highlight: "Turns noisy detector frames into a clean transit signal for exoplanet atmosphere analysis.",
    tags: ["Python", "NumPy", "SciPy", "scikit-learn"],
    cover: "coral",
    visual: "curve",
    badge: "Kaggle",
    repoUrl: "https://github.com/MrKMJ/NeurIPS-Ariel-Data-Challenge-2024",
  },
  {
    title: "Financial Chatbot",
    description:
      "Extracts revenue, net income and cash-flow metrics from Microsoft, Tesla and Apple 10-K filings, analyses growth and margins with pandas, then answers questions through a chatbot with a web front end.",
    highlight: "A rule-based chatbot grounded in the extracted figures, with documented limits and tests.",
    tags: ["Python", "pandas", "Jupyter"],
    cover: "mustard",
    visual: "finance",
    badge: "BCG X simulation",
    repoUrl: "https://github.com/MrKMJ/BCG-GenAI-Job-Simulation",
  },
];

export type Principle = { title: string; body: string; seenIn: string };

export const principles: Principle[] = [
  {
    title: "Deterministic core, AI on top",
    body: "Money, inventory and calculations stay in plain, testable code. The model picks tools and explains results.",
    seenIn: "AI ERP",
  },
  {
    title: "Humans approve what matters",
    body: "Sensitive actions go through a workflow with an explicit approval step instead of running straight from a prompt.",
    seenIn: "AI ERP",
  },
  {
    title: "One source of truth",
    body: "Formulas and validation rules live in a single module that every API, report and voice tool calls.",
    seenIn: "Smart Energy Load Calculator · Voice AI",
  },
  {
    title: "Runs without paid keys",
    body: "Paid integrations sit behind an abstraction with mock providers, so the whole app can be run and tested offline.",
    seenIn: "Smart Energy Load Calculator · AI ERP",
  },
];

export type Publication = {
  title: string;
  venue: string;
  date: string;
  kind: string;
  summary: string;
  tags: string[];
  url: string;
};

// From the Publications section of the LinkedIn profile. Add a longer
// summary (and co-authors, if you want them shown) once you're happy with it.
export const publications: Publication[] = [
  {
    title: "AI-Driven Cybersecurity for Industrial Control Systems Using Graph and Time-Series Learning",
    venue: "The Asian Bulletin of Big Data Management",
    date: "Mar 2026",
    kind: "Journal article",
    summary: "Published research on securing industrial control systems with AI, using graph and time-series learning.",
    tags: ["Cybersecurity", "Industrial control systems", "Graph learning", "Time-series learning"],
    url: "https://abbdm.com/index.php/Journal/article/view/505",
  },
];

export const thesis = {
  kicker: "Master's thesis",
  title: "Frequency-dependent synaptic plasticity model for epileptic seizure detection",
  program: "M.S. Artificial Intelligence",
  school: "NED University of Engineering & Technology",
  period: "Fall 2025 – Spring 2026",
  supervisor: "Dr. Saad Qasim Khan",
  summary:
    "Epilepsy patients rarely know a seizure is coming. This thesis designs the FDSP model, an EEG-based detector that treats each synaptic connection as a band-pass value instead of a weight, aiming for pre-seizure detection that is cheap and light enough for a wearable device.",
  dataset: "Bonn University EEG database (normal, pre-epileptic and epileptic recordings)",
  stack: ["Python", "C++", "TypeScript"],
  pipeline: [
    { name: "Relay neuron layer", note: "Takes in the raw EEG signal" },
    { name: "Band-pass filter network", note: "Delta, alpha and gamma bands, one filter per synapse" },
    { name: "Thresholding functions", note: "Turn band power into frequency-sensitive features" },
    { name: "Hebbian learning network", note: "Separates pre-epileptic from normal activity" },
  ],
  questions: [
    "Which EEG frequency bands and signal traits are biomarkers for the pre-ictal phase?",
    "How do the band-pass filters and transition equations inside FDSP drive pre-ictal detection?",
    "How does FDSP compare with other deep networks on performance and suitability?",
    "What does a complete alert system look like, from capture on a device to a real-time warning?",
  ],
  validation: [
    "Patient-independent testing, such as leave-one-patient-out, to avoid data leakage",
    "Risk-of-bias review of the prediction model with the PROBAST checklist",
    "A desktop app that shows results in plain language for non-experts",
  ],
  scope: "Uses a public EEG dataset; building the wearable device itself is future work.",
};

export type Report = {
  title: string;
  kind: string;
  summary: string;
  tags: string[];
  // Add a link once the report is published (GitHub, PDF, ...).
  url?: string;
};

export const reports: Report[] = [
  {
    title: "Research Report on Loss Functions in Deep Learning",
    kind: "Research report · M.S. AI coursework",
    summary:
      "Theory, derivations and a comparison of binary, categorical and sparse categorical cross-entropy, focal, triplet and Dice loss: where each fits, its limits, and its effect on gradient descent. Includes a Jupyter implementation.",
    tags: ["Loss functions", "Deep learning", "Gradient descent", "Jupyter"],
  },
];

export type Reading = { theme: string; citation: string; venue: string; year: string };

// Literature from the thesis reference list. These are other authors' papers.
export const literature: Reading[] = [
  {
    theme: "Seizure detection",
    citation: "Handa et al., Software advancements in automatic epilepsy diagnosis and seizure detection: 10-year review",
    venue: "Artificial Intelligence Review",
    year: "2024",
  },
  {
    theme: "Seizure detection",
    citation: "Yogarajan et al., EEG-based epileptic seizure detection using binary dragonfly algorithm and deep neural network",
    venue: "Scientific Reports",
    year: "2023",
  },
  {
    theme: "Seizure detection",
    citation: "Shawly & Alsheikhy, EEG-based detection of epileptic seizures using an attention-driven deep learning framework with SHAP interpretability",
    venue: "Egyptian Informatics Journal",
    year: "2025",
  },
  {
    theme: "Seizure detection",
    citation: "Ein Shoka et al., An efficient CNN based epileptic seizures detection framework using encrypted EEG signals for secure telemedicine",
    venue: "Alexandria Engineering Journal",
    year: "2023",
  },
  {
    theme: "Wearable EEG",
    citation: "Sugden et al., Remote collection of electrophysiological data with brain wearables: opportunities and challenges",
    venue: "Bioelectronic Medicine",
    year: "2023",
  },
  {
    theme: "Wearable EEG",
    citation: "Stopczynski et al., The smartphone brain scanner: a portable real-time neuroimaging system",
    venue: "PLoS ONE",
    year: "2013",
  },
];

export type IssuerKey =
  | "ned"
  | "jpmorgan"
  | "bcg"
  | "datacom"
  | "hpe"
  | "commbank"
  | "pwc"
  | "britishairways"
  | "imperial";

export type CredentialKind = "degree" | "simulation" | "course";

export type Credential = {
  issuer: IssuerKey;
  kind: CredentialKind;
  title: string;
  // Where it was taken, e.g. "Forage" or "Coursera".
  platform: string;
  summary: string;
  skills: string[];
  year?: string;
  // Link to the work you produced for it.
  url?: string;
};

export const credentials: Credential[] = [
  {
    issuer: "ned",
    kind: "degree",
    title: "M.S. Artificial Intelligence",
    platform: "Graduate program",
    year: "2026",
    summary: "Graduate degree in artificial intelligence at NED University, Karachi.",
    skills: ["Artificial intelligence", "Machine learning"],
  },
  {
    issuer: "imperial",
    kind: "course",
    title: "Mathematics for Machine Learning Specialization",
    platform: "Coursera",
    summary: "Linear algebra, multivariate calculus and PCA from Imperial College London, worked through in notebooks.",
    skills: ["Linear algebra", "Calculus", "PCA", "Jupyter"],
    url: "https://github.com/MrKMJ/Mathematics-for-Machine-Learning-Specialization",
  },
  {
    issuer: "jpmorgan",
    kind: "simulation",
    title: "Software Engineering Virtual Experience",
    platform: "Forage",
    summary: "Built a Java rewards converter between cash values and airline miles, with JUnit tests.",
    skills: ["Java", "JUnit", "Maven"],
    url: "https://github.com/MrKMJ/Rewards_Converter",
  },
  {
    issuer: "bcg",
    kind: "simulation",
    title: "GenAI Job Simulation",
    platform: "BCG X · Forage",
    summary: "Analysed Microsoft, Tesla and Apple 10-K filings, then built a financial chatbot on top of the data.",
    skills: ["Python", "pandas", "Chatbots"],
    url: "https://github.com/MrKMJ/BCG-GenAI-Job-Simulation",
  },
  {
    issuer: "datacom",
    kind: "simulation",
    title: "Automation AI Accelerator",
    platform: "Forage",
    summary: "AI-assisted debugging of a legacy data pipeline, spec-driven development and autonomous agent design.",
    skills: ["Python", "Debugging", "AI agents"],
    url: "https://github.com/MrKMJ/Datacom-Automation-AI-Job-Simulation",
  },
  {
    issuer: "hpe",
    kind: "simulation",
    title: "Software Engineering Job Simulation",
    platform: "Forage",
    summary: "Designed and built a RESTful employee-management web service with file upload support.",
    skills: ["Java 17", "Spring Boot 3", "REST"],
    url: "https://github.com/MrKMJ/HPE-Software-Engineering-Job-Simulation",
  },
  {
    issuer: "commbank",
    kind: "simulation",
    title: "Software Engineering Job Simulation",
    platform: "Forage",
    summary: "Shipped emoji icons for savings goals end to end across a .NET and MongoDB API and a React app.",
    skills: ["C# / .NET", "MongoDB", "React", "Redux"],
    url: "https://github.com/MrKMJ/CommBank-Software-Engineering-Job-Simulation",
  },
  {
    issuer: "pwc",
    kind: "simulation",
    title: "Technology Consulting Job Simulation",
    platform: "Forage",
    summary: "Client discovery, user stories, an MVP roadmap and an executive summary for a four-ERP consolidation.",
    skills: ["Discovery", "User stories", "Roadmapping"],
    url: "https://github.com/MrKMJ/PwC-Technology-Consulting-Job-Simulation",
  },
  {
    issuer: "bcg",
    kind: "simulation",
    title: "IT Architecture Job Simulation",
    platform: "BCG · Forage",
    summary: "Assessed a legacy-heavy bank, prioritised pain points, compared future-state scenarios and planned delivery.",
    skills: ["IT architecture", "Prioritisation", "Project planning"],
    url: "https://github.com/MrKMJ/BCG-IT-Architecture-Job-Simulation",
  },
  {
    issuer: "britishairways",
    kind: "simulation",
    title: "Data Science Job Simulation",
    platform: "Forage",
    summary: "Forecast lounge eligibility at Heathrow Terminal 3 and predicted which customers complete a holiday booking.",
    skills: ["Python", "Forecasting", "Classification"],
    url: "https://github.com/MrKMJ/British-Airways-Data-Science-Job-Simulation",
  },
];
