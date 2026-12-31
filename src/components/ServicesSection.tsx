"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Bot,
  Check,
  Cpu,
  Database,
  Mail,
  MessageSquare,
  Mic,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { WhatsAppLogo } from "./BrandIcons";
import {
  FREELANCE_SERVICES,
  buildMailtoUrl,
  buildWhatsAppUrl,
  type ServiceItem,
} from "@/data/portfolio";
import { Reveal, SectionHeader, useReducedMotionPref } from "./MotionPrimitives";

const Service3DVisual = dynamic(() => import("./Service3DVisual"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-[#080D17]" />
  ),
});

const SERVICE_ICONS: Record<
  ServiceItem["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  bot: Bot,
  database: Database,
  mic: Mic,
  workflow: Workflow,
  message: MessageSquare,
  cpu: Cpu,
  server: Server,
  sparkles: Sparkles,
};

export function ServicesSection() {
  const reducedMotion = useReducedMotionPref();
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Custom RAG Applications",
  ]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const briefSummary =
    selectedServices.length > 0
      ? selectedServices.join(", ")
      : "General AI Development";

  const briefWhatsAppUrl = buildWhatsAppUrl(
    `Hi Hemant, I visited your portfolio and would like to submit a project brief for: ${briefSummary}.`
  );

  const briefEmailUrl = buildMailtoUrl(
    `Project Brief: ${briefSummary}`,
    `Hi Hemant,\n\nI would like to discuss an AI project covering:\n- ${selectedServices.join(
      "\n- "
    )}\n\nProject details:\n`
  );

  return (
    <section
      id="services"
      className="border-t border-slate-200 bg-slate-50/80 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#070B13]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Freelance Services"
          title="What I Can Build For You"
          subtitle="Select a service to enquire directly on WhatsApp, or choose multiple capabilities below to send a tailored project brief."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FREELANCE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const serviceWhatsAppUrl = buildWhatsAppUrl(
              `Hi Hemant, I visited your portfolio and would like to discuss a ${service.title} project.`
            );
            const isHovered = hoveredServiceId === service.id;

            return (
              <motion.article
                key={service.id}
                onMouseEnter={() => setHoveredServiceId(service.id)}
                onMouseLeave={() => setHoveredServiceId(null)}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className="pro-card flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  {/* Dedicated 3D Visual Header for Every Service */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-100 via-white to-slate-50 dark:border-slate-800 dark:from-[#0B1220] dark:via-[#080D17] dark:to-[#0C1322]">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={`3D visualization of ${service.title}`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : service.sceneKind ? (
                      <Service3DVisual
                        kind={service.sceneKind}
                        hovered={isHovered}
                      />
                    ) : null}

                    <div className="pointer-events-none absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-amber-700 shadow-xs ring-1 ring-slate-200/80 backdrop-blur-xs dark:bg-[#0B111C]/90 dark:text-amber-400 dark:ring-slate-700">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="p-5 pb-0">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-slate-900 dark:text-white">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                  >
                    <WhatsAppLogo className="h-4 w-4" />
                    <span>Contact on WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean Quick Project Brief Builder */}
        <Reveal delay={0.05} className="mt-10">
          <div className="pro-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/30">
                  Quick Project Brief
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-slate-900 dark:text-white">
                  Build Your Project Scope
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Select the services you need and send your brief directly via WhatsApp or Email.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {FREELANCE_SERVICES.map((service) => {
                    const selected = selectedServices.includes(service.title);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => toggleService(service.title)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "bg-slate-900 font-semibold text-white dark:bg-amber-400 dark:text-slate-950"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#080D17] dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-white"
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                        <span>{service.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
                <a
                  href={briefWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span>Send Brief on WhatsApp</span>
                </a>
                <a
                  href={briefEmailUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Brief via Email</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
