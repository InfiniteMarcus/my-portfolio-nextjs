"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "../../i18n/navigation";
import type { AppLocale } from "../../i18n/routing";

type Props = {
  label: string;
};

export function LanguageSwitcher({ label }: Props) {
  const currentLocale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLocaleChange = (nextLocale: AppLocale) => {
    if (nextLocale === currentLocale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center rounded-lg border border-white/10 bg-brand-surface p-0.5 ${
        isPending ? "opacity-70" : ""
      }`}
    >
      {(["pt", "en"] as const).map((locale) => {
        const isActive = currentLocale === locale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => handleLocaleChange(locale)}
            aria-pressed={isActive}
            className={`min-h-[34px] px-2.5 py-1.5 text-xs font-mono uppercase rounded-md transition-colors ${
              isActive
                ? "bg-brand-primary text-white font-semibold"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {locale}
          </button>
        );
      })}
    </div>
  );
}
