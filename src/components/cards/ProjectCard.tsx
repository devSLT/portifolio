import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const statusLabels: Record<Project["status"], string> = {
  shipped: "Publicado",
  "in-progress": "Em progresso",
  concept: "Conceito",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-elevated hover:shadow-[var(--shadow-elegant)]">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="relative block aspect-[16/10] overflow-hidden bg-background"
        aria-label={`Ver detalhes de ${project.name}`}
      >
        <img
          src={project.cover}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <StatusPill status={project.status} label={statusLabels[project.status]} />
          <span className="rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground backdrop-blur">
            {project.category}
          </span>
        </div>
        <div className="absolute right-4 top-4 rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur">
          {project.year}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {project.name}
            </h3>
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-background hover:text-accent"
              aria-label={`Abrir ${project.name}`}
            >
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md border border-border bg-background/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {s}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="font-mono text-[10px] text-muted-foreground">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-1 pt-2">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background/50 px-3.5 text-xs text-foreground transition-colors hover:border-accent/50"
          >
            Detalhes
          </Link>
          {project.githubUrl && (
            <IconAction href={project.githubUrl} label="Repositório GitHub">
              <Github className="size-3.5" />
            </IconAction>
          )}
          {project.demoUrl && (
            <IconAction href={project.demoUrl} label="Demonstração ao vivo">
              <ExternalLink className="size-3.5" />
            </IconAction>
          )}
        </div>
      </div>
    </article>
  );
}

function StatusPill({
  status,
  label,
}: {
  status: Project["status"];
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground backdrop-blur">
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "shipped" && "bg-emerald-400 shadow-[0_0_8px_#4ade80]",
          status === "in-progress" && "bg-accent shadow-[0_0_8px_var(--accent)]",
          status === "concept" && "bg-muted-foreground",
        )}
      />
      {label}
    </span>
  );
}

function IconAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
    >
      {children}
    </a>
  );
}
