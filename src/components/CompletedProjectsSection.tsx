"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  AudioLines,
  Check,
  Compass,
  Database,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import {
  COMPLETED_PROJECTS,
  RAG_PIPELINE_STAGES,
  UPCOMING_PROJECTS,
} from "@/data/portfolio";
import { Reveal, SectionHeader, useReducedMotionPref } from "./MotionPrimitives";
import { useTheme } from "./ThemeProvider";
import type { ProjectNodeKey } from "./ProjectConstellationScene";

const ProjectConstellationScene = dynamic(
  () => import("./ProjectConstellationScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-xs text-slate-500">
        Loading 3D Project Constellation...
      </div>
    ),
  }
);

const CONSTELLATION_NODES: {
  key: Exclude<ProjectNodeKey, "overview">;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: "rag",
    label: "Multi-University RAG & AI Agent",
    sublabel: "Completed · Hybrid Search + LangGraph",
    icon: Database,
  },
  {
    key: "voice",
    label: "AI Voice Agent (Cascade)",
    sublabel: "Completed · Live AWS Amplify App",
    icon: AudioLines,
  },
  {
    key: "upcoming",
    label: "Upcoming AI & MCP Systems",
    sublabel: "Roadmap · In Development / Planned",
    icon: Compass,
  },
];

