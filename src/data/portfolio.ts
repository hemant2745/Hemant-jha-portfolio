export const PROFILE = {
  name: "Hemant Kumar Jha",
  shortMonogram: "HKJ",
  roleTitle: "AI Engineer | Generative AI | LLM Engineering | AI Agents",
  heroHeading: "Hi, I'm Hemant Kumar Jha",
  heroSubheading:
    "I build intelligent AI systems, context-aware RAG applications, autonomous agents and voice-powered experiences.",
  location: "Noida, Uttar Pradesh, India",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Lovely Professional University",
    period: "August 2021 – June 2025",
  },
  summary: [
    "I am an AI Engineer focused on building LLM-powered applications, Retrieval-Augmented Generation pipelines and intelligent AI agents.",
    "My technical interests include Generative AI, agentic workflows, semantic search, hybrid retrieval, embeddings, vector databases and scalable AI backend systems.",
    "I enjoy transforming complex AI concepts into practical applications that solve real-world problems.",
  ],
  // To replace with your real photograph:
  // 1. Add your image to /public/images/hemant-profile-real.jpg (or .png / .webp)
  // 2. Update `profileImage` below if using a different filename
  profileImage: "/images/hemant-profile-real.jpg",
  contact: {
    phoneDisplay: "+91 7003445453",
    whatsappNumber: "917003445453",
    email: "hemantjha811@gmail.com",
    linkedin: "https://linkedin.com/in/hemant-jha-71977b21b",
    github: "https://github.com/hemant2745",
  },
} as const;

export const WHATSAPP_MESSAGES = {
  mentorship:
    "Hi Hemant, I visited your portfolio and I am interested in learning AI Engineering. Could you please guide me?",
  project:
    "Hi Hemant, I visited your portfolio and would like to discuss an AI development project.",
  general:
    "Hi Hemant, I would like to connect with you regarding your AI engineering work.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${PROFILE.contact.email}${parts.length ? `?${parts.join("&")}` : ""}`;
}

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_TECH_TAGS = [
  "Python",
  "LangChain",
  "LangGraph",
  "RAG",
  "LLMs",
  "Qdrant",
  "BGE-M3",
  "FastAPI",
  "MCP",
  "Generative AI",
] as const;

export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    items: ["Python", "SQL", "C++"],
  },
  {
    id: "llm-engineering",
    name: "LLM Engineering",
    items: [
      "Large Language Models",
      "Generative AI",
      "Prompt Engineering",
      "Context Engineering",
      "Embeddings",
      "Tokenization",
      "Function Calling",
      "Structured Outputs",
      "LLM API Integration",
    ],
  },
  {
    id: "ai-frameworks",
    name: "AI Frameworks",
    items: [
      "LangChain",
      "LangGraph",
      "AI Agents",
      "Agentic Workflows",
      "Multi-Agent Systems",
      "Tool Integration",
      "State Management",
      "Human-in-the-Loop",
    ],
  },
  {
    id: "rag-engineering",
    name: "RAG Engineering",
    items: [
      "RAG Architecture",
      "Document Ingestion",
      "Text Chunking",
      "Dense Retrieval",
      "Sparse Retrieval",
      "Semantic Search",
      "Hybrid Search",
      "BM25",
      "Reciprocal Rank Fusion",
      "Metadata Filtering",
      "Qdrant",
      "BGE-M3",
    ],
  },
  {
    id: "backend-infra",
    name: "Backend and Infrastructure",
    items: ["FastAPI", "REST APIs", "Pydantic", "Docker", "Git", "GitHub", "MySQL"],
  },
  {
    id: "mcp",
    name: "MCP",
    items: [
      "MCP Architecture",
      "MCP Servers",
      "MCP Tools",
      "External Tool Integration",
    ],
  },
  {
    id: "ml-dl",
    name: "ML and DL",
    items: [
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Regression",
      "Classification",
      "Clustering",
      "Neural Networks",
      "Transformer Fundamentals",
    ],
  },
];

export interface PipelineStage {
  id: string;
  label: string;
  detail: string;
}

