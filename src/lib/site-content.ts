// All the words, numbers and links on the site live here so they are easy to edit.
// A link left as "" shows as "coming soon" on the page instead of a dead button.

export const profile = {
  name: "Somil Gupta",
  roles: ["Software Engineer", "Data Engineer", "AI Engineer"],
  valueStatement:
    "Building scalable streaming data platforms and LLM-powered automation for enterprise healthcare.",
  location: "Bengaluru, India",
  email: "somil99262@gmail.com",
  phone: "+91 9691376721",
  phoneHref: "tel:+919691376721",
};

export const links = {
  github: "https://github.com/Somilemids04",
  linkedin: "https://www.linkedin.com/in/somil-gupta-5a9865291/",
  resume: "https://drive.google.com/file/d/1ZmlaFcBhv7j_g4G-BbDu10FpKgD99Tn3/view",
  credential: "https://credentials.databricks.com/83d602eb-7bf6-4e50-8844-dbf26aeb44a1#acc.rH9DzY3o",
};

export const navItems = [
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Skills", hash: "skills" },
  { label: "Projects", hash: "projects" },
  { label: "Education", hash: "education" },
  { label: "Contact", hash: "contact" },
] as const;

export const stats = [
  { prefix: "~", value: 2, suffix: "", label: "Years experience" },
  { prefix: "", value: 10, suffix: "M+", label: "Records processed" },
  { prefix: "", value: 70, suffix: "%", label: "LESS MANUAL PIPELINE SETUP" },
  { prefix: "", value: 60, suffix: "%", label: "Less ETL dev effort" },
] as const;

export const about = {
  bio: [
    "I'm a Databricks Certified Data Engineer with almost 2 years of experience driving process improvement, automation and data quality on scalable streaming platforms for enterprise healthcare.",
    "I design PySpark ingestion pipelines, build Databricks Lakehouse solutions and ship LangChain-based LLM automation. I like owning the work end to end, from the first requirement to the production deployment.",
  ],
  workingStyle: [
    {
      title: "Stakeholder collaboration",
      text: "Working directly with client stakeholders on requirements, updates and feedback.",
    },
    {
      title: "Leading PoCs",
      text: "Taking Proofs of Concept from idea to client demonstration.",
    },
    {
      title: "Mentoring and code reviews",
      text: "Reviewing Python and PySpark code and helping new engineers get up to speed.",
    },
  ],
  facts: [
    { label: "Location", value: "Bengaluru, India" },
    { label: "Role", value: "Software Engineer at Emids Technologies" },
    { label: "Certification", value: "Databricks Certified Data Engineer Associate, 2026" },
  ],
};

// Wrap a metric in **double asterisks** to highlight it.
export const experience = {
  role: "Software Engineer",
  company: "Emids Technologies",
  period: "Jan 2025 – Present",
  groups: [
    {
      title: "Technical contributions",
      items: [
        "Engineered a scalable multi-topic streaming ingestion framework using PySpark on Azure Databricks, processing real-time Kafka data into Delta Lake Bronze and Silver layers.",
        "Developed a configuration-driven ETL orchestration framework using Databricks Workflows, reducing manual pipeline setup by over **70%**.",
        "Built ingestion pipelines processing **10M+** records from SQL Server into Delta Lake, with schema validation, monitoring and automated error handling.",
        "Developed an AI-powered AutoMapper using Python and LangChain that generates PySpark ETL code from mapping metadata, cutting manual development effort by over **60%**.",
        "Developed REST API integrations in Edifecs EAM 9.4 using OAuth 2.0 Client Credentials and Microsoft Entra ID, enabling secure authentication and automated data exchange between inbound and outbound file-processing workflows.",
      ],
    },
    {
      title: "Leadership & ownership",
      items: [
        "Led development and client demonstration of the LLM-powered AutoMapper Proof of Concept.",
        "Collaborated directly with client stakeholders and cross-functional teams on requirements, implementation updates and business feedback.",
        "Owned production deployment validation and post-deployment support, resolving critical issues.",
        "Conducted code reviews for Python and PySpark components.",
        "Mentored new engineers and interns on Databricks, PySpark, debugging and the project workflow.",
      ],
    },
  ],
};

export const skills = [
  { group: "Programming", items: ["Python", "SQL", "PySpark"] },
  {
    group: "Data engineering",
    items: [
      "Apache Spark",
      "Databricks",
      "Databricks Workflows",
      "Delta Lake",
      "Kafka",
      "Azure Data Factory",
      "Azure Data Lake Storage",
      "Azure SQL Warehouse",
      "SQL Server",
      "Medallion Architecture",
      "Data Modeling",
      "SCD Type 1 & 2",
    ],
  },
  {
    group: "AI / GenAI",
    items: ["LangChain", "LLM Applications", "Prompt Engineering", "RAG", "OpenAI APIs"],
  },
  { group: "Cloud & DevOps", items: ["Azure", "Git", "GitHub"] },
  {
    group: "Process & delivery",
    items: [
      "Stakeholder Collaboration",
      "Process Improvement",
      "Data Quality & Validation",
      "Cross-functional Coordination",
    ],
  },
];

