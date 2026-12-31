"use client";

import React from "react";
import { Check, Mail, Sparkles } from "lucide-react";
import { WhatsAppLogo } from "./BrandIcons";
import {
  MENTORSHIP_AUDIENCE,
  MENTORSHIP_TOPICS,
  WHATSAPP_MESSAGES,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function MentorshipSection() {
  const whatsappMentorshipUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.mentorship);
  const whatsappProjectUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.project);
  const emailMentorshipUrl = buildMailtoUrl(
    "AI Engineering Mentorship / Project Guidance",
    "Hi Hemant,\n\nI visited your portfolio and would like guidance on learning AI Engineering / building an AI project.\n"
  );

  return (
    <section
      id="mentorship"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#06090F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Student Mentorship"
          title="Want to Learn AI Engineering?"
          subtitle="Let's build your future in Artificial Intelligence together."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="pro-card rounded-2xl p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-slate-900 dark:text-white">
                Built for Students &amp; Beginners
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {MENTORSHIP_AUDIENCE.map((audience) => (
                  <span
                    key={audience}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300"
                  >
                    {audience}
                  </span>
                ))}
              </div>

              <div className="mt-7 space-y-3">
                <a
                  href={whatsappMentorshipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  <WhatsAppLogo className="h-5 w-5" />
                  <span>Connect on WhatsApp</span>
                </a>

                <a
                  href={whatsappProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-400/10 dark:text-amber-200 dark:hover:bg-amber-400/20"
                >
                  <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                  <span>Discuss an AI Project</span>
                </a>

                <a
                  href={emailMentorshipUrl}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </a>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                Note: Independent mentorship and project guidance only — no
                certified courses, official university affiliations, or
                guaranteed placements.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="pro-card rounded-2xl p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-slate-900 dark:text-white">
                Areas of Guidance
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {MENTORSHIP_TOPICS.map((topic) => (
                  <div key={topic.title} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {topic.title}
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {topic.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
