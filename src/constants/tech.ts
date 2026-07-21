import type { TechCategory } from "@/types";

export const techCategories: TechCategory[] = [
  {
    key: "frontend",
    label: "Frontend",
    items: [
      { name: "React", description: "Biblioteca principal para UI" },
      { name: "Next.js", description: "App Router, SSR, RSC" },
      { name: "TypeScript", description: "Tipagem forte end-to-end" },
      { name: "Tailwind CSS", description: "Utility-first styling" },
      { name: "Framer Motion", description: "Animações declarativas" },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", description: "Runtime JavaScript" },
      { name: "NestJS", description: "Framework opinado" },
      { name: "Fastify", description: "APIs de alta performance" },
      { name: "GraphQL", description: "APIs tipadas" },
      { name: "Python", description: "Scripts e data" },
    ],
  },
  {
    key: "database",
    label: "Banco de Dados",
    items: [      
        { name: "PostgreSQL", description: "Banco de dados relacional" },
        { name: "Redis", description: "Cache e filas" },
        { name: "MongoDB", description: "Banco de documentos" },
        { name: "MySQL", description: "Banco de dados relacional" },
    ],
  },
  {
    key: "mobile",
    label: "Mobile",
    items: [
      { name: "React Native", description: "Apps multiplataforma" },
      { name: "Expo", description: "Ecossistema RN" },
    ],
  },
  {
    key: "cloud",
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", description: "EC2, S3, Lambda" },
      { name: "Vercel", description: "Deploy edge" },
      { name: "Docker", description: "Containers" },
      { name: "GitHub Actions", description: "CI/CD" },
      { name: "Cloudflare", description: "Edge & CDN" },
    ],
  },
  {
    key: "tools",
    label: "Ferramentas",
    items: [
      { name: "Git", description: "Controle de versão" },
      { name: "Figma", description: "Design handoff" },
      { name: "Vitest", description: "Testes rápidos" },
    ],
  },
];