export const RAG_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "pdf",
    label: "PDF Documents",
    detail: "University brochures, admission rules, fee schedules, and syllabus PDFs ingested per institution.",
  },
  {
    id: "processing",
    label: "Document Processing",
    detail: "Text extraction, noise normalization, and structural cleanup preserving academic context.",
  },
  {
    id: "chunking",
    label: "Chunking",
    detail: "Context-preserving segmentation tagged with university-specific metadata for strict data isolation.",
  },
  {
    id: "bge-m3",
    label: "BGE-M3 Embeddings",
    detail: "Generates 1024-dimensional dense representations plus multi-granular lexical signals via BGE-M3.",
  },
  {
    id: "qdrant-bm25",
    label: "Qdrant + BM25",
    detail: "Vector storage in Qdrant paired with BM25 lexical indexing and pre-filtered university metadata boundaries.",
  },
  {
    id: "hybrid",
    label: "Hybrid Retrieval",
    detail: "Executes parallel semantic similarity search and exact keyword matching scoped to the target university.",
  },
  {
    id: "rrf",
    label: "RRF",
    detail: "Reciprocal Rank Fusion merges dense and sparse rankings into a unified high-recall context set.",
  },
  {
    id: "langgraph",
    label: "LangGraph",
    detail: "Stateful workflow routes queries, enforces metadata filters, validates retrieval quality, and controls retries.",
  },
  {
    id: "llm",
    label: "LLM",
    detail: "Synthesizes counselor-ready responses strictly constrained to retrieved context and guardrails.",
  },
  {
    id: "answer",
    label: "Grounded Answer",
    detail: "Returns verified, source-cited answers with response validation and zero cross-university leakage.",
  },
];

export const COMPLETED_PROJECTS = {
  ragSystem: {
    id: "multi-university-rag",
    title: "Multi-University RAG Pipeline and AI Agent System",
    image: "/images/projects/rag-system-3d.jpg",
    description:
      "A counselor-centric Retrieval-Augmented Generation system designed to retrieve university-specific information and generate contextually relevant, grounded responses using LLMs.",
    techStack: [
      "Python",
      "LangChain",
      "LangGraph",
      "Qdrant",
      "BGE-M3",
      "BM25",
      "Hybrid Search",
      "RRF",
      "FastAPI",
      "Guardrails",
    ],
    features: [
      "PDF document ingestion",
      "Text extraction and preprocessing",
      "Document chunking",
      "University-specific metadata indexing",
      "1024-dimensional BGE-M3 embeddings",
      "Dense and sparse retrieval",
      "BM25-based retrieval",
      "Reciprocal Rank Fusion",
      "Metadata-based filtering",
      "University-level data isolation",
      "LangGraph workflow orchestration",
      "Source citations and response validation",
      "Retrieval quality evaluation",
    ],
    plannedNote:
      "MCP Tool Exposure is currently scoped as a planned integration (not part of the completed implementation) to expose university retrieval tools directly to external MCP-compatible agents.",
  },
  voiceAgent: {
    id: "ai-voice-agent-cascade",
    title: "AI Voice Agent Using Cascade Architecture",
    image: "/images/projects/voice-agent-3d.jpg",
    liveUrl: "https://ai-voice-agent-using-cascade-architectur.amplify.app/",
    description:
      "A modular conversational AI voice agent built using sequential Cascade Architecture.",
    techStack: ["Python", "Gemini", "Sarvam AI", "STT", "LLMs", "TTS"],
    features: [
      "Speech-to-Text using Sarvam AI",
      "Gemini-powered conversational response generation",
      "Text-to-Speech using Sarvam AI",
      "Hinglish conversational interaction",
      "Modular architecture",
      "Independent STT, LLM and TTS components",
      "Provider-swappable components",
    ],
  },
} as const;

export interface UpcomingProject {
  id: string;
  title: string;
  status: "In Development" | "Planned";
  image: string;
  summary: string;
  plannedFeatures: string[];
  techStack: string[];
}

