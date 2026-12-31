"use client";

import React from "react";
import { UPCOMING_PROJECTS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function UpcomingProjectsSection() {
  return (
    <section
      id="upcoming"
      className="border-t border-slate-200 bg-slate-50/80 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#070B13]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Future Roadmap"
          title="Upcoming Projects | Currently Exploring"
          subtitle="Planned AI systems and active explorations — clearly separated from completed projects."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_PROJECTS.map((project, idx) => {
            const isInDev = project.status === "In Development";
            return (
              <Reveal key={project.id} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white shadow-xs transition-colors hover:border-amber-400/70 dark:border-slate-700 dark:bg-[#0C1322] dark:hover:border-amber-400/50">
                  <div>
                    <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#080D17]">
                      <img
                        src={project.image}
                        alt={`3D concept visual for ${project.title}`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <span
                        className={`absolute top-3 left-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-sm ${
                          isInDev
                            ? "bg-amber-50/95 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/40"
                            : "bg-indigo-50/95 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-200 dark:ring-indigo-400/40"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {project.plannedFeatures.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
