import { getLocale, getTranslations } from "next-intl/server";
import { skillCategories, sortSkills } from "../data/skills";
import type { Locale } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Badge } from "../components/ui/Badge";

export async function SkillsSection() {
  const t = await getTranslations("Skills");
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 scroll-mt-20 border-t border-white/10"
    >
      <SectionHeader
        eyebrow={t("Eyebrow")}
        title={t("Title")}
        subtitle={t("Subtitle")}
      />

      <p className="mb-5 text-xs font-mono text-zinc-500 flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
        <span>{t("CoreLabel")}</span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border border-white/10 bg-brand-surface p-5"
          >
            <h3 className="text-base font-semibold text-zinc-100 mb-4">
              {category.title[locale]}
            </h3>

            <div className="flex flex-wrap gap-2">
              {sortSkills(category.items).map((skill) => (
                <Badge
                  key={skill.name}
                  variant={skill.core ? "accent" : "mono"}
                  className="font-mono"
                >
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
