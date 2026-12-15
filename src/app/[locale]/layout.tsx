import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Inter, JetBrains_Mono } from "next/font/google";
import { routing } from "../../i18n/routing";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import "../global.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://marcusnatrielli.com";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#dc2626",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "Metadata",
  });

  const title = t("Title");
  const description = t("Description");

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | Marcus Natrielli",
    },
    description,
    authors: [
      {
        name: "Marcus Vinícius Natrielli Garcia",
        url: siteUrl,
      },
    ],
    creator: "Marcus Vinícius Natrielli Garcia",
    keywords: [
      "Marcus Natrielli",
      "Engenheiro de Software",
      "Software Engineer",
      "Fullstack Developer",
      "Backend Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "AWS",
      "Projeto Hanna",
    ],
    icons: {
      icon: "/images/favicon.ico",
      shortcut: "/images/favicon.ico",
      apple: "/images/icon.png",
    },
    alternates: {
      canonical: `${siteUrl}/${resolvedLocale}`,
      languages: {
        "pt-BR": `${siteUrl}/pt`,
        "en-US": `${siteUrl}/en`,
        "x-default": `${siteUrl}/pt`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    twitter: {
      card: "summary",
      site: "@marcusnatrielli",
      creator: "@marcusnatrielli",
      title,
      description,
      images: ["/images/photo.jpg"],
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${resolvedLocale}`,
      title,
      description,
      locale: resolvedLocale === "pt" ? "pt_BR" : "en_US",
      siteName: "Marcus Natrielli",
      images: [
        {
          url: "/images/photo.jpg",
          width: 400,
          height: 400,
          alt: "Marcus Natrielli",
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const tHeader = await getTranslations("Header");
  const htmlLang = locale === "pt" ? "pt-BR" : "en-US";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Marcus Vinícius Natrielli Garcia",
    alternateName: "Marcus Natrielli",
    url: siteUrl,
    image: `${siteUrl}/images/photo.jpg`,
    jobTitle:
      locale === "pt"
        ? "Engenheiro de Software Fullstack & Backend"
        : "Fullstack & Backend Software Engineer",
    sameAs: [
      "https://github.com/InfiniteMarcus",
      "https://www.linkedin.com/in/marcus-natrielli/",
      "https://x.com/MarcusNatrielli",
      "https://www.youtube.com/channel/UCZNG7XNAtaVwst0BTzxiHCQ",
      "https://www.instagram.com/marcusnatrielli/",
      "https://www.facebook.com/marcus.natrielli/",
    ],
  };

  return (
    <html
      lang={htmlLang}
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-brand-bg text-zinc-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={{}}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:rounded-md focus:shadow-lg"
          >
            {tHeader("SkipToContent")}
          </a>
          <Header />
          <main
            id="main-content"
            className="mx-auto max-w-6xl px-4 sm:px-6 min-h-[calc(100vh-160px)]"
          >
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
