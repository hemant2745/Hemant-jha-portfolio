"use client";

import React from "react";
import { ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#06090F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Hemant Kumar Jha"
          subtitle={`AI Engineer · ${PROFILE.location}`}
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Portrait Card */}
          <Reveal className="lg:col-span-5">
            <div className="pro-card overflow-hidden rounded-2xl">
              <div className="relative aspect-square w-full overflow-hidden border-b border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-[#080D17]">
                <img
                  src={PROFILE.profileImage}
                  alt={`${PROFILE.name} — ${PROFILE.roleTitle}`}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="space-y-4 p-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-400" />
                  <span className="text-slate-700 dark:text-slate-200">
                    {PROFILE.location}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-400" />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {PROFILE.education.degree}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">
                      {PROFILE.education.institution}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {PROFILE.education.period}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Clean Professional Summary */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="pro-card rounded-2xl p-7 sm:p-9">
              <div className="space-y-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PROFILE.summary.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-xl font-medium leading-relaxed text-slate-900 sm:text-2xl dark:text-white"
                        : "text-slate-600 dark:text-slate-300"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
