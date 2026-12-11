"use client";

import React, { useState } from "react";
import { Check, Copy, Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { PORTFOLIO_DATA, isPlaceholderUrl } from "@/data/portfolio";
import { useToast } from "@/components/ToastProvider";

export default function ContactPage() {
  const { showToast } = useToast();
  const { profile } = PORTFOLIO_DATA;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast(`Copied ${profile.email} to clipboard`);
    setTimeout(() => setCopied(false), 2200);
  };

  const openSocial = (key: "github" | "linkedin") => {
    const url = profile.links[key];
    if (isPlaceholderUrl(url)) {
      showToast(`Placeholder link — update ${key} in src/data/portfolio.ts`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: "error", text: "Please fill in your name, email, and message before sending." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Unable to send message right now. Please email directly.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text: `Thanks, ${name.trim()}! Your message has been sent and logged.`,
      });
      setName("");
      setEmail("");
      setMessage("");
      showToast("Message sent successfully!");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending. Please try again or email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-fade-in space-y-8">
      <div className="pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
          <Mail className="w-3.5 h-3.5" /> 05 / Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mt-2">
          Let&apos;s Build Something Useful
        </h1>
        <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Open to full-stack engineering roles, AI automation builds, and select freelance engagements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-2">
              Direct Email
            </span>
            <p className="font-mono text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 break-all mb-4">
              {profile.email}
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 hover:bg-emerald-500 dark:hover:bg-emerald-400 text-zinc-50 dark:text-zinc-950 font-mono text-xs font-semibold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied!" : "Copy Email"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => openSocial("github")}
              className="surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 text-left"
            >
              <Github className="w-5 h-5 text-zinc-900 dark:text-zinc-100 mb-3" />
              <span className="block text-sm font-bold text-zinc-950 dark:text-zinc-50">GitHub</span>
              <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">Code &amp; Repos</span>
            </button>

            <button
              type="button"
              onClick={() => openSocial("linkedin")}
              className="surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 text-left"
            >
              <Linkedin className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mb-3" />
              <span className="block text-sm font-bold text-zinc-950 dark:text-zinc-50">LinkedIn</span>
              <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">Network &amp; DMs</span>
            </button>
          </div>

          <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-2.5 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Phone</span>
              <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="text-zinc-900 dark:text-zinc-100 hover:text-emerald-500 font-medium transition-colors">
                {profile.phone}
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Location</span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium">{profile.location} (IST)</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  disabled={submitting}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700/90 bg-zinc-50 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  disabled={submitting}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700/90 bg-zinc-50 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                disabled={submitting}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick overview of the role, automation workflow, or web project you'd like to discuss..."
                className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700/90 bg-zinc-50 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-y disabled:opacity-60"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-3 text-sm border ${
                  feedback.type === "error"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex items-center justify-between gap-4 flex-wrap pt-1">
              <span className="text-xs font-mono text-zinc-500">Typical response time: &lt; 24 hours</span>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 text-zinc-950 font-semibold text-sm shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
