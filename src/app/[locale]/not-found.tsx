import { getTranslations } from "next-intl/server";
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from "../../i18n/navigation";

export default async function NotFoundPage() {
  const t = await getTranslations("NotFound");

  return (
    <section className="py-24 sm:py-32 flex flex-col items-start gap-6 max-w-xl">
      <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-brand-accent">
        {t("Eyebrow")}
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
        {t("Title")}
      </h1>
      <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
        {t("Description")}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-brand-primary hover:bg-brand-secondary px-5 py-2.5 text-sm font-semibold text-white transition-colors"
      >
        <FaArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{t("BackHome")}</span>
      </Link>
    </section>
  );
}
