"use client";

import React from "react";
import Link from "next/link";
import { PORTFOLIO_DATA, isPlaceholderUrl } from "@/data/portfolio";
import { useToast } from "./ToastProvider";

export function Footer() {
  const { showToast } = useToast();

  const openSocial = (key: "github" | "linkedin") => {
    const url = PORTFOLIO_DATA.profile.links[key];
    if (isPlaceholderUrl(url)) {
      showToast(`Placeholder link — update ${key} in src/data/portfolio.ts`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-500">
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}. Built with Next.js &amp; Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <Link href="/projects" className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Projects</Link>
          <Link href="/experience" className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors">Experience</Link>
          <button type="button" onClick={() => openSocial("github")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            GitHub
          </button>
          <button type="button" onClick={() => openSocial("linkedin")} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            LinkedIn
          </button>
        </div>
      </div>
    </footer>
  );
}
