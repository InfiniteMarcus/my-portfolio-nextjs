import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "../../i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu, type NavLinkItem } from "./MobileMenu";

export async function Header() {
  const t = await getTranslations("Header");

  const navItems: NavLinkItem[] = [
    { href: "/projetos", label: t("Projects") },
    { href: "/#experience", label: t("Experience") },
    { href: "/eventos", label: t("Events") },
    { href: "/#skills", label: t("Skills") },
    { href: "/#contact", label: t("Contact") },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-brand-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
        <Link
          href="/"
          className="inline-flex items-center gap-3 opacity-90 hover:opacity-100 transition-opacity"
          aria-label="Marcus Natrielli"
        >
          <Image
            src="/images/icon.png"
            alt={t("LogoAlt")}
            width={36}
            height={36}
            loading="eager"
            className="h-9 w-9 object-contain"
          />
        </Link>

        <nav
          aria-label={t("MainNav")}
          className="flex items-center gap-4 sm:gap-6"
        >
          <ul className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href as "/"}
                  className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <LanguageSwitcher label={t("LanguageLabel")} />

          <MobileMenu
            items={navItems}
            openLabel={t("OpenMenu")}
            closeLabel={t("CloseMenu")}
          />
        </nav>
      </div>
    </header>
  );
}