export const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    id: "rag-evaluation-platform",
    title: "Production-Ready RAG Evaluation Platform",
    status: "In Development",
    image: "/images/projects/upcoming-rag-eval-3d.jpg",
    summary:
      "An observability and benchmarking suite to systematically measure retrieval precision, faithfulness, and hallucination rates across RAG iterations.",
    plannedFeatures: [
      "RAG pipeline monitoring",
      "Retrieval evaluation",
      "Faithfulness scoring",
      "Answer relevance",
      "Context precision and recall",
      "Hallucination detection",
      "Evaluation dashboards",
      "Experiment comparison",
    ],
    techStack: ["Python", "FastAPI", "LangChain", "Qdrant", "Evaluation Frameworks"],
  },
  {
    id: "multi-agent-student-counselor",
    title: "Multi-Agent AI Student Counselor",
    status: "Planned",
    image: "/images/projects/upcoming-counselor-3d.jpg",
    summary:
      "Coordinated LangGraph agents for student profiling, course/university matching, persistent memory, and seamless escalation to human counselors.",
    plannedFeatures: [
      "Multiple specialized AI agents",
      "Student requirement analysis",
      "University and course recommendations",
      "Admission information retrieval",
      "Agent coordination using LangGraph",
      "Human counsellor handover",
      "Conversation memory",
    ],
    techStack: ["Python", "LangGraph", "LangChain", "RAG", "FastAPI", "Qdrant"],
  },
  {
    id: "mcp-knowledge-assistant",
    title: "MCP-Powered AI Knowledge Assistant",
    status: "In Development",
    image: "/images/projects/upcoming-mcp-3d.jpg",
    summary:
      "A custom Model Context Protocol server exposing secure document retrieval and external API tools to autonomous AI clients.",
    plannedFeatures: [
      "Custom MCP server",
      "Document retrieval tools",
      "External API integration",
      "Tool calling",
      "AI agent interaction",
      "Secure tool execution",
    ],
    techStack: ["Python", "MCP", "FastAPI", "LLMs"],
  },
  {
    id: "document-intelligence-system",
    title: "AI Document Intelligence System",
    status: "Planned",
    image: "/images/projects/upcoming-doc-intel-3d.jpg",
    summary:
      "End-to-end document understanding pipeline converting complex PDFs into structured JSON schemas, summaries, and verifiable Q&A.",
    plannedFeatures: [
      "PDF and document understanding",
      "Information extraction",
      "Document summarization",
      "Semantic search",
      "Question answering",
      "Structured JSON extraction",
      "Source references",
    ],
    techStack: ["Python", "LLMs", "RAG", "Embeddings", "FastAPI"],
  },
  {
    id: "voice-agent-analytics",
    title: "AI Voice Agent Analytics Platform",
    status: "Planned",
    image: "/images/projects/upcoming-voice-analytics-3d.jpg",
    summary:
      "Post-call intelligence and telemetry dashboard tracking transcription quality, turn latency, conversation summaries, and agent performance.",
    plannedFeatures: [
      "Voice agent monitoring",
      "Call transcription",
      "Conversation summaries",
      "Call quality evaluation",
      "Response latency monitoring",
      "Analytics dashboard",
      "Agent performance comparison",
    ],
    techStack: ["Python", "FastAPI", "STT", "TTS", "LLMs", "Analytics"],
  },
];

export const MENTORSHIP_AUDIENCE = [
  "College students",
  "B.Tech and BCA students",
  "Beginners interested in AI",
  "Students learning Python",
  "Students exploring Generative AI",
  "Students interested in final-year AI projects",
] as const;

