"use client";

import React from "react";
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/data/portfolio";
import { WhatsAppLogo } from "./BrandIcons";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hemant Kumar Jha on WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-white py-2 pr-4 pl-2 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-xl sm:right-6 sm:bottom-6 dark:border-slate-700 dark:bg-white dark:text-slate-950"
    >
      <WhatsAppLogo className="h-8 w-8" />
      <span className="text-xs font-semibold tracking-wide">WhatsApp</span>
    </a>
  );
}
