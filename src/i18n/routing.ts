import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  pathnames: {
    "/": "/",
    "/projetos": {
      pt: "/projetos",
      en: "/projects",
    },
    "/eventos": {
      pt: "/eventos",
      en: "/events",
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
