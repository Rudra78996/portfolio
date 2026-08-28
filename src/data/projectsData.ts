import type { ComponentType } from "react";
import { Network, Search } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiThreedotjs,
  SiPrisma,
  SiCloudflare,
  SiLangchain,
  SiNodedotjs,
  SiFramer,
  SiTailwindcss,
  SiBun,
  SiEslint,
  SiRadixui,
  SiChartdotjs,
  SiGithub,
  SiFastapi,
  SiRedis,
  SiCelery,
  SiTldraw,
  SiCss,
  SiPython,
  SiAnthropic,
  SiClaude,
  SiGooglegemini,
  SiMeta,
  SiNestjs,
  SiPostgresql,
  SiDocker,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next" | "ts" | "react" | "three" | "prisma" | "cloud" | "langchain" | "langgraph" | "rag"
  | "node" | "motion" | "tailwind" | "bun" | "eslint" | "radixui" | "charts" | "github" | "fastapi"
  | "redis" | "celery" | "tldraw" | "css3" | "python" | "anthropic" | "claude" | "gemini" | "llama"
  | "nestjs" | "postgresql" | "docker";

export type TechItem = TechKey | { label: string; tooltip?: string; };

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  video: string;
  description: string;
  tech: TechItem[];
  github: string;
  live: string;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, react: SiReact, three: SiThreedotjs, prisma: SiPrisma,
  cloud: SiCloudflare, langchain: SiLangchain, langgraph: Network, rag: Search, node: SiNodedotjs,
  motion: SiFramer, tailwind: SiTailwindcss, bun: SiBun, eslint: SiEslint, radixui: SiRadixui,
  charts: SiChartdotjs, github: SiGithub, fastapi: SiFastapi, redis: SiRedis, celery: SiCelery,
  tldraw: SiTldraw, css3: SiCss, python: SiPython, anthropic: SiAnthropic, claude: SiClaude,
  gemini: SiGooglegemini, llama: SiMeta, nestjs: SiNestjs, postgresql: SiPostgresql, docker: SiDocker,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", react: "React", three: "Three.js", prisma: "Prisma",
  cloud: "Cloudflare", langchain: "LangChain", langgraph: "LangGraph", rag: "RAG",
  node: "Node.js", motion: "Framer Motion", tailwind: "Tailwind CSS", bun: "Bun", eslint: "ESLint",
  radixui: "Radix UI", charts: "Charts", github: "GitHub API", fastapi: "FastAPI", redis: "Redis",
  celery: "Celery", tldraw: "tldraw", css3: "CSS3", python: "Python", anthropic: "Anthropic",
  claude: "Claude", gemini: "Gemini", llama: "LLaMA", nestjs: "NestJS", postgresql: "PostgreSQL",
  docker: "Docker",
};

export const projectsData: Project[] = [
  {
    slug: "kyte",
    title: "Kyte",
    imageTitle: "Kyte Platform",
    src: "/project-image/kyte.jpeg",
    video: "",
    description: "A frontend deployment platform that turns GitHub repos into production websites. Kyte handles project configuration, builds, deployments, custom domains, and operational visibility — all from one focused workspace, with zero-downtime releases and isolated build pipelines.",
    tech: ["next", "react", "ts", "nestjs", "postgresql", "prisma", "redis", "docker", { label: "BullMQ" }, { label: "Caddy" }],
    github: "https://github.com/Rudra78996/Kyte",
    live: "https://kyte.rudrx.cloud",
    hasPin: true,
  },
  {
    slug: "mcpx",
    title: "mcpX",
    imageTitle: "mcpX Demo",
    src: "/videos/image.png",
    video: "https://mcpx.rudrx.cloud/demo.mp4",
    description: "Control the web with AI-powered automation. mcpX bridges AI applications and your browser through the Model Context Protocol, enabling agents to inspect pages, execute actions, and complete real workflows with reliable Playwright-backed tooling.",
    tech: ["ts", "next", "react", "tailwind", { label: "Playwright" }],
    github: "https://github.com/Rudra78996/mcpX",
    live: "https://mcpx.rudrx.cloud",
    hasPin: true,
  },
  {
    slug: "manimai",
    title: "ManimAI",
    imageTitle: "ManimAI Interface",
    src: "/videos/image.png",
    video: "https://manim-ai-xi.vercel.app/assets/demo-1-CcWhytm0.mp4",
    description: "ManimAI is an AI-powered platform for generating math concept animations automatically. It turns prompts into structured Manim scenes, manages rendering jobs, and gives learners an interactive way to understand complex mathematical ideas visually.",
    tech: ["python", "node", "react", "redis", { label: "Docker" }, { label: "Manim" }],
    github: "https://github.com/Rudra78996/ManimAI",
    live: "https://manim-ai-xi.vercel.app/",
    hasPin: true,
  },
  {
    slug: "tempmail",
    title: "tempmail",
    imageTitle: "tempmail Screenshot",
    src: "/videos/740shots_so.png",
    video: "",
    description: "tempmails.today is a free, anonymous disposable email generator built to protect your real inbox from spam and ads. It supports instant inbox creation, live message updates, and a clean workflow for quick signups and testing.",
    tech: ["node", "react", { label: "SMTP" }, { label: "WebSocket" }],
    github: "https://github.com/Rudra78996/tempmail",
    live: "https://tempmail.rudrx.cloud",
    hasPin: true,
  },
  {
    slug: "chathub",
    title: "ChatHub",
    imageTitle: "ChatHub Screenshot",
    src: "/videos/chathub.png",
    video: "",
    description: "ChatHub is a real-time platform where strangers can connect through video and chat. It combines WebRTC calling, socket-based matchmaking, and a lightweight interface for quick conversations without heavy onboarding friction.",
    tech: ["react", "node", "tailwind", { label: "WebRTC" }, { label: "WebSocket" }, { label: "MongoDB" }],
    github: "https://github.com/Rudra78996/ChatHub",
    live: "https://chat-hub-one.vercel.app/",
    hasPin: true,
  },
];
