"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Briefcase, FileText, GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_DATA, isPlaceholderUrl } from "@/data/portfolio";
import { useToast } from "@/components/ToastProvider";

export default function ExperiencePage() {
  const { showToast } = useToast();

  const handleResume = () => {
    const url = PORTFOLIO_DATA.profile.links.resume;
    if (isPlaceholderUrl(url)) {
      showToast("Placeholder link — update resume URL in src/data/portfolio.ts");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="page-fade-in space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
            <Briefcase className="w-3.5 h-3.5" /> 02 / Experience &amp; Education
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mt-2">
            Experience &amp; Internships
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Reverse-chronological timeline focused on AI automation systems shipped, business growth, and client deliverables.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResume}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-emerald-500/50 text-xs font-semibold text-zinc-900 dark:text-zinc-100 self-start sm:self-auto transition-colors"
        >
          <FileText className="w-4 h-4 text-emerald-500" />
          Download Resume PDF
        </button>
      </div>

      {/* Vertical Timeline */}
      <div className="relative space-y-6 before:content-[''] before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-emerald-500 before:via-zinc-300 dark:before:via-zinc-700 before:to-transparent">
        {PORTFOLIO_DATA.experience.map((item, index) => (
          <article key={item.id} className="relative pl-10">
            <span
              className={`absolute left-0 top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                index === 0
                  ? "border-emerald-500 bg-emerald-500/20 shadow-[0_0_16px_rgba(16,185,129,0.45)]"
                  : "border-zinc-400 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-950"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${index === 0 ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-500"}`} />
            </span>

            <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">{item.role}</h2>
                    <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-0.5 inline-flex items-center gap-2">
                    <span>{item.company}</span>
                    <span className="text-zinc-400">·</span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-normal text-zinc-500">
                      <MapPin className="w-3 h-3" /> {item.location}
                    </span>
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700/80 px-3 py-1 rounded-lg self-start sm:self-center">
                  {item.dates}
                </span>
              </div>

              <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Education & Recognition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
        {PORTFOLIO_DATA.education.map((edu, idx) => (
          <div key={idx} className="lg:col-span-7 surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                <GraduationCap className="w-4 h-4" /> Education
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                {edu.semester}
              </span>
            </div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">{edu.degree}</h2>
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">{edu.institution}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">{edu.details}</p>
          </div>
        ))}

        <div className="lg:col-span-5 surface-card rounded-2xl border border-emerald-500/30 p-6 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-3">
              <Award className="w-4 h-4" /> Recognition
            </span>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">Intern of the Week</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
              {PORTFOLIO_DATA.profile.award}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Languages</span>
            <span className="text-zinc-800 dark:text-zinc-200">{PORTFOLIO_DATA.profile.languages.join(" · ")}</span>
          </div>
        </div>
      </div>

      <div className="pt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50">
          <ArrowLeft className="w-4 h-4" /> Previous: Projects
        </Link>
        <Link href="/skills" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
          Next: Technical Skills <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