export const MENTORSHIP_TOPICS = [
  {
    title: "Python for AI Engineering",
    detail: "Clean Python patterns, virtual environments, typing, and working with APIs and data structures.",
  },
  {
    title: "Machine Learning fundamentals",
    detail: "Core supervised/unsupervised concepts with Scikit-learn, NumPy, and Pandas before jumping into LLMs.",
  },
  {
    title: "Generative AI",
    detail: "How modern foundation models work, prompt design, context engineering, and practical capabilities.",
  },
  {
    title: "LLM fundamentals",
    detail: "Tokens, embeddings, temperature, structured outputs, function calling, and API integration.",
  },
  {
    title: "LangChain and LangGraph",
    detail: "Building composable chains and stateful, cyclic multi-step agent workflows.",
  },
  {
    title: "RAG application development",
    detail: "Document parsing, chunking strategies, semantic search, hybrid retrieval, and grounding answers.",
  },
  {
    title: "Embeddings and vector databases",
    detail: "Understanding vector representations (like BGE-M3) and indexing/filtering in Qdrant.",
  },
  {
    title: "AI agent development",
    detail: "Designing tool-calling agents with reliable state management and human-in-the-loop checkpoints.",
  },
  {
    title: "AI project architecture",
    detail: "Structuring real-world FastAPI + LLM systems that go beyond single-script notebooks.",
  },
  {
    title: "Portfolio and project guidance",
    detail: "Scoping authentic final-year and personal AI projects that clearly demonstrate engineering depth.",
  },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image?: string;
  sceneKind?: "whatsapp" | "workflow" | "fastapi" | "llm-api";
  iconKey:
    | "bot"
    | "database"
    | "mic"
    | "workflow"
    | "message"
    | "cpu"
    | "server"
    | "sparkles";
}

export const FREELANCE_SERVICES: ServiceItem[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot Development",
    description:
      "Domain-grounded conversational assistants engineered with structured prompts, guardrails, and clean web or API interfaces.",
    stack: ["Python", "LLMs", "FastAPI", "LangChain"],
    image: "/images/services/service-chatbot-3d.jpg",
    iconKey: "bot",
  },
  {
    id: "custom-rag",
    title: "Custom RAG Applications",
    description:
      "End-to-end document intelligence pipelines with hybrid dense + BM25 search, metadata isolation, and verifiable source citations.",
    stack: ["Qdrant", "BGE-M3", "BM25", "RRF"],
    image: "/images/services/service-rag-3d.jpg",
    iconKey: "database",
  },
  {
    id: "ai-voice-agents",
    title: "AI Voice Agents",
    description:
      "Modular Speech-to-Text, LLM, and Text-to-Speech voice pipelines supporting multilingual and Hinglish conversational flows.",
    stack: ["STT", "Gemini", "Sarvam AI", "TTS"],
    image: "/images/services/service-voice-3d.jpg",
    iconKey: "mic",
  },
  {
    id: "langgraph-agents",
    title: "LangGraph AI Agents",
    description:
      "Stateful agentic systems with deterministic routing, tool calling, memory state management, and human-in-the-loop control.",
    stack: ["LangGraph", "Tool Calling", "State Graphs"],
    image: "/images/services/service-langgraph-3d.jpg",
    iconKey: "workflow",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Business Automation",
    description:
      "Automated lead qualification, FAQ resolution, and AI-assisted customer workflows integrated cleanly with WhatsApp messaging.",
    stack: ["WhatsApp API", "FastAPI", "LLM Routing"],
    sceneKind: "whatsapp",
    iconKey: "message",
  },
  {
    id: "ai-workflow-automation",
    title: "AI Workflow Automation",
    description:
      "Replacing manual repetitive tasks with reliable AI pipelines for extraction, classification, summarization, and structured outputs.",
    stack: ["Python", "Pydantic", "Function Calling"],
    sceneKind: "workflow",
    iconKey: "cpu",
  },
  {
    id: "fastapi-backend",
    title: "FastAPI Backend Development",
    description:
      "High-performance, type-safe REST backends built with FastAPI, Pydantic validation, MySQL/vector DB integration, and Docker.",
    stack: ["FastAPI", "Pydantic", "Docker", "MySQL"],
    sceneKind: "fastapi",
    iconKey: "server",
  },
  {
    id: "llm-api-integration",
    title: "LLM API Integration",
    description:
      "Integrating Gemini, OpenAI, or custom inference APIs into existing products with structured JSON schemas and resilient error handling.",
    stack: ["REST APIs", "Structured Outputs", "Guardrails"],
    sceneKind: "llm-api",
    iconKey: "sparkles",
  },
];
