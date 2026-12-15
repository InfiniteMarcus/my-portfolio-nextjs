"use client";

import { useMemo, useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import {
  formatProjectPeriod,
  projectCategoryLabels,
  sortProjects,
  type Project,
  type ProjectCategory,
} from "../../data/projects";
import type { Locale } from "../../data/profile";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type Props = {
  projects: Project[];
  locale: Locale;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    emptyState: string;
    clearFilters: string;
    demo: string;
    code: string;
    details: string;
    closeModal: string;
    stackLabel: string;
  };
};

const categories: ("all" | ProjectCategory)[] = [
  "all",
  "web",
  "communities",
  "automations",
  "games",
  "other",
];

export function ProjectsFilterableGrid({ projects, locale, labels }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matching = projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" ||
        project.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const period = formatProjectPeriod(project, locale);
      const haystack = [
        project.title[locale],
        project.description[locale],
        period ?? "",
        ...project.categories.map((cat) => projectCategoryLabels[cat][locale]),
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });

    return sortProjects(matching, locale);
  }, [projects, selectedCategory, query, locale]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const count =
              cat === "all"
                ? projects.length
                : projects.filter((p) => p.categories.includes(cat)).length;
            const label =
              cat === "all"
                ? labels.allCategories
                : projectCategoryLabels[cat][locale];

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-primary"
                    : "bg-brand-surface text-zinc-300 border-white/10 hover:border-brand-primary/40 hover:text-white"
                }`}
              >
                <span>{label}</span>
                <span className="font-mono text-xs opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <FaMagnifyingGlass
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            className="w-full rounded-lg border border-white/10 bg-brand-surface pl-9 pr-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-brand-primary/60"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-brand-surface p-10 text-center space-y-4">
          <p className="text-zinc-400">{labels.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="rounded-lg border border-white/15 bg-brand-elevated px-4 py-2 text-sm font-medium text-zinc-200 hover:border-brand-primary/50"
          >
            {labels.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
              demoLabel={labels.demo}
              codeLabel={labels.code}
              detailsLabel={labels.details}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
        labels={{
          demo: labels.demo,
          code: labels.code,
          closeModal: labels.closeModal,
          stackLabel: labels.stackLabel,
        }}
      />
    </div>
  );
}
