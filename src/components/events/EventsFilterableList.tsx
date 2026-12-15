"use client";

import { useMemo, useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import type { EventAppearance, EventRole } from "../../data/events";
import type { Locale } from "../../data/profile";
import { EventCard } from "./EventCard";

type Props = {
  events: EventAppearance[];
  locale: Locale;
  labels: {
    searchPlaceholder: string;
    allRoles: string;
    emptyState: string;
    clearFilters: string;
    roles: Record<EventRole, string>;
    actions: {
      video: string;
      slides: string;
      post: string;
      event: string;
      credential: string;
    };
  };
};

const roles: ("all" | EventRole)[] = ["all", "speaker", "host", "organizer"];

export function EventsFilterableList({ events, locale, labels }: Props) {
  const [selectedRole, setSelectedRole] = useState<"all" | EventRole>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return events.filter((event) => {
      const matchesRole = selectedRole === "all" || event.role === selectedRole;
      if (!matchesRole) return false;
      if (!normalizedQuery) return true;

      const eventName =
        typeof event.eventName === "string"
          ? event.eventName
          : event.eventName[locale];

      const haystack = [
        eventName,
        event.title[locale],
        event.subtitle?.[locale] ?? "",
        String(event.year),
        labels.roles[event.role],
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [events, selectedRole, query, locale, labels.roles]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {roles.map((role) => {
            const isActive = selectedRole === role;
            const count =
              role === "all"
                ? events.length
                : events.filter((e) => e.role === role).length;
            const label = role === "all" ? labels.allRoles : labels.roles[role];

            return (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-primary"
                    : "bg-brand-surface text-zinc-300 border-white/10 hover:border-brand-primary/40 hover:text-white"
                }`}
              >
                <span>{label}</span>
                <span className="font-mono text-xs opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <FaMagnifyingGlass
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            className="w-full rounded-lg border border-white/10 bg-brand-surface pl-9 pr-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-brand-primary/60"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-brand-surface p-10 text-center space-y-4">
          <p className="text-zinc-400">{labels.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedRole("all");
              setQuery("");
            }}
            className="rounded-lg border border-white/15 bg-brand-elevated px-4 py-2 text-sm font-medium text-zinc-200 hover:border-brand-primary/50"
          >
            {labels.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              locale={locale}
              roleLabel={labels.roles[event.role]}
              actionLabel={
                event.actionType ? labels.actions[event.actionType] : undefined
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
