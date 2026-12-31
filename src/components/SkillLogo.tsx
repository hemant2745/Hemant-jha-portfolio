import React from "react";
import {
  Activity,
  Bot,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileText,
  Filter,
  Layers,
  Link2,
  Network,
  Plug,
  Radar,
  Scissors,
  Search,
  Server,
  SlidersHorizontal,
  Sparkles,
  TerminalSquare,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export function SkillLogo({
  skill,
  className = "h-4 w-4",
  onGoldBadge = false,
}: {
  skill: string;
  className?: string;
  onGoldBadge?: boolean;
}) {
  const tone = (normalClasses: string) =>
    onGoldBadge ? `${className} text-slate-950` : `${className} ${normalClasses}`;

  switch (skill) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#3776AB"
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 10.1s2.2 3.9 2.2 3.9h1.3v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2.1V4.3S16 2 11.9 2Zm-2.1 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.8-2.2-3.9-2.2-3.9h-1.3v1.9s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2.1v3.5S8 22 12.1 22Zm2.1-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0-1.4Z"
          />
        </svg>
      );

    case "SQL":
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="5.5" rx="7" ry="2.8" fill="#0284C7" />
          <path
            fill="#0369A1"
            d="M5 5.5v4.3c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5.5c0 1.55-3.13 2.8-7 2.8S5 7.05 5 5.5Z"
          />
          <path
            fill="#0EA5E9"
            d="M5 10.2v4.3c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-4.3c0 1.55-3.13 2.8-7 2.8s-7-1.25-7-2.8Z"
          />
          <path
            fill="#38BDF8"
            d="M5 14.9v3.6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-3.6c0 1.55-3.13 2.8-7 2.8s-7-1.25-7-2.8Z"
          />
        </svg>
      );

    case "C++":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#00599C"
            d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z"
          />
          <path
            fill="#FFFFFF"
            d="M10.4 14.3a2.6 2.6 0 1 1 0-4.6l1.1-.8a4 4 0 1 0 0 6.2l-1.1-.8ZM14.5 11.4h-1v1h1v1h1v-1h1v-1h-1v-1h-1v1Zm3.5 0h-1v1h1v1h1v-1h1v-1h-1v-1h-1v1Z"
          />
        </svg>
      );

    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="10" fill="#059669" />
          <path fill="#FFFFFF" d="M13.2 5.5 7.5 13h4.2l-.9 5.5 5.7-7.5h-4.2l.9-5.5Z" />
        </svg>
      );

    case "Docker":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#0284C7"
            d="M5 10h2.4v2.2H5V10Zm3 0h2.4v2.2H8V10Zm3 0h2.4v2.2H11V10Zm-3-2.8h2.4v2.2H8V7.2Zm3 0h2.4v2.2H11V7.2Zm3 2.8h2.4v2.2H14V10Zm5.4 1.3c-.5-.4-1.3-.5-1.9-.3-.1-.8-.6-1.4-1.2-1.8l-.4-.3-.3.4c-.4.6-.5 1.4-.2 2.1H3.2c-.3 2.2.3 4.3 1.7 5.6 1.3 1.2 3.1 1.8 5.2 1.8 4.4 0 7.7-2 9.3-5.6.7 0 1.8-.1 2.4-1.1.1-.1.2-.4.3-.6l-.7-.2Z"
          />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            fill="#F05032"
            d="M21.4 11.2 12.8 2.6a1.4 1.4 0 0 0-2 0L8.9 4.5l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-1 1l-2-2v5.3a1.6 1.6 0 1 1-1.3 0V9.9a1.6 1.6 0 0 1-.9-2.1L7.9 5.5 2.6 10.8a1.4 1.4 0 0 0 0 2l8.6 8.6a1.4 1.4 0 0 0 2 0l8.2-8.2a1.4 1.4 0 0 0 0-2Z"
          />
        </svg>
      );

    case "GitHub":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={tone("text-slate-900 dark:text-white")}
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );

    case "Qdrant":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path fill="#DC2626" d="M12 2.5 4 7v10l8 4.5 8-4.5V7l-8-4.5Zm0 3.4L16.8 8.6v6.8L12 18.1l-4.8-2.7V8.6L12 5.9Z" />
          <path fill="#F87171" d="M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
        </svg>
      );

    case "NumPy":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path fill="#0284C7" d="M12 2 4 6.5v11L12 22l8-4.5v-11L12 2Z" />
          <path fill="#38BDF8" d="M12 2v10l8-5.5L12 2Z" />
          <path fill="#7DD3FC" d="M4 6.5 12 12v10l-8-4.5v-11Z" />
        </svg>
      );

    case "Pandas":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="6" y="3" width="2.8" height="7" rx="0.8" fill="#1E293B" className="dark:fill-slate-200" />
          <rect x="6" y="13" width="2.8" height="8" rx="0.8" fill="#1E293B" className="dark:fill-slate-200" />
          <rect x="10.6" y="7" width="2.8" height="10" rx="0.8" fill="#F59E0B" />
          <rect x="15.2" y="3" width="2.8" height="8" rx="0.8" fill="#0284C7" />
          <rect x="15.2" y="14" width="2.8" height="7" rx="0.8" fill="#1E293B" className="dark:fill-slate-200" />
        </svg>
      );

    case "Scikit-learn":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="9.5" cy="12" r="6" fill="#F97316" fillOpacity="0.88" />
          <circle cx="15" cy="12" r="5.5" fill="#0284C7" fillOpacity="0.85" />
        </svg>
      );

    case "LLMs":
    case "Large Language Models":
    case "Neural Networks":
      return <Brain className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Generative AI":
      return <Sparkles className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Prompt Engineering":
      return <TerminalSquare className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Context Engineering":
      return <Layers className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Embeddings":
    case "BGE-M3":
      return <Radar className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Tokenization":
      return <Code2 className={tone("text-indigo-600 dark:text-indigo-400")} />;
    case "Function Calling":
    case "Tool Integration":
    case "External Tool Integration":
      return <Plug className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Structured Outputs":
    case "Pydantic":
      return <Braces className={tone("text-emerald-600 dark:text-emerald-400")} />;
    case "LLM API Integration":
    case "REST APIs":
      return <Zap className={tone("text-amber-600 dark:text-amber-400")} />;
    case "LangChain":
      return <Link2 className={tone("text-emerald-600 dark:text-emerald-400")} />;
    case "LangGraph":
    case "Agentic Workflows":
    case "State Management":
      return <Workflow className={tone("text-amber-600 dark:text-amber-400")} />;
    case "AI Agents":
    case "Multi-Agent Systems":
      return <Bot className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Human-in-the-Loop":
      return <Users className={tone("text-indigo-600 dark:text-indigo-400")} />;
    case "RAG":
    case "RAG Architecture":
    case "Dense Retrieval":
    case "Sparse Retrieval":
      return <Database className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Document Ingestion":
      return <FileText className={tone("text-slate-600 dark:text-slate-300")} />;
    case "Text Chunking":
      return <Scissors className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Semantic Search":
    case "Hybrid Search":
    case "BM25":
      return <Search className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Reciprocal Rank Fusion":
      return <SlidersHorizontal className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Metadata Filtering":
      return <Filter className={tone("text-indigo-600 dark:text-indigo-400")} />;
    case "MCP":
    case "MCP Architecture":
    case "MCP Servers":
    case "MCP Tools":
      return <Server className={tone("text-amber-600 dark:text-amber-400")} />;
    case "Regression":
    case "Classification":
    case "Clustering":
      return <Activity className={tone("text-sky-600 dark:text-cyan-400")} />;
    case "Transformer Fundamentals":
      return <Cpu className={tone("text-amber-600 dark:text-amber-400")} />;
    default:
      return <Network className={tone("text-slate-500")} />;
  }
}
