import type { Locale, LocalizedString } from "./profile";

export type ProjectCategory =
  "web" | "communities" | "automations" | "games" | "other";

export interface Project {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  categories: ProjectCategory[];
  stack: string[];
  year: number;
  endYear?: number | "present";
  featured?: boolean;
  demoUrl?: string;
  repoUrl?: string;
}

export function formatProjectPeriod(
  project: Pick<Project, "year" | "endYear">,
  locale: Locale,
): string | null {
  if (!project.year) return null;
  if (project.endYear === "present") {
    return locale === "pt"
      ? `${project.year} — Atual`
      : `${project.year} — Present`;
  }
  if (typeof project.endYear === "number" && project.endYear !== project.year) {
    return `${project.year} — ${project.endYear}`;
  }
  return String(project.year);
}

export function getProjectSortYear(
  project: Pick<Project, "year" | "endYear">,
): number {
  if (project.endYear === "present") return Number.MAX_SAFE_INTEGER;
  if (typeof project.endYear === "number") return project.endYear;
  return project.year;
}

export function sortProjects(list: Project[], locale: Locale): Project[] {
  const compareLocale = locale === "pt" ? "pt-BR" : "en-US";
  return [...list].sort((a, b) => {
    const aFeatured = Boolean(a.featured);
    const bFeatured = Boolean(b.featured);
    if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;

    const yearDiff = getProjectSortYear(b) - getProjectSortYear(a);
    if (yearDiff !== 0) return yearDiff;

    const startYearDiff = b.year - a.year;
    if (startYearDiff !== 0) return startYearDiff;

    return a.title[locale].localeCompare(b.title[locale], compareLocale, {
      sensitivity: "base",
    });
  });
}

export const projectCategoryLabels: Record<ProjectCategory, LocalizedString> = {
  web: { pt: "Web", en: "Web" },
  communities: { pt: "Comunidades", en: "Communities" },
  automations: { pt: "Automações", en: "Automations" },
  games: { pt: "Games", en: "Games" },
  other: { pt: "Outros", en: "Other" },
};

