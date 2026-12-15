import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FaChevronRight } from "react-icons/fa6";
import { Link } from "../../../i18n/navigation";
import { projects } from "../../../data/projects";
import type { Locale } from "../../../data/profile";
import { ProjectsFilterableGrid } from "../../../components/projects/ProjectsFilterableGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Projects.Page" });
  const title = t("Title");
  const description = t("Subtitle");
  const canonicalPath = locale === "pt" ? "/pt/projetos" : "/en/projects";
  const canonicalUrl = `https://marcusnatrielli.com${canonicalPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "pt-BR": "https://marcusnatrielli.com/pt/projetos",
        "en-US": "https://marcusnatrielli.com/en/projects",
        "x-default": "https://marcusnatrielli.com/pt/projetos",
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${title} | Marcus Natrielli`,
      description,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      siteName: "Marcus Natrielli",
      images: [
        {
          url: "/images/photo.jpg",
          width: 400,
          height: 400,
          alt: "Marcus Natrielli",
        },
      ],
    },
    twitter: {
      card: "summary",
      site: "@marcusnatrielli",
      creator: "@marcusnatrielli",
      title: `${title} | Marcus Natrielli`,
      description,
      images: ["/images/photo.jpg"],
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Projects");

  return (
    <div className="py-12 sm:py-16 space-y-10">
      <div className="space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-zinc-400"
        >
          <Link href="/" className="hover:text-white transition-colors">
            {t("Page.BreadcrumbHome")}
          </Link>
          <FaChevronRight
            className="w-2.5 h-2.5 text-zinc-600"
            aria-hidden="true"
          />
          <span className="text-brand-accent">
            {t("Page.BreadcrumbCurrent")}
          </span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {t("Page.Title")}
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
          {t("Page.Subtitle")}
        </p>
      </div>

      <ProjectsFilterableGrid
        projects={projects}
        locale={locale as Locale}
        labels={{
          searchPlaceholder: t("Page.SearchPlaceholder"),
          allCategories: t("Page.AllCategories"),
          emptyState: t("Page.EmptyState"),
          clearFilters: t("Page.ClearFilters"),
          demo: t("Demo"),
          code: t("Code"),
          details: t("Details"),
          closeModal: t("CloseModal"),
          stackLabel: t("StackLabel"),
        }}
      />
    </div>
  );
}