export const autoMapper = {
  title: "LLM-Powered AutoMapper",
  kind: "Automation framework",
  status: "Flagship",
  stack: ["Python", "LangChain", "OpenAI", "PySpark"],
  points: [
    "An LLM-powered automation framework that converts mapping metadata into production-ready PySpark ETL code.",
    "An automatic regeneration mechanism detects metadata changes and regenerates the ETL scripts.",
    "Reduced manual ETL development effort by over **60%**.",
  ],
  flow: ["Mapping metadata", "LLM (LangChain / OpenAI)", "PySpark ETL code", "Auto-regeneration on change"],
  github: "",
  demo: "",
};

export const tutor = {
  title: "Spanish Language Tutor",
  subtitle: "Agentic AI system",
  kind: "Multi-agent AI",
  status: "In progress",
  summary:
    "An agentic AI Spanish tutor built in 10 phases, from a simple stateless chatbot to a supervisor-routed multi-agent system grounded in retrieved context.",
  overview:
    "An agentic AI Spanish tutor built in 10 phases. It started as a simple stateless chatbot and evolved into a supervisor-routed multi-agent system. It is grounded in retrieved context through RAG to reduce hallucination, and it tracks learner performance over time.",
  stack: ["Python", "Gemini API (google-genai)", "ChromaDB", "RAG", "Sentence-Transformers", "python-dotenv"],
  highlights: [
    { value: "10", label: "Phases of iterative evolution" },
    { value: "4", label: "Specialized agents, plus a Teacher Agent" },
    { value: "56", label: "Curated vocabulary and grammar entries" },
    { value: "Typed", label: "Persistent session state" },
  ],
  // Add a title to a phase to show it on the timeline. Phases 2–9 are waiting for their real names.
  phases: [
    { n: 1, title: "Stateless chatbot" },
    { n: 2, title: "Conversation memory" },
    { n: 3, title: "Intent detection" },
    { n: 4, title: "First AI agent (Teacher Agent)" },
    { n: 5, title: "Multiple specialized agents" },
    { n: 6, title: "Agent orchestration (LangGraph)" },
    { n: 7, title: "User progress tracking" },
    { n: 8, title: "Quiz and evaluation" },
    { n: 9, title: "Lesson planning" },
    { n: 10, title: "Supervisor-routed multi-agent system" },
  ],
  features: [
    {
      title: "Supervisor and intent classification",
      text: "An LLM intent classifier reads each user message and the supervisor routes it to the right specialized agent.",
    },
    {
      title: "Specialized agents",
      text: "Grammar, Vocabulary, Quiz and Conversation agents, each with its own responsibility.",
    },
    {
      title: "ReAct-based Teacher Agent",
      text: "Reasons step by step and acts using the other components to guide the learner.",
    },
    {
      title: "RAG pipeline",
      text: "Built with ChromaDB and local sentence-transformer embeddings over 56 curated vocabulary and grammar entries, grounding LLM responses in retrieved context to reduce hallucination.",
    },
    {
      title: "RAG-powered quiz agent",
      text: "Generates, evaluates and scores multiple-choice questions, tracking per-topic performance across a persistent, typed session state.",
    },
  ],
  skillsShown: [
    "Agentic AI design",
    "Multi-agent orchestration",
    "Intent classification",
    "ReAct reasoning",
    "Retrieval-augmented generation",
    "Vector databases",
    "Embeddings",
    "Prompt engineering",
    "Stateful session design",
  ],
  github: "https://github.com/Somilemids04/Spanish-Tutor",
  demo: "",
};

export type DiagramNode = { id: string; label: string; text: string };

export const tutorDiagram = {
  input: { id: "input", label: "User input", text: "The learner types a message in Spanish or English." },
  classifier: {
    id: "classifier",
    label: "LLM intent classifier",
    text: "Reads each message and works out what the learner is asking for.",
  },
  supervisor: {
    id: "supervisor",
    label: "Supervisor router",
    text: "Routes the message to the right specialized agent.",
  },
  agents: [
    { id: "grammar", label: "Grammar agent", text: "Explains and corrects grammar." },
    { id: "vocabulary", label: "Vocabulary agent", text: "Teaches and looks up words and phrases." },
    {
      id: "quiz",
      label: "Quiz agent",
      text: "Generates, evaluates and scores multiple-choice questions from retrieved context.",
    },
    { id: "conversation", label: "Conversation agent", text: "Holds free-form practice conversation." },
    {
      id: "teacher",
      label: "Teacher agent (ReAct)",
      text: "Reasons step by step and acts using the other components to guide the learner.",
    },
  ],
  state: {
    id: "state",
    label: "Persistent session state",
    text: "A typed session state that tracks per-topic performance over time.",
  },
  rag: {
    id: "rag",
    label: "RAG layer",
    text: "ChromaDB with local sentence-transformer embeddings over 56 curated entries.",
  },
  response: {
    id: "response",
    label: "Response",
    text: "An answer grounded in retrieved context to reduce hallucination.",
  },
} satisfies Record<string, DiagramNode | DiagramNode[]>;

export const education = {
  degree: {
    title: "Bachelor of Engineering, Computer Science",
    place: "Institute of Technology and Management, Gwalior",
    period: "2021 – 2025",
  },
  certification: {
    title: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    year: "2026",
  },
};
