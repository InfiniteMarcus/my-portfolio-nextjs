import { getLocale, getTranslations } from "next-intl/server";
import { skillCategories, sortSkills } from "../data/skills";
import type { Locale } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SkillsMarquee } from "../components/skills/SkillsMarquee";

export async function SkillsSection() {
  const t = await getTranslations("Skills");
  const locale = (await getLocale()) as Locale;

  const categories = skillCategories.map((category) => ({
    id: category.id,
    title: category.title[locale],
    items: sortSkills(category.items),
  }));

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

      <SkillsMarquee
        categories={categories}
        coreLabel={t("CoreLabel")}
        prevLabel={t("PrevCategories")}
        nextLabel={t("NextCategories")}
      />
    </section>
  );
}
