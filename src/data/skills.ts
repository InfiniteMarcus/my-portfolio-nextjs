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
    id: "backend",
    title: {
      pt: "Backend & APIs",
      en: "Backend & APIs",
    },
    items: [
      { name: "TypeScript", core: true },
      { name: "Node.js", core: true },
      { name: "REST APIs", core: true },
      { name: "Discord API", core: true },
      { name: "Discord.js" },
      { name: "Express.js" },
      { name: "Nest.js" },
      { name: "Fastify" },
      { name: "Socket.IO" },
      { name: "Prisma" },
      { name: "Clean Architecture" },
      { name: "Unit Testing" },
      { name: "Python" },
    ],
  },
  {
    id: "frontend",
    title: {
      pt: "Frontend",
      en: "Frontend",
    },
    items: [
      { name: "React.js", core: true },
      { name: "Next.js", core: true },
      { name: "JavaScript", core: true },
      { name: "Tailwind CSS" },
      { name: "Vite" },
      { name: "Electron" },
      { name: "React Native" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "cloud",
    title: {
      pt: "Cloud, Infra & Segurança",
      en: "Cloud, Infra & Security",
    },
    items: [
      { name: "AWS", core: true },
      { name: "Serverless", core: true },
      { name: "AWS Lambda", core: true },
      { name: "AWS SQS", core: true },
      { name: "AWS CloudWatch" },
      { name: "AWS RDS" },
      { name: "Vercel", core: true },
      { name: "Oracle Cloud" },
      { name: "Google Cloud" },
      { name: "Render" },
      { name: "AppSec" },
      { name: "Docker", core: true },
      { name: "Git", core: true },
      { name: "Turborepo" },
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
      pt: "Outros",
      en: "Other",
    },
    items: [
      { name: "Godot Engine", core: true },
      { name: "GDScript" },
      { name: "Arduino" },
      { name: "C/C++" },
      { name: "LaTeX" },
      { name: "Payload CMS", core: true },
    ],
  },
];
