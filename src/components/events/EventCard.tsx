import {
  FaArrowUpRightFromSquare,
  FaMicrophoneLines,
  FaPeopleGroup,
  FaPlay,
  FaFileLines,
} from "react-icons/fa6";
import type {
  EventAppearance,
  EventActionType,
  EventRole,
} from "../../data/events";
import type { Locale } from "../../data/profile";
import { Badge } from "../ui/Badge";

type Props = {
  event: EventAppearance;
  locale: Locale;
  roleLabel: string;
  actionLabel?: string;
};

const roleVariant: Record<EventRole, "accent" | "default" | "inverted"> = {
  speaker: "accent",
  host: "inverted",
  organizer: "default",
};

function ActionIcon({ type }: { type?: EventActionType }) {
  switch (type) {
    case "video":
      return <FaPlay className="w-3 h-3" aria-hidden="true" />;
    case "slides":
      return <FaFileLines className="w-3.5 h-3.5" aria-hidden="true" />;
    default:
      return (
        <FaArrowUpRightFromSquare className="w-3 h-3" aria-hidden="true" />
      );
  }
}

export function EventCard({ event, locale, roleLabel, actionLabel }: Props) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-brand-surface p-5 transition-all duration-200 hover:border-brand-primary/40 hover:bg-brand-elevated">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <Badge variant={roleVariant[event.role]} className="gap-1.5">
            {event.role === "organizer" ? (
              <FaPeopleGroup className="w-3 h-3" aria-hidden="true" />
            ) : (
              <FaMicrophoneLines className="w-3 h-3" aria-hidden="true" />
            )}
            <span>{roleLabel}</span>
          </Badge>
          <span className="font-mono text-xs text-zinc-400">{event.year}</span>
        </div>

        <p className="font-mono text-xs text-brand-accent mb-1">
          {typeof event.eventName === "string"
            ? event.eventName
            : event.eventName[locale]}
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-zinc-100 leading-snug">
          {event.title[locale]}
        </h3>

        {event.subtitle && (
          <p className="mt-1.5 text-sm text-zinc-400">
            {event.subtitle[locale]}
          </p>
        )}
      </div>

      {event.url && actionLabel && (
        <div className="mt-4 pt-3 border-t border-white/5">
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-brand-accent transition-colors"
          >
            <ActionIcon type={event.actionType} />
            <span>{actionLabel}</span>
          </a>
        </div>
      )}
    </article>
  );
}
