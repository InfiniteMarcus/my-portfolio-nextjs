"use client";

import { useEffect, useRef } from "react";
import { FaArrowUpRightFromSquare, FaGithub, FaXmark } from "react-icons/fa6";
import {
  formatProjectPeriod,
  projectCategoryLabels,
  type Project,
} from "../../data/projects";
import type { Locale } from "../../data/profile";
import { Badge } from "../ui/Badge";

type Props = {
  project: Project | null;
  locale: Locale;
  onClose: () => void;
  labels: {
    demo: string;
    code: string;
    closeModal: string;
    stackLabel: string;
  };
};

export function ProjectModal({ project, locale, onClose, labels }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const period = formatProjectPeriod(project, locale);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-brand-surface p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.map((cat) => (
              <Badge key={cat} variant="accent" className="font-mono">
                {projectCategoryLabels[cat][locale]}
              </Badge>
            ))}
            {period && (
              <span className="ml-1 text-xs font-mono text-zinc-400">
                {period}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.closeModal}
            className="shrink-0 rounded-lg border border-white/10 bg-brand-elevated p-2 text-zinc-400 hover:border-brand-primary/50 hover:text-white transition-colors"
          >
            <FaXmark className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="project-modal-title"
          className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-3"
        >
          {project.title[locale]}
        </h2>

        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
          {project.description[locale]}
        </p>

        <div className="space-y-2.5 mb-6">
          <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500">
            {labels.stackLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="mono">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {(project.demoUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90 transition-colors"
              >
                <span>{labels.demo}</span>
                <FaArrowUpRightFromSquare
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-brand-elevated px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-brand-primary/50 hover:text-white transition-colors"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>{labels.code}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
