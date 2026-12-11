"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, FolderGit2, Search, SearchX } from "lucide-react";
import { PORTFOLIO_DATA, type Project } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";

function ProjectsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_DATA.projects.filter((p) => {
      const matchesCat = activeCategory === "All" || p.category === activeCategory;
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="page-fade-in space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
            <FolderGit2 className="w-3.5 h-3.5" /> 01 / Projects
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 mt-2">
            Featured Projects
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Production web applications, SaaS dashboards, and automated pipelines—highlighting the problem solved and key engineering hurdle overcome.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech or name..."
              aria-label="Search projects"
              className="w-full sm:w-52 pl-8 pr-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onInspect={setSelectedProject} />
          ))}
        </div>
      ) : (
        <div className="surface-card rounded-2xl border border-zinc-200 dark:border-zinc-800 p-12 text-center">
          <SearchX className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">No matching projects found</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Try clearing your search or switching category filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      <div className="pt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50">
          <ArrowLeft className="w-4 h-4" /> Back to Overview
        </Link>
        <Link href="/experience" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
          Next: Experience <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="py-12 font-mono text-xs text-zinc-500">Loading projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}
