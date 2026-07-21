export type ProjectStatus = "Finalizado" | "Em Desenvolvimento" | "Conceito";
export type Visibility = "public" | "private";
export type ProjectCategory =
  | "Web App"
  | "Mobile"
  | "API"
  | "SaaS"
  | "Open Source"
  | "Tooling";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  architecture: string;
  process: string[];
  learnings: string[];
  stack: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  visibility?: Visibility;
  year: number;
  cover: string;
  gallery: string[];
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  featured?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  stack: string[];
  current?: boolean;
}

export interface Education {
  institution: string;
  title: string;
  period: string;
  kind: "degree" | "course" | "certification";
  description?: string;
}

export interface TechItem {
  name: string;
  description?: string;
}

export interface TechCategory {
  key: string;
  label: string;
  items: TechItem[];
}
