"use client";

import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaBriefcase,
  FaChevronDown,
  FaGraduationCap,
} from "react-icons/fa6";
import type { EducationItem, WorkExperience } from "../../data/experience";
import type { Locale } from "../../data/profile";
import { Badge } from "../ui/Badge";

type TabId = "work" | "education";

type Props = {
  works: WorkExperience[];
  education: EducationItem[];
  locale: Locale;
  labels: {
    workTab: string;
    educationTab: string;
    viewCertificate: string;
    expandDetails: string;
    collapseDetails: string;
  };
};

export function ExperienceTabs({ works, education, locale, labels }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("work");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label={`${labels.workTab} / ${labels.educationTab}`}
        className="flex flex-wrap gap-2"
      >
        <button
          id="tab-work"
          type="button"
          role="tab"
          aria-selected={activeTab === "work"}
          aria-controls="panel-work"
          onClick={() => setActiveTab("work")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
            activeTab === "work"
              ? "bg-brand-primary text-white border-brand-primary"
              : "bg-brand-surface text-zinc-300 border-white/10 hover:border-brand-primary/40 hover:text-white"
          }`}
        >
          <FaBriefcase className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{labels.workTab}</span>
        </button>

        <button
          id="tab-education"
          type="button"
          role="tab"
          aria-selected={activeTab === "education"}
          aria-controls="panel-education"
          onClick={() => setActiveTab("education")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
            activeTab === "education"
              ? "bg-brand-primary text-white border-brand-primary"
              : "bg-brand-surface text-zinc-300 border-white/10 hover:border-brand-primary/40 hover:text-white"
          }`}
        >
          <FaGraduationCap className="w-4 h-4" aria-hidden="true" />
          <span>{labels.educationTab}</span>
        </button>
      </div>

      {activeTab === "work" ? (
        <div
          id="panel-work"
          role="tabpanel"
          aria-labelledby="tab-work"
          className="max-w-3xl"
        >
          <ol className="relative border-l border-white/10 pl-6 space-y-5">
            {works.map((item, index) => {
              const key = `work-${index}`;
              const isOpen = Boolean(openItems[key]);
              const contentId = `${key}-content`;

              return (
                <li key={`${item.company}-${index}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-4 h-2.5 w-2.5 rounded-full border ${
                      item.current
                        ? "bg-brand-accent border-red-300 shadow-[0_0_0_4px_rgba(220,38,38,0.15)]"
                        : "bg-brand-surface border-white/30"
                    }`}
                  />

                  <div className="rounded-xl border border-white/10 bg-brand-surface/60 transition-colors hover:border-brand-primary/40">
                    <div className="relative flex items-center justify-between gap-3 p-4">
                      <button
                        type="button"
                        onClick={() => toggleItem(key)}
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        aria-label={`${isOpen ? labels.collapseDetails : labels.expandDetails}: ${item.role[locale]} — ${item.company}`}
                        className="absolute inset-0 z-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70"
                      />

                      <div className="relative z-10 pointer-events-none flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                          {item.role[locale]}{" "}
                          <span className="text-zinc-400 font-normal">·</span>{" "}
                          {item.url ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pointer-events-auto text-brand-accent hover:underline underline-offset-4"
                            >
                              {item.company}
                            </a>
                          ) : (
                            <span className="text-zinc-200">
                              {item.company}
                            </span>
                          )}
                        </h3>

                        <span className="font-mono text-xs text-zinc-400 shrink-0">
                          {item.period[locale]}
                        </span>
                      </div>

                      <FaChevronDown
                        className={`relative z-10 pointer-events-none w-3.5 h-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-brand-accent" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {isOpen && (
                      <div
                        id={contentId}
                        className="px-4 pb-4 pt-1 border-t border-white/5"
                      >
                        <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed">
                          {item.summary[locale]}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => {
                            const techLabel =
                              typeof tech === "string" ? tech : tech[locale];
                            return (
                              <Badge key={techLabel} variant="mono">
                                {techLabel}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <div
          id="panel-education"
          role="tabpanel"
          aria-labelledby="tab-education"
          className="max-w-3xl"
        >
          <ol className="relative border-l border-white/10 pl-6 space-y-5">
            {education.map((edu, index) => {
              const key = `edu-${index}`;
              const hasDetails = Boolean(edu.summary || edu.url);
              const isOpen = Boolean(openItems[key]);
              const contentId = `${key}-content`;

              return (
                <li key={`edu-${index}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-4 h-2.5 w-2.5 rounded-full border ${
                      edu.current
                        ? "bg-brand-accent border-red-300 shadow-[0_0_0_4px_rgba(220,38,38,0.15)]"
                        : "bg-brand-surface border-white/30"
                    }`}
                  />

                  <div
                    className={`rounded-xl border border-white/10 bg-brand-surface/60 transition-colors ${
                      hasDetails ? "hover:border-brand-primary/40" : ""
                    }`}
                  >
                    {hasDetails ? (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleItem(key)}
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          aria-label={`${isOpen ? labels.collapseDetails : labels.expandDetails}: ${edu.title[locale]}`}
                          className="w-full flex items-center justify-between gap-3 p-4 text-left"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                              {edu.title[locale]}{" "}
                              <span className="text-zinc-400 font-normal">
                                ·
                              </span>{" "}
                              <span className="text-zinc-300 font-medium">
                                {edu.institution[locale]}
                              </span>
                            </h3>

                            {edu.period && (
                              <span className="font-mono text-xs text-zinc-400 shrink-0">
                                {edu.period[locale]}
                              </span>
                            )}
                          </div>

                          <FaChevronDown
                            className={`w-3.5 h-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-brand-accent" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div
                            id={contentId}
                            className="px-4 pb-4 pt-1 border-t border-white/5"
                          >
                            {edu.summary && (
                              <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed">
                                {edu.summary[locale]}
                              </p>
                            )}

                            {edu.url && (
                              <div className="mt-2.5">
                                <a
                                  href={edu.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent hover:underline underline-offset-4"
                                >
                                  <span>{labels.viewCertificate}</span>
                                  <FaArrowUpRightFromSquare
                                    className="w-3 h-3"
                                    aria-hidden="true"
                                  />
                                </a>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 p-4">
                        <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                          {edu.title[locale]}{" "}
                          <span className="text-zinc-400 font-normal">·</span>{" "}
                          <span className="text-zinc-300 font-medium">
                            {edu.institution[locale]}
                          </span>
                        </h3>

                        {edu.period && (
                          <span className="font-mono text-xs text-zinc-400 shrink-0">
                            {edu.period[locale]}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
