"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  PlugZap,
  Server,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader, useReducedMotionPref } from "./MotionPrimitives";
import { useTheme } from "./ThemeProvider";
import { ORBIT_SKILL_NODES } from "./SkillsOrbitScene";
import { SkillLogo } from "./SkillLogo";

const SkillsOrbitScene = dynamic(() => import("./SkillsOrbitScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-xs text-slate-500">
      Loading 3D Magnetic Orbit...
    </div>
  ),
});

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  "llm-engineering": BrainCircuit,
  "ai-frameworks": Layers,
  "rag-engineering": Database,
  "backend-infra": Server,
  mcp: PlugZap,
  "ml-dl": Cpu,
};

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const reducedMotion = useReducedMotionPref();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  const activeCategory = hoveredId ?? selectedId;

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="border-t border-slate-200 bg-slate-50/80 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#070B13]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills & Tech Stack · Magnetic Orbit Ring"
          title="Tools &amp; Technologies"
          subtitle="Hover or select a category to illuminate matching nodes in gold on the 3D orbital ring."
        />

        {/* 3D Magnetic Orbit Ring Stage */}
        {webglReady && !reducedMotion && (
          <div className="pro-card relative mb-8 h-[280px] w-full overflow-hidden rounded-3xl sm:h-[320px]">
            <SkillsOrbitScene
              activeCategory={activeCategory}
              isDark={isDark}
              labelRefs={labelRefs}
            />

            {/* Synchronized Orbiting Badges */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {ORBIT_SKILL_NODES.map((node, idx) => {
                const isHighlighted =
                  activeCategory === "all" || activeCategory === node.categoryId;
                return (
                  <div
                    key={node.label}
                    ref={(el) => {
                      labelRefs.current[idx] = el;
                    }}
                    className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors duration-200 ${
                      isHighlighted
                        ? activeCategory === "all"
                          ? "border border-slate-200 bg-white/90 text-slate-800 shadow-xs dark:border-slate-700 dark:bg-[#0C1322]/90 dark:text-slate-100"
                          : "border border-amber-500/60 bg-amber-400 text-slate-950 shadow-md"
                        : "border border-slate-200/60 bg-white/60 text-slate-400 dark:border-slate-800 dark:bg-[#080D17]/60 dark:text-slate-600"
                    }`}
                    style={{ left: "50%", top: "50%" }}
                  >
                    <SkillLogo
                      skill={node.label}
                      className="h-3.5 w-3.5 shrink-0"
                      onGoldBadge={isHighlighted && activeCategory !== "all"}
                    />
                    <span>{node.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Filter Tabs (hover highlights gold nodes on orbit ring) */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            onMouseEnter={() => setHoveredId("all")}
            onMouseLeave={() => setHoveredId(null)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedId === "all"
                ? "bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950"
                : "border border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0C1322] dark:text-slate-300 dark:hover:border-amber-400/60 dark:hover:text-white"
            }`}
          >
            All
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(category.id)}
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0C1322] dark:text-slate-300 dark:hover:border-amber-400/60 dark:hover:text-white"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const isHighlighted =
              hoveredId === category.id || selectedId === category.id;

            return (
              <div
                key={category.id}
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`pro-card rounded-2xl p-6 sm:p-7 ${
                  isHighlighted
                    ? "border-amber-400/70 dark:border-amber-400/60"
                    : ""
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/25">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-slate-900 dark:text-white">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={reducedMotion ? undefined : { y: -2 }}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-amber-400/60 hover:bg-amber-50/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:bg-slate-800/70 dark:hover:text-white"
                    >
                      <SkillLogo skill={skill} className="h-4 w-4 shrink-0" />
                      <span>{skill}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
