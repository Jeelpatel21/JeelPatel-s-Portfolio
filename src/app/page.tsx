"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Copy, FileDown, Github, Linkedin } from "lucide-react";
import { PORTFOLIO_DATA, isPlaceholderUrl } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { useToast } from "@/components/ToastProvider";

export default function HomePage() {
  const { showToast } = useToast();
  const { profile, projects, experience, skills } = PORTFOLIO_DATA;

  const featuredProjects = projects.slice(0, 2);
  const latestExp = experience[0];
  const totalSkills = skills.reduce((sum, g) => sum + g.items.length, 0);
  const realRolesCount = experience.filter((e) => !e.isPlaceholder).length;

  const handleExternal = (url: string, label: string) => {
    if (isPlaceholderUrl(url)) {
      showToast(`Placeholder link — update ${label} in src/data/portfolio.ts`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email} to clipboard`);
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  };

  return (
    <div className="page-fade-in space-y-14">
      {/* Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-4 sm:pt-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{profile.availability}</span>
            <span className="text-emerald-500/40">|</span>
            <span>{profile.location.split(",")[0]}, IN</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08]">
            {profile.name}
            <span className="block mt-2.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 bg-clip-text text-transparent text-2xl sm:text-3xl xl:text-[2.1rem] font-bold leading-snug">
              {profile.role}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            {profile.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 text-zinc-950 font-semibold text-sm shadow-lg shadow-emerald-500/20 transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => handleExternal(profile.links.resume, "Resume PDF URL")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700/90 bg-white dark:bg-zinc-900 hover:border-emerald-500/50 text-zinc-900 dark:text-zinc-100 font-semibold text-sm transition-all"
            >
              <FileDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Download Resume
            </button>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-200/50 dark:hover:bg-zinc-900 transition-colors"
            >
              Contact Me
            </Link>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => handleExternal(profile.links.github, "GitHub URL")}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </button>
            <span className="text-zinc-300 dark:text-zinc-800">/</span>
            <button
              type="button"
              onClick={() => handleExternal(profile.links.linkedin, "LinkedIn URL")}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </button>
            <span className="text-zinc-300 dark:text-zinc-800">/</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" /> {profile.email}
            </button>
          </div>
        </div>

        {/* Right Code Profile Card */}
        <div className="lg:col-span-5">
          <div className="surface-card rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-zinc-900/80 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">src/data/portfolio.ts</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                NEXT.JS
              </span>
            </div>

            <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-zinc-700 dark:text-zinc-300">
              <div>
                <span className="text-emerald-600 dark:text-emerald-400">export const</span>{" "}
                <span className="text-zinc-900 dark:text-zinc-100 font-semibold">engineer</span> = {"{"}
              </div>
              <div className="pl-4">name: <span className="text-amber-600 dark:text-amber-300">&quot;{profile.name}&quot;</span>,</div>
              <div className="pl-4">focus: [<span className="text-amber-600 dark:text-amber-300">&quot;Full-Stack&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;AI Workflows&quot;</span>],</div>
              <div className="pl-4">stack: [<span className="text-amber-600 dark:text-amber-300">&quot;Next.js&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;Python&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;n8n&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;SQL&quot;</span>],</div>
              <div className="pl-4">building: <span className="text-amber-600 dark:text-amber-300">&quot;HireFlow AI&quot;</span>,</div>
              <div className="pl-4">agency: <span className="text-amber-600 dark:text-amber-300">&quot;Phantomcloud&quot;</span>,</div>
              <div className="pl-4">available: <span className="text-emerald-600 dark:text-emerald-400">true</span></div>
              <div>{"};"}</div>
            </div>

            <div className="px-5 py-3.5 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/80 dark:bg-zinc-950/50 grid grid-cols-3 gap-2 text-center">
              <Link href="/projects" className="py-1.5 rounded-lg hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors">
                <span className="block font-mono text-sm font-bold text-zinc-950 dark:text-zinc-50">{projects.length}</span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">Projects</span>
              </Link>
              <Link href="/experience" className="py-1.5 rounded-lg hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors">
                <span className="block font-mono text-sm font-bold text-zinc-950 dark:text-zinc-50">{realRolesCount}+</span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">Roles</span>
              </Link>
              <Link href="/skills" className="py-1.5 rounded-lg hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors">
                <span className="block font-mono text-sm font-bold text-zinc-950 dark:text-zinc-50">{totalSkills}</span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">Tech Stack</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Highlights */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
              Explore Portfolio
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mt-1">
              Featured Highlights
            </h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            All Projects <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {featuredProjects.map((proj) => (
            <article key={proj.id} className="md:col-span-6 surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
              <ProjectPreview type={proj.previewType} />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">{proj.title}</h3>
                    <span className="px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{proj.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 3).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/90 font-mono text-[10px] text-zinc-600 dark:text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link href="/projects" className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline shrink-0">
                    View <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}

          <div className="md:col-span-7 surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                  Latest Experience
                </span>
                <span className="font-mono text-xs text-zinc-500">{latestExp.dates}</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                {latestExp.role} · {latestExp.company}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {latestExp.bullets[0]}
              </p>
            </div>
            <div className="mt-5">
              <Link href="/experience" className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                Full Experience Timeline <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                Core Stack
              </span>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-2">
                Full-Stack &amp; AI Automation
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["Next.js", "React", "Python", "n8n", "PostgreSQL", "AWS"].map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/70 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <Link href="/skills" className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                Explore All Skills <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
