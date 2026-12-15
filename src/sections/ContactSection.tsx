import { getTranslations } from "next-intl/server";
import type { IconType } from "react-icons";
import {
  FaDownload,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { contacts, profileInfo, type SocialIconName } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { CopyButton } from "../components/contact/CopyButton";

const iconMap: Record<SocialIconName, IconType> = {
  facebook: FaFacebook,
  x: FaXTwitter,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  instagram: FaInstagram,
  github: FaGithub,
  email: FaEnvelope,
};

export async function ContactSection() {
  const t = await getTranslations("Contact");

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 scroll-mt-20 border-t border-white/10"
    >
      <SectionHeader
        eyebrow={t("Eyebrow")}
        title={t("Title")}
        subtitle={t("Subtitle")}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/10 bg-brand-surface p-6 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-lg font-semibold text-zinc-100 mb-4">
              {t("ResumeTitle")}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={profileInfo.resumeFiles.pt}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary hover:bg-brand-secondary px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t("DownloadPt")}</span>
              </a>
              <a
                href={profileInfo.resumeFiles.en}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 hover:bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors"
              >
                <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t("DownloadEn")}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-brand-surface p-6 space-y-5">
          <h3 className="text-lg font-semibold text-zinc-100">
            {t("DirectContact")}
          </h3>

          <div className="space-y-3">
            <CopyButton
              value={profileInfo.email}
              icon="email"
              label={t("Copy")}
              ariaLabel={t("CopyEmail")}
              copiedLabel={t("Copied")}
            />
            <CopyButton
              value={profileInfo.discord}
              icon="discord"
              label={t("Copy")}
              ariaLabel={t("CopyDiscord")}
              copiedLabel={t("Copied")}
            />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {contacts.map((contact) => {
              const IconComp = iconMap[contact.icon];
              const isExternal = contact.href.startsWith("http");
              return (
                <a
                  key={contact.icon}
                  href={contact.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={contact.alt}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 bg-brand-elevated text-zinc-300 hover:text-white hover:border-brand-primary/50 transition-colors"
                >
                  <IconComp className="w-4 h-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
