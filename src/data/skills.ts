import type { LocalizedString } from "./profile";

export interface SkillItem {
  name: string;
  core?: boolean;
}

export interface SkillCategory {
  id: string;
  title: LocalizedString;
  items: SkillItem[];
}

export function sortSkills(items: SkillItem[]): SkillItem[] {
  return [...items].sort((a, b) => {
    const coreDiff = Number(Boolean(b.core)) - Number(Boolean(a.core));
    if (coreDiff !== 0) return coreDiff;
    return a.name.localeCompare(b.name);
  });
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: {
      pt: "Linguagens",
      en: "Languages",
    },
    items: [
      { name: "TypeScript", core: true },
      { name: "JavaScript", core: true },
      { name: "Python" },
      { name: "C/C++" },
      { name: "GDScript" },
    ],
  },
  {
    id: "backend",
    title: {
      pt: "Backend & APIs",
      en: "Backend & APIs",
    },
    items: [
      { name: "Node.js", core: true },
      { name: "REST APIs", core: true },
      { name: "Payload CMS", core: true },
      { name: "Express.js" },
      { name: "Nest.js" },
      { name: "Fastify" },
      { name: "Socket.IO" },
      { name: "Prisma" },
    ],
  },
  {
    id: "frontend",
    title: {
      pt: "Frontend & Mobile/Desktop",
      en: "Frontend & Mobile/Desktop",
    },
    items: [
      { name: "React.js", core: true },
      { name: "Next.js", core: true },
      { name: "Tailwind CSS" },
      { name: "Vite" },
      { name: "Electron" },
      { name: "React Native" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "aws",
    title: {
      pt: "AWS & Serverless",
      en: "AWS & Serverless",
    },
    items: [
      { name: "AWS", core: true },
      { name: "Serverless", core: true },
      { name: "AWS Lambda", core: true },
      { name: "AWS SQS", core: true },
      { name: "AWS CloudWatch" },
      { name: "AWS RDS" },
    ],
  },
  {
    id: "cloud",
    title: {
      pt: "Cloud, Infra & Tooling",
      en: "Cloud, Infra & Tooling",
    },
    items: [
      { name: "Docker", core: true },
      { name: "Git", core: true },
      { name: "Vercel", core: true },
      { name: "Oracle Cloud" },
      { name: "Google Cloud" },
      { name: "Render" },
      { name: "Turborepo" },
    ],
  },
  {
    id: "architecture",
    title: {
      pt: "Arquitetura, Testes & Segurança",
      en: "Architecture, Testing & Security",
    },
    items: [
      { name: "Clean Architecture" },
      { name: "Unit Testing" },
      { name: "Vitest" },
      { name: "Jest" },
      { name: "AppSec" },
    ],
  },
  {
    id: "databases",
    title: {
      pt: "Bancos de Dados",
      en: "Databases",
    },
    items: [
      { name: "PostgreSQL", core: true },
      { name: "DynamoDB", core: true },
      { name: "SQL", core: true },
      { name: "NoSQL", core: true },
      { name: "Neon" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "SQLite" },
    ],
  },
  {
    id: "ai",
    title: {
      pt: "IA",
      en: "AI",
    },
    items: [
      { name: "Claude Code", core: true },
      { name: "Antigravity", core: true },
      { name: "Claude Cowork", core: true },
      { name: "Gemini", core: true },
      { name: "Codex" },
      { name: "Cursor" },
    ],
  },
  {
    id: "other",
    title: {
      pt: "Bots, Games & Hardware",
      en: "Bots, Games & Hardware",
    },
    items: [
      { name: "Discord API", core: true },
      { name: "Godot Engine", core: true },
      { name: "Discord.js" },
      { name: "Arduino" },
      { name: "LaTeX" },
    ],
  },
];
