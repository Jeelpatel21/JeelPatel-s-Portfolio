import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers, User, Workflow, Zap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function AboutPage() {
  const { profile, about } = PORTFOLIO_DATA;

  return (
    <div className="page-fade-in space-y-8">
      <div className="pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
          <User className="w-3.5 h-3.5" /> 04 / Background
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mt-2">
          About Me
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 space-y-5 text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                <Zap className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">Speed &amp; Clarity</h2>
              <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Interfaces should feel instant, scannable, and free of visual noise.
              </p>
            </div>

            <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                <Workflow className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">Automation First</h2>
              <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                If a team repeats a manual step twice, build a reliable pipeline for it.
              </p>
            </div>

            <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                <Layers className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">End-to-End Craft</h2>
              <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Comfortable owning database schemas, webhooks, and UI polish together.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Profile Snapshot + Currently Building */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-5">
          <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                  Profile Snapshot
                </span>
                <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">{profile.name}</h2>
              </div>
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-zinc-950 font-mono font-bold text-sm flex items-center justify-center shadow-sm shadow-emerald-500/20">
                {profile.initials}
              </span>
            </div>

            <dl className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500 dark:text-zinc-400">Location</dt>
                <dd className="text-zinc-900 dark:text-zinc-100 font-medium">{profile.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500 dark:text-zinc-400">Education</dt>
                <dd className="text-zinc-900 dark:text-zinc-100 font-medium">B.Voc IT (Sem 4)</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500 dark:text-zinc-400">Recognition</dt>
                <dd className="text-emerald-600 dark:text-emerald-400 font-medium">Intern of the Week</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-zinc-500 dark:text-zinc-400">Languages</dt>
                <dd className="text-zinc-900 dark:text-zinc-100 font-medium">{profile.languages.join(" · ")}</dd>
              </div>
            </dl>
          </div>

          <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Currently Building
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
            <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50">HireFlow AI &amp; Phantomcloud</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Refining recruitment analytics interfaces and shipping automated AI workflows for growing teams.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
        <Link href="/skills" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50">
          <ArrowLeft className="w-4 h-4" /> Previous: Skills
        </Link>
        <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
          Next: Contact <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
