import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaGithub,
} from "react-icons/fa6";
import {
  formatProjectPeriod,
  projectCategoryLabels,
  type Project,
} from "../../data/projects";
import type { Locale } from "../../data/profile";
import { Badge } from "../ui/Badge";

const MAX_VISIBLE_STACK = 4;

type Props = {
  project: Project;
  locale: Locale;
  demoLabel: string;
  codeLabel: string;
  detailsLabel?: string;
  onSelect?: (project: Project) => void;
};

export function ProjectCard({
  project,
  locale,
  demoLabel,
  codeLabel,
  detailsLabel,
  onSelect,
}: Props) {
  const period = formatProjectPeriod(project, locale);
  const interactive = Boolean(onSelect);
  const visibleStack = project.stack.slice(0, MAX_VISIBLE_STACK);
  const hiddenStackCount = project.stack.length - visibleStack.length;

  return (
    <article
      className={`relative group flex flex-col justify-between rounded-xl border border-white/10 bg-brand-surface p-6 transition-all duration-200 hover:border-brand-primary/50 hover:bg-brand-elevated ${
        interactive
          ? "focus-within:ring-2 focus-within:ring-brand-primary/70"
          : ""
      }`}
    >
      <div className="mb-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((cat) => (
              <Badge key={cat} variant="accent" className="font-mono">
                {projectCategoryLabels[cat][locale]}
              </Badge>
            ))}
          </div>
          {period && (
            <span className="shrink-0 text-xs font-mono text-zinc-500 pt-0.5">
              {period}
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors">
          {project.title[locale]}
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {visibleStack.map((tech) => (
            <Badge key={tech} variant="mono">
              {tech}
            </Badge>
          ))}
          {hiddenStackCount > 0 && (
            <Badge variant="mono" className="text-zinc-400">
              +{hiddenStackCount}
            </Badge>
          )}
        </div>

        {(project.demoUrl || project.repoUrl || interactive) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5 text-sm">
            <div className="flex items-center gap-4">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 font-medium text-zinc-200 hover:text-brand-accent transition-colors"
                >
                  <span>{demoLabel}</span>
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
                  className="relative z-10 inline-flex items-center gap-1.5 font-medium text-zinc-300 hover:text-brand-accent transition-colors"
                >
                  <FaGithub className="w-4 h-4" aria-hidden="true" />
                  <span>{codeLabel}</span>
                </a>
              )}
            </div>

            {interactive && detailsLabel && (
              <button
                type="button"
                onClick={() => onSelect?.(project)}
                aria-label={`${detailsLabel}: ${project.title[locale]}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-brand-accent transition-colors focus:outline-none after:absolute after:inset-0 after:z-0"
              >
                <span>{detailsLabel}</span>
                <FaArrowRight
                  className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
