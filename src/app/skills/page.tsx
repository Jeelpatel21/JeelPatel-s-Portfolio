import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Cloud, Cpu, Database, Layout } from "lucide-react";
import { PORTFOLIO_DATA, type SkillGroup } from "@/data/portfolio";

const ICONS: Record<SkillGroup["icon"], React.ComponentType<{ className?: string }>> = {
  layout: Layout,
  database: Database,
  cpu: Cpu,
  cloud: Cloud,
};

export default function SkillsPage() {
  return (
    <div className="page-fade-in space-y-8">
      <div className="pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
          <Cpu className="w-3.5 h-3.5" /> 03 / Core Stack
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mt-2">
          Technical Skills
        </h1>
        <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Tools, frameworks, and platforms I use in production. Click any skill badge to filter related projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.skills.map((group) => {
          const Icon = ICONS[group.icon];
          return (
            <div key={group.category} className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">{group.category}</h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{group.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const query = encodeURIComponent(skill.split(" ")[0]);
                    return (
                      <Link
                        key={skill}
                        href={`/projects?q=${query}`}
                        className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 font-mono text-xs text-zinc-800 dark:text-zinc-200 transition-colors"
                      >
                        {skill}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">Workflow &amp; Daily Tooling</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Environment and productivity tools used across projects.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_DATA.tooling.map((tool) => (
            <span key={tool} className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-700 dark:text-zinc-300">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
        <Link href="/experience" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50">
          <ArrowLeft className="w-4 h-4" /> Previous: Experience
        </Link>
        <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
          Next: About Me <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