export const projects: Project[] = [
  {
    id: "hanna-discord-bot",
    featured: true,
    year: 2020,
    endYear: "present",
    categories: ["communities", "automations"],
    demoUrl: "https://top.gg/bot/836287197371301979",
    stack: [
      "TypeScript",
      "Python",
      "Node.js",
      "Discord.js",
      "Prisma",
      "PostgreSQL",
    ],
    title: {
      pt: "Bot da Hanna para Discord",
      en: "Hanna Discord Bot",
    },
    description: {
      pt: "Assistente virtual (e personagem original!) para Discord com gamificação, utilidades e jogos voltados a ampliar a interatividade e o engajamento em comunidades.",
      en: "Virtual assistant (and original character!) for Discord with gamification, utilities, and games designed to boost interactivity and engagement in communities.",
    },
  },
  {
    id: "hanna-quiz-show",
    featured: true,
    year: 2026,
    endYear: "present",
    categories: ["games", "communities"],
    demoUrl: "https://quiz.projetohanna.com",
    repoUrl: "https://github.com/Projeto-Hanna/Quiz-show-electron",
    stack: ["TypeScript", "React.js", "Electron", "Vite", "HTML5", "CSS3"],
    title: {
      pt: "Hanna Quiz Show (Frontend)",
      en: "Hanna Quiz Show (Frontend)",
    },
    description: {
      pt: "Interface web e desktop (frontend) do jogo de quiz criado para apresentações interativas em eventos educacionais e encontros de comunidades.",
      en: "Web and desktop interface (frontend) of the quiz game built for interactive presentations at educational events and community gatherings.",
    },
  },
  {
    id: "hackoonspace-website-v2",
    year: 2022,
    endYear: 2023,
    categories: ["web", "communities"],
    demoUrl: "https://www.hackoonspace.com/",
    repoUrl: "https://github.com/hackoonspace/site_v2",
    stack: ["TypeScript", "React.js", "Next.js"],
    title: {
      pt: "Site do HackoonSpace - V2.0",
      en: "HackoonSpace Website - V2.0",
    },
    description: {
      pt: "Site institucional da entidade estudantil HackoonSpace, reunindo informações, links, inscrições e projetos da comunidade de forma dinâmica e responsiva.",
      en: "Institutional website for the HackoonSpace student community, presenting information, links, registrations, and projects in a dynamic, responsive layout.",
    },
  },
  {
    id: "hanna-twitch-bot",
    year: 2024,
    endYear: "present",
    categories: ["communities", "automations"],
    repoUrl: "https://github.com/Projeto-Hanna/Hanna-Twitch-Bot",
    stack: ["TypeScript", "JavaScript", "Node.js"],
    title: {
      pt: "Bot da Hanna para Twitch",
      en: "Hanna Twitch Bot",
    },
    description: {
      pt: "Bot para Twitch utilizado no canal oficial do Projeto Hanna, oferecendo comandos e novas formas de interação com o público durante as transmissões ao vivo.",
      en: "Twitch bot used on the official Projeto Hanna channel, providing commands and new ways for viewers to interact during live broadcasts.",
    },
  },
  {
    id: "projeto-hanna-website",
    year: 2022,
    endYear: "present",
    categories: ["web", "communities"],
    demoUrl: "https://www.projetohanna.com/",
    stack: ["TypeScript", "React.js", "Next.js"],
    title: {
      pt: "Site do Projeto Hanna",
      en: "Projeto Hanna Website",
    },
    description: {
      pt: "Site oficial do Projeto Hanna, centralizando informações, novidades, links úteis e atividades da comunidade em um único ponto de acesso.",
      en: "Official Projeto Hanna website, centralizing community information, news, useful links, and activities in a single hub.",
    },
  },
  {
    id: "cene-influences-website",
    year: 2023,
    categories: ["web", "communities"],
    demoUrl: "https://site-cene-influences.vercel.app/",
    stack: ["TypeScript", "React.js", "Next.js"],
    title: {
      pt: "Site do CENE Influences",
      en: "CENE Influences Website",
    },
    description: {
      pt: "Site institucional do ministério de jovens da igreja evangélica CENE (Comunidade Evangélica Nação Eleita), reunindo informações, links e atividades do grupo.",
      en: "Institutional website for the youth ministry of the evangelical church CENE (Comunidade Evangélica Nação Eleita), gathering group info, links, and activities.",
    },
  },
  {
    id: "arduino-discord-integration",
    year: 2022,
    categories: ["automations", "other"],
    repoUrl: "https://github.com/InfiniteMarcus/Arduino-Discord-Integration",
    stack: ["JavaScript", "Wiring/C++", "Discord.js", "Arduino"],
    title: {
      pt: "Integração Arduino-Discord",
      en: "Arduino-Discord Integration",
    },
    description: {
      pt: "Prova de conceito que integra servidores do Discord a placas Arduino (ex.: Arduino UNO), possibilitando comunicação bidirecional entre software e hardware.",
      en: "Proof-of-concept integration connecting Discord servers to Arduino boards (e.g., Arduino UNO), enabling two-way communication between software and hardware.",
    },
  },
  {
    id: "qwerty-bot",
    year: 2022,
    endYear: 2023,
    categories: ["communities", "automations"],
    repoUrl: "https://github.com/hackoonspace/Qwerty-bot",
    stack: ["Node.js", "Discord.js"],
    title: {
      pt: "Bot do Qwerty",
      en: "Qwerty Bot",
    },
    description: {
      pt: "Bot para Discord inspirado no mascote da comunidade estudantil HackoonSpace, com comandos e utilidades criados para apoiar o dia a dia dos participantes.",
      en: "Discord bot inspired by the HackoonSpace student community mascot, offering commands and utilities built to support members in their day-to-day activities.",
    },
  },
  {
    id: "hacka-newsletter",
    year: 2022,
    categories: ["web", "communities"],
    demoUrl: "https://hacka-newsletter-v2.vercel.app/",
    repoUrl: "https://github.com/hackoonspace/Hacka-Newsletter-v2",
    stack: ["TypeScript", "React.js", "Node.js", "HTML5", "CSS3"],
    title: {
      pt: "Hacka Newsletter",
      en: "Hacka Newsletter",
    },
    description: {
      pt: "Site de inscrição para a newsletter da comunidade estudantil HackoonSpace, com cadastro automatizado de assinantes integrado à API do Mailchimp.",
      en: "Newsletter sign-up website for the HackoonSpace student community, featuring automated subscriber registration integrated with the Mailchimp API.",
    },
  },
  {
    id: "lyfer-education",
    year: 2021,
    categories: ["games"],
    demoUrl: "https://infinitemarcus.github.io/Lyfer-Education/",
    repoUrl: "https://github.com/InfiniteMarcus/Lyfer-Education",
    stack: ["GDScript", "Godot Engine"],
    title: {
      pt: "Lyfer Education",
      en: "Lyfer Education",
    },
    description: {
      pt: "Jogo educacional criado na 2ª edição do Hackathon CCR (Shawee) para estimular o interesse de jovens brasileiros pelo aprendizado e pela descoberta de carreiras.",
      en: "Educational game built during the 2nd CCR Hackathon (Shawee) to spark young Brazilians' interest in learning and help them explore career paths.",
    },
  },
  {
    id: "portfolio-nextjs",
    year: 2022,
    endYear: "present",
    categories: ["web"],
    demoUrl: "https://marcusnatrielli.com",
    repoUrl: "https://github.com/InfiniteMarcus/my-portfolio-nextjs",
    stack: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
    title: {
      pt: "Portfólio com Next.js",
      en: "Portfolio with Next.js",
    },
    description: {
      pt: "O próprio site que você está acessando! Portfólio profissional com suporte bilíngue (PT/EN), projetos filtráveis, histórico de eventos e experiência.",
      en: "This very website you are browsing! Professional portfolio featuring bilingual support (PT/EN), filterable projects, event history, and career timeline.",
    },
  },
  {
    id: "java-compiler",
    year: 2020,
    categories: ["other"],
    repoUrl: "https://github.com/InfiniteMarcus/Compilador-Java",
    stack: ["Java"],
    title: {
      pt: "Compilador Java",
      en: "Java Compiler",
    },
    description: {
      pt: "Projeto acadêmico da disciplina de Compiladores que traduz uma linguagem fictícia (K) para C, implementando as etapas de análise léxica, sintática e semântica.",
      en: "Academic Compilers course project translating a fictional language (K) into C, implementing lexical, syntactic, and semantic analysis phases.",
    },
  },
  {
    id: "qr-code-generator",
    year: 2026,
    categories: ["web"],
    demoUrl: "https://infinitemarcus-qrcode-generator.vercel.app/",
    repoUrl: "https://github.com/InfiniteMarcus/online-qrcode-generator",
    stack: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
    title: {
      pt: "Gerador de QR Code",
      en: "QR Code Generator",
    },
    description: {
      pt: "Aplicação web gratuita para gerar QR Codes online de forma rápida e direta, sem necessidade de cadastro ou login para uso.",
      en: "Free web application for generating QR codes online quickly and directly, with no account creation or login required.",
    },
  },
  {
    id: "week-of-poems-and-madness",
    year: 2021,
    endYear: 2026,
    categories: ["games"],
    demoUrl: "https://infinitemarcus.itch.io/week-of-poems-and-madness",
    stack: ["GDScript", "Godot Engine"],
    title: {
      pt: "Week of Poems and Madness",
      en: "Week of Poems and Madness",
    },
    description: {
      pt: "Fan-game 2D em estilo pixel art inspirado em Doki Doki Literature Club!, explorando narrativa e estética retrô em uma releitura independente.",
      en: "2D pixel-art fan game inspired by Doki Doki Literature Club!, exploring narrative and retro visuals in an independent reimagining.",
    },
  },
  {
    id: "hanna-endless-runner",
    year: 2023,
    endYear: 2026,
    categories: ["games", "communities"],
    demoUrl: "https://projeto-hanna.itch.io/hanna-endless-runner",
    stack: ["GDScript", "Godot Engine"],
    title: {
      pt: "Hanna Endless Runner",
      en: "Hanna Endless Runner",
    },
    description: {
      pt: "Jogo de corrida infinita do universo Projeto Hanna, publicado para múltiplas plataformas — incluindo navegador, Discord e dispositivos móveis.",
      en: "Endless runner game set in the Projeto Hanna universe, released across multiple platforms — including browser, Discord, and mobile devices.",
    },
  },
  {
    id: "encurta-links",
    featured: true,
    year: 2025,
    endYear: 2026,
    categories: ["web", "automations", "communities"],
    repoUrl: "https://github.com/Projeto-Hanna/encurta-links",
    stack: ["TypeScript", "Node.js", "Nest.js", "Fastify", "Prisma"],
    title: {
      pt: "Encurta Links",
      en: "Encurta Links",
    },
    description: {
      pt: "API de encurtamento de URLs do Projeto Hanna, responsável pela gestão de links curtos, redirecionamento e coleta de métricas básicas de acesso.",
      en: "URL shortener API for Projeto Hanna, handling short link management, redirection, and basic access metrics tracking.",
    },
  },
  {
    id: "secot-2025-partners-website",
    year: 2025,
    categories: ["web", "communities"],
    demoUrl: "https://hanna-secot-partners-2025.vercel.app/",
    repoUrl: "https://github.com/Projeto-Hanna/SeCoT-2025-partners-website",
    stack: ["TypeScript", "Next.js", "Tailwind CSS"],
    title: {
      pt: "Site de Entidades da SeCoT 2025",
      en: "SeCoT 2025 Partner Organizations Website",
    },
    description: {
      pt: "Página web criada para a SeCoT 2025 reunindo projetos, informações e canais de contato das entidades estudantis e comunidades parceiras do evento.",
      en: "Web page built for SeCoT 2025 showcasing projects, information, and contact links from the event's partner student organizations and communities.",
    },
  },
  {
    id: "quiz-show-box",
    year: 2021,
    endYear: 2022,
    categories: ["games", "other"],
    repoUrl: "https://github.com/InfiniteMarcus/QuizShowBox",
    stack: ["Wiring/C++", "Arduino"],
    title: {
      pt: "Quiz Show Box",
      en: "Quiz Show Box",
    },
    description: {
      pt: "Projeto de hardware interativo baseado em Arduino que simula uma caixa de controle físico para dinâmicas de quiz e jogos no estilo Passa ou Repassa.",
      en: "Interactive Arduino-based hardware project that builds a physical buzzer box for live quiz sessions and trivia-style games.",
    },
  },
  {
    id: "doom-fire",
    year: 2022,
    categories: ["web", "other"],
    demoUrl: "https://infinitemarcus.github.io/doomFire/",
    repoUrl: "https://github.com/InfiniteMarcus/doomFire",
    stack: ["JavaScript", "HTML5", "CSS3"],
    title: {
      pt: "DoomFire",
      en: "DoomFire",
    },
    description: {
      pt: "Implementação interativa no navegador do clássico algoritmo de propagação de fogo do jogo Doom, com controles e personalizações visuais próprias.",
      en: "Interactive browser implementation of the classic Doom fire propagation algorithm, featuring custom visual tweaks and controls.",
    },
  },
  {
    id: "password-manager-bot",
    year: 2023,
    categories: ["automations"],
    repoUrl: "https://github.com/InfiniteMarcus/hackoonweek-2023",
    stack: ["TypeScript", "Node.js", "Discord.js"],
    title: {
      pt: "Bot Gerenciador de Senhas",
      en: "Password Manager Bot",
    },
    description: {
      pt: "Bot gerenciador de senhas para Discord desenvolvido durante o hackathon da HackoonWeek 2023 como solução prática de automação dentro da plataforma.",
      en: "Password manager Discord bot built during the HackoonWeek 2023 hackathon as a practical automation utility inside the platform.",
    },
  },
  {
    id: "k-nearest-neighbors",
    year: 2021,
    categories: ["other"],
    repoUrl: "https://github.com/InfiniteMarcus/K-Vizinhos",
    stack: ["C"],
    title: {
      pt: "K-Vizinhos",
      en: "K-Nearest Neighbors",
    },
    description: {
      pt: "Implementação do algoritmo clássico de aprendizado de máquina K-Vizinhos Mais Próximos (KNN), voltada à classificação de dados a partir de proximidade.",
      en: "Implementation of the classic K-Nearest Neighbors (KNN) machine learning algorithm for proximity-based data classification.",
    },
  },
  {
    id: "magnum-cervisiam",
    year: 2020,
    categories: ["web"],
    repoUrl: "https://github.com/InfiniteMarcus/Magnum-Cervisiam",
    stack: ["PHP", "JavaScript", "HTML5", "CSS3", "SQLite"],
    title: {
      pt: "Magnum Cervisiam",
      en: "Magnum Cervisiam",
    },
    description: {
      pt: "Aplicação web desenvolvida como protótipo funcional durante um hackathon promovido pela Shawee em parceria com a Ambev.",
      en: "Web application built as a functional prototype during a hackathon hosted by Shawee in partnership with Ambev.",
    },
  },
  {
    id: "haru-confeitaria",
    featured: true,
    year: 2026,
    categories: ["web"],
    demoUrl: "https://haru-confeitaria-catalogo.vercel.app/",
    stack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Fastify",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Turborepo",
    ],
    title: {
      pt: "Haru Confeitaria",
      en: "Haru Confeitaria",
    },
    description: {
      pt: "Plataforma completa para confeitaria combinando catálogo online de encomendas e sistema de gestão interno com PDV, KDS e painel de métricas.",
      en: "Complete bakery platform combining an online ordering catalog with an internal management system featuring POS, KDS, and a metrics dashboard.",
    },
  },
  {
    id: "hanna-quiz-show-api",
    year: 2026,
    endYear: "present",
    categories: ["games", "communities"],
    repoUrl: "https://github.com/Projeto-Hanna/Quiz-show-API",
    stack: ["TypeScript", "Node.js", "Express.js", "Socket.IO"],
    title: {
      pt: "Hanna Quiz Show (API)",
      en: "Hanna Quiz Show (API)",
    },
    description: {
      pt: "Backend em tempo real do jogo de quiz do Projeto Hanna, responsável pela criação de partidas, sincronização de eventos e salas multiplayer.",
      en: "Real-time backend for the Projeto Hanna quiz game, handling match creation, event synchronization, and multiplayer rooms.",
    },
  },
];

export const getFeaturedProjects = (locale: Locale = "pt") =>
  sortProjects(
    projects.filter((p) => p.featured),
    locale,
  );
export type { Locale };
