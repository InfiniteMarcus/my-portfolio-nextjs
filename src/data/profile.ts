export type Locale = "pt" | "en";
export type LocalizedString = Record<Locale, string>;

export type SocialIconName =
  "facebook" | "x" | "linkedin" | "youtube" | "instagram" | "github" | "email";

export interface Contact {
  href: string;
  icon: SocialIconName;
  alt: string;
}

export const contacts: Contact[] = [
  {
    href: "https://github.com/InfiniteMarcus",
    icon: "github",
    alt: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/marcus-natrielli/",
    icon: "linkedin",
    alt: "LinkedIn",
  },
  {
    href: "mailto:marcus.natrielli@outlook.com",
    icon: "email",
    alt: "E-mail",
  },
  {
    href: "https://x.com/MarcusNatrielli",
    icon: "x",
    alt: "X",
  },
  {
    href: "https://www.youtube.com/channel/UCZNG7XNAtaVwst0BTzxiHCQ",
    icon: "youtube",
    alt: "YouTube",
  },
  {
    href: "https://www.instagram.com/marcusnatrielli/",
    icon: "instagram",
    alt: "Instagram",
  },
  {
    href: "https://www.facebook.com/marcus.natrielli/",
    icon: "facebook",
    alt: "Facebook",
  },
];

export const profileInfo = {
  name: "Marcus Natrielli",
  email: "marcus.natrielli@outlook.com",
  discord: "infinitemarcus",
  resumeFiles: {
    pt: "/Curriculo_Marcus_Natrielli.pdf",
    en: "/Resume_Marcus_Natrielli.pdf",
  },
} as const;
