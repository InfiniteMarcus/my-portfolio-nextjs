import { getLocale, getTranslations } from "next-intl/server";
import { workExperiences, educationItems } from "../data/experience";
import type { Locale } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { ExperienceTabs } from "../components/experience/ExperienceTabs";

export async function ExperienceSection() {
  const t = await getTranslations("Experience");
  const locale = (await getLocale()) as Locale;

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 scroll-mt-20 border-t border-white/10"
    >
      <SectionHeader
        eyebrow={t("Eyebrow")}
        title={t("Title")}
        subtitle={t("Subtitle")}
      />

      <ExperienceTabs
        works={workExperiences}
        education={educationItems}
        locale={locale}
        labels={{
          workTab: t("WorkTitle"),
          educationTab: t("EducationTitle"),
          viewCertificate: t("ViewCertificate"),
          expandDetails: t("ExpandDetails"),
          collapseDetails: t("CollapseDetails"),
        }}
      />
    </section>
  );
}
