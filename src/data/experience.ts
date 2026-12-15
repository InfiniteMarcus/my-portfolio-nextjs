import type { LocalizedString } from "./profile";

export interface WorkExperience {
  role: LocalizedString;
  company: string;
  period: LocalizedString;
  current?: boolean;
  url?: string;
  summary: LocalizedString;
  stack: (string | LocalizedString)[];
}

export interface EducationItem {
  title: LocalizedString;
  institution: LocalizedString;
  period?: LocalizedString;
  summary?: LocalizedString;
  current?: boolean;
  url?: string;
}

export const workExperiences: WorkExperience[] = [
  {
    role: {
      pt: "Engenheiro de Software Fullstack",
      en: "Fullstack Software Engineer",
    },
    company: "Mathex Soluções Tecnológicas",
    period: {
      pt: "2026/01 — Atual",
      en: "2026/01 — Present",
    },
    current: true,
    url: "https://mathex.com.br/",
    summary: {
      pt: "Atuação fullstack com forte foco em Backend e Arquitetura Cloud, liderando melhorias de segurança, confiabilidade e manutenção em APIs serverless (AWS Lambda) utilizadas por milhares de usuários diariamente.",
      en: "Fullstack engineering with a strong focus on Backend and Cloud Architecture, leading security, reliability, and maintainability improvements across AWS Lambda serverless APIs serving thousands of daily users.",
    },
    stack: ["TypeScript", "JavaScript", "AWS Lambda", "Serverless", "AppSec"],
  },
  {
    role: {
      pt: "Engenheiro de Software Pleno",
      en: "Mid-Level Software Engineer",
    },
    company: "FullStack Labs",
    period: {
      pt: "2026/05 — 2026/09",
      en: "2026/05 — 2026/09",
    },
    summary: {
      pt: "Desenvolvimento backend na API central de plataforma (integrações ActionIQ, autenticação/autorização, notificações, gestão de documentos e pagamentos), com foco em qualidade de PRs, testes unitários e fluxo assistido com Claude.",
      en: "Backend development on a core shared platform API (ActionIQ integrations, auth, notifications, document management, and payments), focusing on PR quality, unit testing, and Claude-assisted workflows.",
    },
    stack: [
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Unit Testing",
      "Claude Code",
    ],
  },
  {
    role: {
      pt: "Fundador e Líder de Comunidade",
      en: "Founder and Community Leader",
    },
    company: "Projeto Hanna",
    period: {
      pt: "2021/03 — Atual",
      en: "2021/03 — Present",
    },
    current: true,
    url: "https://linktr.ee/Projeto_Hanna",
    summary: {
      pt: "Liderança de mais de 20 pessoas no desenvolvimento de jogos, softwares e iniciativas de educação em TI, além da organização de eventos presenciais e online de programação, hacking e cibersegurança em parceria com comunidades brasileiras.",
      en: "Leading over 20 people in developing games, software, and IT education initiatives, while organizing in-person and online events on programming, hacking, and cybersecurity with Brazilian tech communities.",
    },
    stack: ["TypeScript", "Node.js", "Discord API", "Prisma", "PostgreSQL"],
  },
  {
    role: {
      pt: "Desenvolvedor Fullstack",
      en: "Fullstack Developer",
    },
    company: "Shipeezi",
    period: {
      pt: "2025/12",
      en: "2025/12",
    },
    url: "https://shipeezi.com/",
    summary: {
      pt: "Desenvolvimento de funcionalidades e melhorias em dashboard global para empresas de Supply Chain e logística, além da implementação e correção de testes unitários em projetos backend.",
      en: "Built features and improvements for a global Supply Chain and Logistics dashboard, and implemented and fixed unit tests across backend repositories.",
    },
    stack: ["TypeScript", "React.js", "Node.js", "Unit Testing"],
  },
  {
    role: {
      pt: "Engenheiro de Software Backend",
      en: "Backend Software Engineer",
    },
    company: "GamerSafer",
    period: {
      pt: "2023/01 — 2025/11",
      en: "2023/01 — 2025/11",
    },
    url: "https://gamersafer.com/",
    summary: {
      pt: "Desenvolvimento de soluções serverless altamente escaláveis moderando conteúdo em 40k+ servidores (milhões de usuários e mensagens simultâneas), refinamento técnico de produtos integrados ao Discord e reestruturação com Clean Architecture.",
      en: "Built highly scalable serverless cloud solutions moderating content across 40k+ servers (millions of active users and simultaneous messages), led technical refinement of Discord-integrated products, and applied Clean Architecture.",
    },
    stack: [
      "Node.js",
      "TypeScript",
      "AWS Lambda",
      "SQS",
      "DynamoDB",
      "Discord API",
      "Clean Architecture",
    ],
  },
  {
    role: {
      pt: "Estagiário de Desenvolvimento",
      en: "Development Intern",
    },
    company: "Aion Solution",
    period: {
      pt: "2022/06 — 2022/12",
      en: "2022/06 — 2022/12",
    },
    url: "https://www.aionsolution.com.br/",
    summary: {
      pt: "Implementação de telas e componentes reutilizáveis em React.js para o novo dashboard de clientes de varejo, além de testes unitários e aumento de cobertura de código na API principal de regras de negócio.",
      en: "Built reusable screens and components in React.js for a retail customer dashboard, and implemented unit tests to increase code coverage for the core business rules API.",
    },
    stack: ["React.js", "JavaScript", "TypeScript", "Unit Testing"],
  },
  {
    role: {
      pt: "Desenvolvedor Fullstack",
      en: "Fullstack Developer",
    },
    company: "Aplikey+",
    period: {
      pt: "2021/07 — 2022/05",
      en: "2021/07 — 2022/05",
    },
    url: "https://aplikey.com.br/",
    summary: {
      pt: "Projeto freelance para concepção e desenvolvimento de plataforma web de recomendação de compra e venda de ativos financeiros e agendamento de consultorias, atuando no frontend e backend.",
      en: "Freelance project designing and developing a web platform for financial asset buy/sell recommendations and consultancy scheduling across frontend and backend.",
    },
    stack: ["Node.js", "PostgreSQL", "HTML5", "CSS3"],
  },
  {
    role: {
      pt: "Cofundador e Organizador",
      en: "Co-founder and Organizer",
    },
    company: "HackoonSpace",
    period: {
      pt: "2020/06 — 2022/07",
      en: "2020/06 — 2022/07",
    },
    url: "https://hackoonspace.com/",
    summary: {
      pt: "Cofundação do hackerspace na UFSCar Sorocaba, promovendo aulas, apresentações, artigos, debates e projetos sobre cultura hacker e segurança digital.",
      en: "Co-founded the hackerspace at UFSCar Sorocaba, enabling classes, talks, articles, debates, and projects on hacker culture and digital security.",
    },
    stack: [
      { pt: "Comunidade", en: "Community" },
      { pt: "Eventos", en: "Events" },
      { pt: "Segurança Digital", en: "Digital Security" },
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    title: {
      pt: "Pós-graduação Lato Sensu — Gestão de Negócios Inovadores",
      en: "Postgraduate Specialization (Lato Sensu) — Management of Innovative Businesses",
    },
    institution: {
      pt: "UNINTER Centro Universitário Internacional",
      en: "UNINTER Centro Universitário Internacional",
    },
    period: {
      pt: "2026/12 — 2027/07",
      en: "2026/12 — 2027/07",
    },
    current: true,
  },
  {
    title: {
      pt: "Pós-graduação Lato Sensu — Gestão e Organização de Eventos",
      en: "Postgraduate Specialization (Lato Sensu) — Event Management and Organization",
    },
    institution: {
      pt: "UNINTER Centro Universitário Internacional",
      en: "UNINTER Centro Universitário Internacional",
    },
    period: {
      pt: "2026/12 — 2027/07",
      en: "2026/12 — 2027/07",
    },
    current: true,
  },
  {
    title: {
      pt: "FullStack Labs Certified - Node.js",
      en: "FullStack Labs Certified - Node.js",
    },
    institution: {
      pt: "FullStack Labs",
      en: "FullStack Labs",
    },
    period: {
      pt: "2025/09 — 2026/09",
      en: "2025/09 — 2026/09",
    },
  },
  {
    title: {
      pt: "Bacharelado em Ciência da Computação",
      en: "Bachelor's Degree in Computer Science",
    },
    institution: {
      pt: "UFSCar — Universidade Federal de São Carlos (Sorocaba)",
      en: "Federal University of São Carlos (UFSCar Sorocaba)",
    },
    period: {
      pt: "2017/03 — 2022/12",
      en: "2017/03 — 2022/12",
    },
  },
  {
    title: {
      pt: "Computação em Nuvem em Google Cloud Platform",
      en: "Cloud Computing on Google Cloud Platform",
    },
    institution: {
      pt: "Minha Chance, FAT",
      en: "Minha Chance, FAT",
    },
    period: {
      pt: "2022/08",
      en: "2022/08",
    },
    url: "https://drive.google.com/file/d/1xcVb97lZybQBBDDZE-tqdwom0aSe86hp/view?usp=sharing",
  },
  {
    title: {
      pt: "3ª turma do DIO Campus Expert",
      en: "DIO Campus Expert — 3rd Cohort",
    },
    institution: {
      pt: "Digital Innovation One",
      en: "Digital Innovation One",
    },
    period: {
      pt: "2022/06",
      en: "2022/06",
    },
    url: "https://drive.google.com/file/d/10uMc2MSSZMva7kxKDebH5J9-MFWfI-5q/view",
  },
  {
    title: {
      pt: "2ª turma do DIO Campus Expert",
      en: "DIO Campus Expert — 2nd Cohort",
    },
    institution: {
      pt: "Digital Innovation One",
      en: "Digital Innovation One",
    },
    period: {
      pt: "2022/03",
      en: "2022/03",
    },
    url: "https://drive.google.com/file/d/1Lduup3xndq6OG_uF5DbOyUUvbXEmdM_2/view",
  },
  {
    title: {
      pt: "Computação em Nuvem e IA em Microsoft Azure",
      en: "Cloud Computing and AI on Microsoft Azure",
    },
    institution: {
      pt: "Minha Chance, FAT",
      en: "Minha Chance, FAT",
    },
    period: {
      pt: "2021/07",
      en: "2021/07",
    },
    url: "https://drive.google.com/file/d/1SgAokned8BrAk5sCrBRywbeCCvrXKCEe/view?usp=sharing",
  },
];