export function CompletedProjectsSection() {
  const reducedMotion = useReducedMotionPref();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [activeNode, setActiveNode] = useState<ProjectNodeKey>("rag");
  const [activeStageId, setActiveStageId] = useState<string>(
    RAG_PIPELINE_STAGES[4].id
  );
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  const activeStage =
    RAG_PIPELINE_STAGES.find((s) => s.id === activeStageId) ??
    RAG_PIPELINE_STAGES[0];

  const { ragSystem, voiceAgent } = COMPLETED_PROJECTS;

  return (
    <section
      id="projects"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#06090F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Project Showcase · 3D Node Constellation"
          title="Interactive Systems Architecture"
          subtitle="Click any 3D construct or node pill below to glide the camera and inspect its architecture, stack, and live links."
        />

        {/* Interactive 3D Node Constellation Stage */}
        <Reveal>
          <div className="pro-card overflow-hidden rounded-3xl">
            {/* Node Selector Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                {CONSTELLATION_NODES.map((node) => {
                  const Icon = node.icon;
                  const active = activeNode === node.key;
                  return (
                    <div key={node.key} className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveNode(node.key)}
                        className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                          active
                            ? "bg-slate-900 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#090F1A] dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{node.label}</span>
                      </button>
                      {node.key === "voice" && (
                        <a
                          href={voiceAgent.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open live AI Voice Agent project"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-[11px] font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {activeNode !== "overview" && (
                <button
                  type="button"
                  onClick={() => setActiveNode("overview")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300 dark:hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Overview</span>
                </button>
              )}
            </div>

            {/* 3D Canvas Viewport */}
            {webglReady && !reducedMotion && (
              <div className="relative h-[280px] w-full bg-gradient-to-b from-slate-50/60 to-white sm:h-[340px] dark:from-[#080D17] dark:to-[#06090F]">
                <ProjectConstellationScene
                  activeKey={activeNode}
                  onSelectNode={setActiveNode}
                  isDark={isDark}
                />
                <div className="pointer-events-none absolute right-4 bottom-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Click any 3D node to focus
                </div>
              </div>
            )}

            {/* Glassmorphism Inspector Drawer */}
            <AnimatePresence mode="wait">
              {activeNode !== "overview" && (
                <motion.div
                  key={activeNode}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="glass-drawer m-4 rounded-2xl p-6 sm:m-6 sm:p-8"
                >
                  {activeNode === "rag" && (
                    <div>
                      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Completed Project
                            </span>
                            <span className="font-mono text-xs text-amber-700 dark:text-amber-300">
                              1024-dim BGE-M3 · Qdrant + BM25 · LangGraph
                            </span>
                          </div>

                          <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">
                            {ragSystem.title}
                          </h3>

                          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                            {ragSystem.description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {ragSystem.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-slate-200 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#080D17] dark:text-amber-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-5">
                          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-[#070B13]">
                            <img
                              src={ragSystem.image}
                              alt="3D visualization of Multi-University RAG Pipeline and AI Agent System"
                              className="aspect-video w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Interactive 10-Stage Architecture Flow */}
                      <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#070B13]">
                        <div className="mb-3 text-xs font-semibold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                          Architecture Flow (Click any step)
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {RAG_PIPELINE_STAGES.map((stage, idx) => {
                            const active = stage.id === activeStageId;
                            return (
                              <React.Fragment key={stage.id}>
                                <button
                                  type="button"
                                  onClick={() => setActiveStageId(stage.id)}
                                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                                    active
                                      ? "bg-slate-900 text-white dark:bg-amber-400 dark:font-semibold dark:text-slate-950"
                                      : "border border-slate-200 bg-white text-slate-700 hover:border-amber-400/60 dark:border-slate-800 dark:bg-[#0D1524] dark:text-slate-300 dark:hover:text-white"
                                  }`}
                                >
                                  {stage.label}
                                </button>
                                {idx < RAG_PIPELINE_STAGES.length - 1 && (
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-600" />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                        <p className="mt-4 text-sm text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {activeStage.label}:{" "}
                          </span>
                          {activeStage.detail}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                        {ragSystem.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <Check className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-slate-200">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                          <span className="font-semibold text-amber-900 dark:text-amber-300">
                            Planned Integration:{" "}
                          </span>
                          {ragSystem.plannedNote}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeNode === "voice" && (
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Completed Project · Live
                        </span>

                        <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">
                          {voiceAgent.title}
                        </h3>

                        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                          {voiceAgent.description}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm dark:border-slate-800 dark:bg-[#070B13]">
                          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0D1524] dark:text-white">
                            Speech-to-Text (Sarvam AI)
                          </span>
                          <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0D1524] dark:text-white">
                            LLM (Gemini)
                          </span>
                          <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0D1524] dark:text-white">
                            Text-to-Speech (Sarvam AI)
                          </span>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {voiceAgent.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                            >
                              <Check className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {voiceAgent.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#080D17] dark:text-amber-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 text-center shadow-sm dark:border-slate-800 dark:bg-[#070B13]">
                          <img
                            src={voiceAgent.image}
                            alt="3D visualization of AI Voice Agent Using Cascade Architecture"
                            className="aspect-video w-full border-b border-slate-200 object-cover dark:border-slate-800"
                          />
                          <div className="p-6">
                            <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-slate-900 dark:text-white">
                              Live Voice Agent App
                            </h4>
                            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                              Modular Hinglish conversational voice interface deployed
                              on AWS Amplify.
                            </p>
                            <a
                              href={voiceAgent.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                            >
                              <span>View Live Project</span>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeNode === "upcoming" && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30">
                          Upcoming R&amp;D Queue · Not Yet Completed
                        </span>
                        <a
                          href="#upcoming"
                          className="text-xs font-semibold text-amber-700 underline underline-offset-4 hover:text-amber-600 dark:text-amber-300"
                        >
                          Jump to full roadmap below
                        </a>
                      </div>

                      <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-slate-900 dark:text-white">
                        Upcoming Projects | Currently Exploring
                      </h3>

                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {UPCOMING_PROJECTS.map((proj) => (
                          <div
                            key={proj.id}
                            className="rounded-xl border border-dashed border-slate-300 bg-white/80 p-4 dark:border-slate-700 dark:bg-[#070B13]"
                          >
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                proj.status === "In Development"
                                  ? "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                                  : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                              }`}
                            >
                              {proj.status}
                            </span>
                            <div className="mt-2 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-slate-900 dark:text-white">
                              {proj.title}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {proj.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
