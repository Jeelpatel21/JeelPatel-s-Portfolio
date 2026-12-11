"use client";

import React from "react";
import { ExternalLink, Github, Lock } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { isPlaceholderUrl } from "@/data/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import { useToast } from "./ToastProvider";

interface ProjectCardProps {
  project: Project;
  onInspect: (project: Project) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const { showToast } = useToast();

  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);

  const handleLink = (url: string, label: string) => {
    if (isPlaceholderUrl(url)) {
      showToast(`Placeholder link — update ${label} in src/data/portfolio.ts`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="surface-card surface-card-interactive rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col justify-between">
      <div>
        <ProjectPreview type={project.previewType} />

        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {project.title}
              </h2>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-1">
                {project.summary}
              </p>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {project.category}
            </span>
          </div>

          <div className="mt-4">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
              Problem &amp; Solution
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.problemSolution}
            </p>
          </div>

          <div className="mt-4 p-3.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/80 border-l-2 border-emerald-500 border-y border-r border-zinc-200/80 dark:border-zinc-800/80">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
              Technical Challenge Overcome
            </h3>
            <ul className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc list-inside">
              <li>{project.challenge}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200 dark:border-zinc-700/80 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2.5">
          {hasLive && (
            <button
              type="button"
              onClick={() => handleLink(project.liveUrl!, `${project.title} Live Demo URL`)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </button>
          )}

          {hasGithub && (
            <button
              type="button"
              onClick={() => handleLink(project.githubUrl!, `${project.title} GitHub URL`)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub Repo
            </button>
          )}

          {!hasLive && !hasGithub && (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <Lock className="w-3 h-3 text-emerald-500" />
              {project.visibilityLabel || "Private Project"}
            </span>
          )}

          <button
            type="button"
            onClick={() => onInspect(project)}
            className={`${!hasLive && !hasGithub ? "flex-1" : ""} inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 hover:border-emerald-500/40 text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium transition-colors`}
          >
            {!hasLive && !hasGithub ? "View Architecture Details" : "Details"}
          </button>
        </div>
      </div>
    </article>
  );
}
