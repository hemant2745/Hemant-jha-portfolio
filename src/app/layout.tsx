import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Hemant Kumar Jha | AI Engineer — Generative AI, RAG & Autonomous Agents",
  description:
    "Portfolio of Hemant Kumar Jha, AI Engineer based in Noida, Uttar Pradesh, India. Building context-aware RAG pipelines, LangGraph AI agents, cascade voice agents, and scalable FastAPI backends.",
  keywords: [
    "Hemant Kumar Jha",
    "AI Engineer",
    "Generative AI",
    "LLM Engineering",
    "RAG Architecture",
    "LangChain",
    "LangGraph",
    "Qdrant",
    "BGE-M3",
    "FastAPI",
    "MCP",
    "AI Voice Agent",
    "Noida AI Engineer",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.contact.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Hemant Kumar Jha — AI Engineer",
    description:
      "Intelligent AI systems, context-aware RAG applications, autonomous agents and voice-powered experiences.",
    siteName: "Hemant Kumar Jha Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemant Kumar Jha — AI Engineer",
    description:
      "AI Engineer specializing in Generative AI, Hybrid RAG, LangGraph Agents, and Voice AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('hkj-portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: "AI Engineer",
    description: PROFILE.heroSubheading,
    email: `mailto:${PROFILE.contact.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
    sameAs: [PROFILE.contact.github, PROFILE.contact.linkedin],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased transition-colors duration-200 dark:bg-[#06090F] dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
