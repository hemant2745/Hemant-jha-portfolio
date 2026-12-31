"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { HERO_TECH_TAGS, PROFILE } from "@/data/portfolio";
import { useReducedMotionPref } from "./MotionPrimitives";
import { useTheme } from "./ThemeProvider";

const NeuralCoreScene = dynamic(() => import("./NeuralCoreScene"), {
  ssr: false,
  loading: () => <NeuralStaticFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NeuralStaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 320 320" className="h-60 w-60 sm:h-72 sm:w-72" aria-hidden="true">
        <circle cx="160" cy="160" r="118" fill="none" stroke="#D97706" strokeOpacity="0.32" strokeDasharray="4 8" />
        <circle cx="160" cy="160" r="82" fill="none" stroke="#1D4ED8" strokeOpacity="0.28" />
        <polygon points="160,62 245,111 245,209 160,258 75,209 75,111" fill="none" stroke="#D97706" strokeOpacity="0.48" />
        {[
          [160, 62],
          [245, 111],
          [245, 209],
          [160, 258],
          [75, 209],
          [75, 111],
          [160, 160],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx === 6 ? 6 : 4}
            fill={idx % 2 === 0 ? "#D97706" : "#0284C7"}
          />
        ))}
      </svg>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotionPref();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [webglReady, setWebglReady] = useState(true);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const mouseOffset = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }

    const checkViewport = () => setIsCompactViewport(window.innerWidth < 640);
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const handleScroll = () => {
      if (!sectionRef.current || reducedMotion) {
        scrollProgress.current = 0;
        return;
      }
      const rect = sectionRef.current.getBoundingClientRect();
      const raw = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height * 0.75, 1)));
      scrollProgress.current = raw;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current || reducedMotion) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseOffset.current = { x: nx, y: ny };
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="studio-grid-light relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            mouseOffset.current = { x: 0, y: 0 };
          }}
          className="pro-card rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-50/70 px-3.5 py-1 text-xs font-medium text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>AI Engineer · {PROFILE.location}</span>
              </div>

              <h1 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08] dark:text-white">
                {PROFILE.heroHeading}
              </h1>

              <p className="mt-3 text-sm font-medium text-amber-700 sm:text-base dark:text-amber-400">
                {PROFILE.roleTitle}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PROFILE.heroSubheading}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-amber-500/50 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-amber-400/60 dark:hover:bg-slate-800"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </div>
            </div>

            {/* Right 3D Neural Core Artifact */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto h-[320px] w-full max-w-[440px] sm:h-[380px]">
                {webglReady && !reducedMotion && !isCompactViewport ? (
                  <WebGLErrorBoundary fallback={<NeuralStaticFallback />}>
                    <NeuralCoreScene
                      mouseOffset={mouseOffset}
                      scrollProgress={scrollProgress}
                      isDark={isDark}
                    />
                  </WebGLErrorBoundary>
                ) : (
                  <NeuralStaticFallback />
                )}
              </div>
            </div>
          </div>

          {/* Core Technologies Bar */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              {HERO_TECH_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
