import { getLocale, getTranslations } from "next-intl/server";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "../i18n/navigation";
import { eventAppearances, getFeaturedEvents } from "../data/events";
import type { Locale } from "../data/profile";
import { SectionHeader } from "../components/ui/SectionHeader";
import { EventCard } from "../components/events/EventCard";

export async function EventsHighlightSection() {
  const t = await getTranslations("Events");
  const locale = (await getLocale()) as Locale;
  const featured = getFeaturedEvents(locale).slice(0, 3);

  return (
    <section
      id="events"
      className="py-16 sm:py-20 scroll-mt-20 border-t border-white/10"
    >
      <SectionHeader
        eyebrow={t("Eyebrow")}
        title={t("Title")}
        subtitle={t("Subtitle")}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {featured.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            locale={locale}
            roleLabel={t(`RoleLabels.${event.role}`)}
            actionLabel={
              event.actionType
                ? t(`ActionLabels.${event.actionType}`)
                : undefined
            }
          />
        ))}
      </div>

      <div className="mt-8">
        <Link
          href="/eventos"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-200 hover:text-brand-accent transition-colors"
        >
          <span>
            {t("ViewAll")} ({eventAppearances.length})
          </span>
          <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
