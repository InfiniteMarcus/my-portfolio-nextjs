import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

import { DEFAULT_LOCALE, isValidLocale, LOCALE_COOKIE_NAME } from "./config";

const messagesByLocale = {
  "pt-BR": () => import("../texts/pt-BR.json"),
  "en-US": () => import("../texts/en-US.json"),
} as const;

export default getRequestConfig(async () => {
  const requestCookies = await cookies();
  const cookieValue = requestCookies.get(LOCALE_COOKIE_NAME)?.value;
  const locale = isValidLocale(cookieValue) ? cookieValue : DEFAULT_LOCALE;

  return {
    locale,
    messages: (await messagesByLocale[locale]()).default,
  };
});
