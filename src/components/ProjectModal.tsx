"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-white/15 bg-zinc-950 p-6 text-zinc-100 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-blue-400">
              <span>{project.category}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">{project.period}</span>
            </div>
            <h3 className="mt-1.5 text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Tutup modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        <div className="mt-5 space-y-2">
          <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            Sorotan Implementasi
          </p>
          <ul className="space-y-2 text-sm text-zinc-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/10"
          >
            Tutup
          </button>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <ExternalLink className="h-4 w-4" />
              Buka Repositori
            </a>
          )}
        </div>
      </div>
    </div>
  );
}