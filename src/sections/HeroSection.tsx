import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";
import { Link } from "../i18n/navigation";
import { profileInfo, type Locale } from "../data/profile";
import { parseRichText } from "../utils/richText";

export async function HeroSection() {
  const t = await getTranslations("Hero");
  const locale = (await getLocale()) as Locale;

  const primaryResume = profileInfo.resumeFiles[locale];
  const secondaryResume =
    locale === "pt" ? profileInfo.resumeFiles.en : profileInfo.resumeFiles.pt;
  const secondaryResumeLabel =
    locale === "pt" ? t("CtaResumeEn") : t("CtaResumePt");

  return (
    <section className="relative pt-12 pb-10 sm:pt-20 sm:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-full max-w-[640px] rounded-full bg-brand-primary/10 blur-3xl"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-10 items-center">
        <div className="space-y-6">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-brand-accent">
            {t("Eyebrow")}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase">
            {t("Title")}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-200 leading-relaxed">
            {parseRichText(t("Subtitle"))}
          </p>

          <p className="text-base text-zinc-400 leading-relaxed">
            {parseRichText(t("Description"))}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projetos"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary hover:bg-brand-secondary px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>{t("CtaProjects")}</span>
              <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <a
              href={primaryResume}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 hover:bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors"
            >
              <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("CtaResume")}</span>
            </a>

            <a
              href={secondaryResume}
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-transparent hover:border-zinc-100 px-3 py-2.5 text-xs font-mono text-zinc-200 hover:text-white transition-colors"
            >
              <FaDownload className="w-3 h-3" aria-hidden="true" />
              <span>{secondaryResumeLabel}</span>
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/InfiniteMarcus"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-white/10 bg-brand-surface text-zinc-300 hover:text-white hover:border-brand-primary/50 transition-colors"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/marcus-natrielli/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-white/10 bg-brand-surface text-zinc-300 hover:text-white hover:border-brand-primary/50 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex justify-start lg:justify-end">
          <div className="relative w-64 sm:w-72 lg:w-[340px] xl:w-[360px] aspect-square rounded-2xl overflow-hidden border border-white/15 bg-brand-surface shadow-2xl">
            <Image
              src="/images/photo.jpg"
              alt={t("PhotoAlt")}
              fill
              priority
              sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 360px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 bg-brand-surface/70 px-5 py-4">
          <p className="font-mono text-2xl font-bold text-brand-accent">
            {t("Metrics.ExperienceValue")}
          </p>
          <p className="mt-1 text-sm text-white">
            {t("Metrics.ExperienceLabel")}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-brand-surface/70 px-5 py-4">
          <p className="font-mono text-2xl font-bold text-brand-accent">
            {t("Metrics.EventsValue")}
          </p>
          <p className="mt-1 text-sm text-white">{t("Metrics.EventsLabel")}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-brand-surface/70 px-5 py-4">
          <p className="font-mono text-2xl font-bold text-brand-accent">
            {t("Metrics.CommunityValue")}
          </p>
          <p className="mt-1 text-sm text-white">
            {t("Metrics.CommunityLabel")}
          </p>
        </div>
      </div>
    </section>
  );
}
