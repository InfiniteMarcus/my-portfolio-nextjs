import { getLocale, getTranslations } from "next-intl/server";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "../i18n/navigation";
import { getFeaturedProjects, projects } from "../data/projects";
import type { Locale } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { FeaturedProjectsGrid } from "../components/projects/FeaturedProjectsGrid";

export async function FeaturedProjectsSection() {
  const t = await getTranslations("Projects");
  const locale = (await getLocale()) as Locale;
  const featured = getFeaturedProjects(locale);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 scroll-mt-20 border-t border-white/10"
    >
      <SectionHeader
        eyebrow={t("Eyebrow")}
        title={t("Title")}
        subtitle={t("Subtitle")}
      />

      <FeaturedProjectsGrid
        projects={featured}
        locale={locale}
        labels={{
          demo: t("Demo"),
          code: t("Code"),
          details: t("Details"),
          closeModal: t("CloseModal"),
          stackLabel: t("StackLabel"),
        }}
      />

      <div className="mt-8">
        <Link
          href="/projetos"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-200 hover:text-brand-accent transition-colors"
        >
          <span>
            {t("ViewAll")} ({projects.length})
          </span>
          <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
