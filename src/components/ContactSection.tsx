"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppLogo } from "./BrandIcons";
import {
  PROFILE,
  WHATSAPP_MESSAGES,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "sent-endpoint" | "opened-mailto" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    if (endpoint) {
      try {
        setSubmitState("submitting");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error("Failed to send");
        setSubmitState("sent-endpoint");
        setStatusMessage("Your message has been sent successfully.");
        setForm({ name: "", email: "", subject: "", message: "" });
        return;
      } catch {
        setSubmitState("error");
        setStatusMessage(
          "Could not reach the email service. Please use the direct email link or WhatsApp."
        );
        return;
      }
    }

    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");

    window.location.href = buildMailtoUrl(form.subject.trim(), body);
    setSubmitState("opened-mailto");
    setStatusMessage(
      `Opened your email app addressed to ${PROFILE.contact.email}.`
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-white py-20 sm:py-24 dark:border-slate-800/70 dark:bg-[#06090F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Reach out via WhatsApp for quick mentorship or project enquiries, or send an email below."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="pro-card rounded-2xl p-6 sm:p-8">
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-400" />
                  <div>
                    <div className="text-xs text-slate-500">
                      Phone / WhatsApp
                    </div>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-slate-900 hover:text-sky-700 dark:text-white dark:hover:text-cyan-300"
                    >
                      {PROFILE.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-400" />
                    <div>
                      <div className="text-xs text-slate-500">Email</div>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="break-all font-semibold text-slate-900 hover:text-sky-700 dark:text-white dark:hover:text-cyan-300"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-cyan-400" />
                  <div>
                    <div className="text-xs text-slate-500">Location</div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-2.5 border-t border-slate-200 pt-6 dark:border-slate-800">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.project)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  <WhatsAppLogo className="h-5 w-5" />
                  <span>WhatsApp for Project Enquiry</span>
                </a>

                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.mentorship)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  <WhatsAppLogo className="h-5 w-5" />
                  <span>WhatsApp for Student Mentorship</span>
                </a>
              </div>

              <div className="mt-6 flex gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-4 w-4 text-sky-700 dark:text-cyan-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>

                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#090F1A] dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4 text-slate-900 dark:text-white" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="pro-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-800 dark:bg-[#070B12] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-800 dark:bg-[#070B12] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="AI project, mentorship, or consultation"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-800 dark:bg-[#070B12] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your project or question..."
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-800 dark:bg-[#070B12] dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border p-3 text-xs ${
                    submitState === "error"
                      ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
                      : "border-sky-200 bg-sky-50 text-sky-900 dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-200"
                  }`}
                >
                  {statusMessage}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </button>

                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="text-xs font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900 dark:text-slate-400 dark:hover:text-cyan-300"
                >
                  mailto:{PROFILE.contact.email}
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
