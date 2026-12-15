import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { locale as getRootLocale } from "next/root-params";
import { routing } from "./routing";

const messagesByLocale = {
  pt: () => import("../../texts/pt-BR.json"),
  en: () => import("../../texts/en-US.json"),
} as const;

export default getRequestConfig(async ({ locale: explicitLocale }) => {
  const requested = explicitLocale ?? (await getRootLocale());
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await messagesByLocale[locale]()).default,
  };
});
