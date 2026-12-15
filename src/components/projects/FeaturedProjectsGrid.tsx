"use client";

import { useState } from "react";
import type { Project } from "../../data/projects";
import type { Locale } from "../../data/profile";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type Props = {
  projects: Project[];
  locale: Locale;
  labels: {
    demo: string;
    code: string;
    details: string;
    closeModal: string;
    stackLabel: string;
  };
};

export function FeaturedProjectsGrid({ projects, locale, labels }: Props) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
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
    </>
  );
}
