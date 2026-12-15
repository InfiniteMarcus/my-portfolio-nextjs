import type { Locale, LocalizedString } from "./profile";

export type EventRole = "speaker" | "host" | "organizer";
export type EventActionType =
  "video" | "slides" | "post" | "event" | "credential";

export interface EventAppearance {
  id: string;
  role: EventRole;
  year: number;
  featured?: boolean;
  eventName: string | LocalizedString;
  title: LocalizedString;
  subtitle?: LocalizedString;
  url?: string;
  actionType?: EventActionType;
}

export const eventAppearances: EventAppearance[] = [
  {
    id: "mindthesec-2026",
    role: "host",
    year: 2026,
    eventName: "MindTheSec 2026",
    title: {
      pt: "Apresentador (Host)",
      en: "Host",
    },
    subtitle: {
      pt: "Apresentador em evento presencial em São Paulo.",
      en: "In-person event host in São Paulo.",
    },
    url: "https://drive.google.com/file/d/1Drnu-NdFJf2OzpelXLTVwsId_rJAy1a9/view",
    actionType: "credential",
  },
  {
    id: "307-conf-2026",
    role: "speaker",
    year: 2026,
    eventName: "307 conf",
    title: {
      pt: "Discord hacking: ameaças e prevenções",
      en: "Discord hacking: threats and prevention",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://www.instagram.com/p/Df2UDWZhWov/",
    actionType: "post",
  },
  {
    id: "ctf-week-2026",
    role: "organizer",
    year: 2026,
    eventName: "CTF WEEK",
    title: {
      pt: "Organizador e idealizador",
      en: "Organizer & Creator",
    },
    subtitle: {
      pt: "Evento online de comunidades.",
      en: "Online community event.",
    },
    url: "https://www.youtube.com/playlist?list=PLGSdCgTw1mmY",
    actionType: "video",
  },
  {
    id: "work-intelligence-summit-2026",
    role: "organizer",
    year: 2026,
    eventName: "Work Intelligence Summit",
    title: {
      pt: "Organizador e palestrante",
      en: "Organizer & Speaker",
    },
    subtitle: {
      pt: "Evento presencial em São Paulo.",
      en: "In-person event in São Paulo.",
    },
    url: "https://www.sympla.com.br/evento/work-intelligence-summit/3552475",
    actionType: "event",
  },
  {
    id: "hannaday-2026",
    role: "organizer",
    year: 2026,
    eventName: "HannaDay 2026",
    title: {
      pt: "Organizador e idealizador",
      en: "Organizer & Creator",
    },
    subtitle: {
      pt: "Projeto Hanna · UFSCar Sorocaba.",
      en: "Projeto Hanna · UFSCar Sorocaba.",
    },
    url: "https://www.sympla.com.br/evento/hannaday-2026/3312294",
    actionType: "event",
  },
  {
    id: "setec-xxxiii-2026",
    role: "host",
    year: 2026,
    eventName: "SeTec XXXIII Fatec Sorocaba",
    title: {
      pt: "Quiz show com alunos",
      en: "Quiz show with students",
    },
    subtitle: {
      pt: "Apresentador de quiz sobre tecnologia e programação.",
      en: "Technology and programming quiz host.",
    },
    url: "https://www.instagram.com/projeto_hanna/p/DecEL2QFUED/",
    actionType: "post",
  },
  {
    id: "tdc-sp-2026",
    role: "speaker",
    year: 2026,
    eventName: "TDC SP 2026",
    title: {
      pt: "Comunidade dá trabalho, não dá dinheiro — e por que a gente continua?",
      en: "Community is hard work, doesn't pay — so why do we keep doing it?",
    },
    subtitle: {
      pt: "Participante de roda de conversa.",
      en: "Roundtable panelist.",
    },
    url: "https://www.instagram.com/projeto_hanna/p/DeH4iaTlRqa/",
    actionType: "post",
  },
  {
    id: "devfest-2026",
    role: "speaker",
    year: 2026,
    eventName: "DevFest 2026",
    title: {
      pt: "O porquê você não deve confiar no input dos seus usuários",
      en: "Why you shouldn't trust your users' input",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://www.instagram.com/gdgspcloud/p/DfUtorPkShb/",
    actionType: "post",
  },
  {
    id: "secot-2026",
    role: "speaker",
    year: 2026,
    eventName: {
      pt: "18ª SeCoT",
      en: "18th SeCoT",
    },
    title: {
      pt: "Vazamento de dados: por que acontecem tantos hoje?",
      en: "Data breaches: why do so many happen today?",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/p/DceU5EGxZCe/",
    actionType: "post",
  },
  {
    id: "sorocoded-2026",
    role: "speaker",
    year: 2026,
    eventName: {
      pt: "Sorocoded 2ª edição",
      en: "Sorocoded 2nd Edition",
    },
    title: {
      pt: "Como iniciar em Cloud para desenvolvedores",
      en: "Getting started with the Cloud for developers",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/p/DYKTHw9EY5a/",
    actionType: "post",
  },
  {
    id: "hackoonweek-2026",
    role: "speaker",
    year: 2026,
    eventName: "HackoonWeek 2026",
    title: {
      pt: "O perigo da abstração de software",
      en: "The danger of software abstraction",
    },
    subtitle: {
      pt: "Palestra em evento online.",
      en: "Online event talk.",
    },
    url: "https://www.youtube.com/watch?v=aBF7WARXv08",
    actionType: "video",
  },
  {
    id: "cryptorave-2026",
    role: "speaker",
    year: 2026,
    eventName: "CryptoRave 2026",
    title: {
      pt: "Discord e Roblox: o problema da verificação de idade online",
      en: "Discord and Roblox: the problem of online age verification",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://www.instagram.com/p/DXpXu7xmawr/",
    actionType: "post",
  },
  {
    id: "it-works-on-my-machine-2026",
    role: "speaker",
    year: 2026,
    eventName: "It Works on My Machine",
    title: {
      pt: "Bots de Discord: de scripts a sistemas distribuídos",
      en: "Discord Bots: from scripts to distributed systems",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://www.instagram.com/p/DcQqriUkV8Y/",
    actionType: "post",
  },
  {
    id: "tdc-2025",
    role: "host",
    year: 2025,
    eventName: "TDC SP 2025",
    title: {
      pt: "Ética no desenvolvimento de softwares com impactos sociais",
      en: "Ethics in developing software with social impact",
    },
    subtitle: {
      pt: "Host de roda de conversa em evento presencial.",
      en: "Roundtable host at an in-person event.",
    },
    url: "https://www.thedevconf.com/tdc/2025/sao-paulo/roda-de-conversa-etica-no-desenvolvimento-de-softwares-com-impactos-sociais",
    actionType: "event",
  },
  {
    id: "mindthesec-2025",
    role: "host",
    year: 2025,
    eventName: "MindTheSec 2025",
    title: {
      pt: "Apresentador (Host)",
      en: "Host",
    },
    subtitle: {
      pt: "Apresentador em evento presencial em São Paulo.",
      en: "In-person event host in São Paulo.",
    },
    url: "https://drive.google.com/file/d/1sXyveFr4wwQsp0IFC9YlxvKUpItpd_ih/view?usp=sharing",
    actionType: "credential",
  },
  {
    id: "setec-xxxii-2025",
    role: "speaker",
    year: 2025,
    eventName: "SeTec XXXII Fatec Sorocaba",
    title: {
      pt: "Automatize tarefas com bots",
      en: "Automate tasks with bots",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/marcusnatrielli/p/DPwIApmjXa3/",
    actionType: "post",
  },
  {
    id: "secot-2025",
    role: "speaker",
    year: 2025,
    eventName: {
      pt: "17ª SeCoT",
      en: "17th SeCoT",
    },
    title: {
      pt: "O porquê você não deve confiar no input dos seus usuários",
      en: "Why you shouldn't trust your users' input",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/p/DOdnyCFEaPg",
    actionType: "post",
  },
  {
    id: "hackoonweek-2024",
    role: "speaker",
    year: 2025,
    eventName: "HackoonWeek 2024",
    title: {
      pt: "Hacking na cultura pop: representações e realidades",
      en: "Hacking in pop culture: representations and realities",
    },
    subtitle: {
      pt: "Palestra em evento online.",
      en: "Online event talk.",
    },
    url: "https://www.youtube.com/live/v8iAWA-6h5Y?si=R_61eiLzMc2D2BY_",
    actionType: "video",
  },
  {
    id: "hannaday-2024",
    role: "organizer",
    year: 2024,
    eventName: "HannaDay 2024",
    title: {
      pt: "Organizador e idealizador",
      en: "Organizer & Creator",
    },
    subtitle: {
      pt: "Projeto Hanna · UFSCar Sorocaba.",
      en: "Projeto Hanna · UFSCar Sorocaba.",
    },
    url: "https://www.sympla.com.br/evento/hannaday-2024/2743421",
    actionType: "event",
  },
  {
    id: "secot-2024",
    role: "speaker",
    year: 2024,
    eventName: {
      pt: "16ª SeCoT",
      en: "16th SeCoT",
    },
    title: {
      pt: "O que fazer com sua graduação em TI além de programar?",
      en: "What can you do with your IT degree besides programming?",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/p/DBe8T6BxxY2",
    actionType: "post",
  },
  {
    id: "secot-2023",
    role: "speaker",
    year: 2023,
    eventName: {
      pt: "15ª SeCoT",
      en: "15th SeCoT",
    },
    title: {
      pt: "Qual rumo eu devo seguir em computação?",
      en: "Which path should I follow in tech?",
    },
    subtitle: {
      pt: "Palestra presencial em Sorocaba.",
      en: "In-person talk in Sorocaba.",
    },
    url: "https://www.instagram.com/p/CyCEWgPr_8I/",
    actionType: "post",
  },
  {
    id: "cpbr15-2023",
    role: "speaker",
    year: 2023,
    eventName: "Campus Party Brasil 15",
    title: {
      pt: "Automatize tarefas com bots",
      en: "Automate tasks with bots",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://www.youtube.com/live/alMZ5clxgBc?feature=shared&t=3597",
    actionType: "video",
  },
  {
    id: "roadsec-2023",
    role: "speaker",
    year: 2023,
    eventName: "RoadSec 2023",
    title: {
      pt: "Como iniciar em Cloud para desenvolvedores",
      en: "Getting started with the Cloud for developers",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://youtu.be/YjaGU6V8lEo?feature=shared",
    actionType: "video",
  },
  {
    id: "hackoonweek-2023",
    role: "speaker",
    year: 2023,
    eventName: "HackoonWeek 2023",
    title: {
      pt: "Iniciando projetos com Arduino",
      en: "Getting started with Arduino projects",
    },
    subtitle: {
      pt: "Palestra em evento online.",
      en: "Online event talk.",
    },
    url: "https://www.youtube.com/live/RaWdghuX8sA?si=aFSB8cwJ44ODmq6i",
    actionType: "video",
  },
  {
    id: "hackoonweek-2022",
    role: "speaker",
    year: 2022,
    eventName: "HackoonWeek 2022",
    title: {
      pt: "Montando computadores com PC Building Simulator",
      en: "Building PCs with PC Building Simulator",
    },
    subtitle: {
      pt: "Palestra em evento online.",
      en: "Online event talk.",
    },
    url: "https://www.youtube.com/live/aFPtaSvSgX0?si=acgHTVoJmfYbH550",
    actionType: "video",
  },
  {
    id: "dio-community-2022",
    role: "speaker",
    year: 2022,
    eventName: "DIO Community Week 2022",
    title: {
      pt: "Criando comunidades: um pequeno guia",
      en: "Creating communities: a short guide",
    },
    subtitle: {
      pt: "Palestra em evento online.",
      en: "Online event talk.",
    },
    url: "https://drive.google.com/file/d/1Doy_s1p0ImcwUBnba4GJLLjMfGpbpFWu/view?usp=sharing",
    actionType: "slides",
  },
  {
    id: "cpbr14-2022",
    role: "speaker",
    year: 2022,
    eventName: "Campus Party Brasil 14",
    title: {
      pt: "A importância das comunidades no desenvolvimento de carreiras",
      en: "The importance of communities in career development",
    },
    subtitle: {
      pt: "Palestra presencial em São Paulo.",
      en: "In-person talk in São Paulo.",
    },
    url: "https://youtu.be/kTQDZ9UzvBQ?t=30505",
    actionType: "video",
  },
  {
    id: "workshop-carreiras-ufscar-2022",
    role: "organizer",
    year: 2022,
    eventName: {
      pt: "Workshop de Carreiras UFSCar Sorocaba",
      en: "UFSCar Sorocaba Career Workshop",
    },
    title: {
      pt: "Organizador e idealizador",
      en: "Organizer & Creator",
    },
    subtitle: {
      pt: "Evento online · UFSCar Sorocaba.",
      en: "Online event · UFSCar Sorocaba.",
    },
    url: "https://www.youtube.com/watch?v=AH-VgDbfn9s",
    actionType: "video",
  },
  {
    id: "cpbr-digital-2021",
    role: "speaker",
    year: 2021,
    eventName: "CPBR Digital Edition 2",
    title: {
      pt: "O que fazer ao encontrar falhas de segurança?",
      en: "What should you do when you find security flaws?",
    },
    subtitle: {
      pt: "Edição online da Campus Party Brasil.",
      en: "Campus Party Brasil Online Edition.",
    },
    url: "https://www.youtube.com/watch?v=Dv-1nGhgNew",
    actionType: "video",
  },
  {
    id: "hackoonweek-2021",
    role: "organizer",
    year: 2021,
    eventName: "HackoonWeek 2021",
    title: {
      pt: "Organizador do evento",
      en: "Event Organizer",
    },
    subtitle: {
      pt: "HackoonSpace · UFSCar Sorocaba.",
      en: "HackoonSpace · UFSCar Sorocaba.",
    },
    url: "https://www.youtube.com/watch?v=QirPzv4L1qQ&list=PLSYx7h5HkQPq3FyaGPbNyQf6GGhgV0akj",
    actionType: "video",
  },
  {
    id: "secot-2020-talk",
    role: "speaker",
    year: 2020,
    eventName: {
      pt: "12ª SeCoT",
      en: "12th SeCoT",
    },
    title: {
      pt: "Como se proteger na Web?",
      en: "How can you protect yourself on the Web?",
    },
    subtitle: {
      pt: "UFSCar Sorocaba.",
      en: "UFSCar Sorocaba.",
    },
    url: "https://www.youtube.com/watch?v=Xnn1S3D9T7o",
    actionType: "video",
  },
  {
    id: "hackoonweek-2020",
    role: "organizer",
    year: 2020,
    eventName: "HackoonWeek 2020",
    title: {
      pt: "Organizador do evento",
      en: "Event Organizer",
    },
    subtitle: {
      pt: "HackoonSpace · UFSCar Sorocaba.",
      en: "HackoonSpace · UFSCar Sorocaba.",
    },
    url: "https://www.youtube.com/watch?v=AHOb6xl9p3M&list=PLSYx7h5HkQPoW5WIdgco9CC3nehcqJYD9",
    actionType: "video",
  },
  {
    id: "secot-2019-org",
    role: "organizer",
    year: 2019,
    eventName: {
      pt: "11ª SeCoT",
      en: "11th SeCoT",
    },
    title: {
      pt: "Membro da equipe organizadora",
      en: "Organizing Team Member",
    },
    subtitle: {
      pt: "UFSCar Sorocaba.",
      en: "UFSCar Sorocaba.",
    },
    url: "https://secot.com.br/",
    actionType: "event",
  },
];

export const getSortedEvents = (locale: Locale): EventAppearance[] => {
  const collatorLocale = locale === "pt" ? "pt-BR" : "en-US";
  return [...eventAppearances].sort((a, b) => {
    const aFeatured = Boolean(a.featured);
    const bFeatured = Boolean(b.featured);
    if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;

    if (b.year !== a.year) {
      return b.year - a.year;
    }
    return a.title[locale].localeCompare(b.title[locale], collatorLocale, {
      sensitivity: "base",
    });
  });
};

export const getFeaturedEvents = (locale: Locale): EventAppearance[] => {
  const sorted = getSortedEvents(locale);
  const featured = sorted.filter((e) => e.featured);
  return featured.length > 0 ? featured : sorted.slice(0, 6);
};
