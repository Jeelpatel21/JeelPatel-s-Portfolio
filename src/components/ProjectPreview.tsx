import React from "react";
import type { ProjectPreviewType } from "@/data/portfolio";

export function ProjectPreview({ type }: { type: ProjectPreviewType }) {
  if (type === "analytics") {
    return (
      <div className="h-36 px-5 pt-4 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-gradient-to-br from-emerald-500/[0.08] via-zinc-100/80 to-zinc-50 dark:from-emerald-500/[0.12] dark:via-zinc-900/90 dark:to-zinc-950 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>STAGE DISTRIBUTION</span>
          <span className="text-emerald-600 dark:text-emerald-400">7 STAGES ACTIVE</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 items-end h-16 pt-2">
          <div className="h-full rounded-t bg-emerald-500/80" />
          <div className="h-[82%] rounded-t bg-emerald-500/70" />
          <div className="h-[66%] rounded-t bg-emerald-500/60" />
          <div className="h-[52%] rounded-t bg-emerald-500/50" />
          <div className="h-[38%] rounded-t bg-emerald-500/40" />
          <div className="h-[26%] rounded-t bg-emerald-500/30" />
          <div className="h-[18%] rounded-t bg-emerald-400" />
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
          <span>Applied</span>
          <span>Screen</span>
          <span>Tech</span>
          <span>Offer</span>
        </div>
      </div>
    );
  }

  if (type === "agency") {
    return (
      <div className="h-36 px-5 pt-4 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-gradient-to-br from-teal-500/[0.08] via-zinc-100/80 to-zinc-50 dark:from-teal-500/[0.12] dark:via-zinc-900/90 dark:to-zinc-950 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] text-zinc-600 dark:text-zinc-300">phantomcloud.co.in</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-zinc-200/80 dark:bg-zinc-800 font-mono text-[9px] text-zinc-600 dark:text-zinc-400">
            SCOPE ESTIMATOR
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70">
            <div className="w-8 h-1.5 rounded bg-emerald-500/70 mb-1.5" />
            <div className="w-full h-1 rounded bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <div className="p-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10">
            <div className="w-10 h-1.5 rounded bg-emerald-500 mb-1.5" />
            <div className="w-full h-1 rounded bg-emerald-500/40" />
          </div>
          <div className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70">
            <div className="w-7 h-1.5 rounded bg-zinc-400 dark:bg-zinc-600 mb-1.5" />
            <div className="w-full h-1 rounded bg-zinc-300 dark:bg-zinc-700" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "pipeline") {
    return (
      <div className="h-36 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-gradient-to-br from-emerald-500/[0.09] via-zinc-100/80 to-zinc-50 dark:from-emerald-500/[0.12] dark:via-zinc-900/90 dark:to-zinc-950 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>N8N WORKFLOW ENGINE</span>
          <span className="text-emerald-600 dark:text-emerald-400">200 OK</span>
        </div>
        <div className="flex items-center justify-between gap-2 my-auto">
          <div className="px-2.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 font-mono text-[10px] text-zinc-700 dark:text-zinc-200">
            Webhook
          </div>
          <div className="flex-1 h-px bg-emerald-500/50" />
          <div className="px-2.5 py-2 rounded-lg border border-emerald-500/50 bg-emerald-500/15 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold">
            Gemini AI
          </div>
          <div className="flex-1 h-px bg-emerald-500/50" />
          <div className="px-2.5 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 font-mono text-[10px] text-zinc-700 dark:text-zinc-200">
            Postgres
          </div>
        </div>
        <div className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
          Idempotent upsert · Zero duplicates
        </div>
      </div>
    );
  }

  return (
    <div className="h-32 px-5 py-4 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-gradient-to-br from-emerald-500/10 to-transparent flex items-end">
      <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">Production Build</span>
    </div>
  );
}
