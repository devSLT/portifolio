import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Play,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { projects, getProject } from "@/constants/projects";
import type { Project } from "@/types";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/shared/Reveal";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { easeOut } from "@/lib/motion";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project } => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    const p = loaderData?.project;
    const title = p ? `${p.name} — Estudo de caso` : "Projeto";
    const desc = p?.tagline ?? "Estudo de caso.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
        ...(p ? [{ property: "og:image", content: p.cover }] : []),
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                name: p.name,
                description: p.description,
                dateCreated: String(p.year),
                keywords: p.stack.join(", "),
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Banner */}
        <section className="relative isolate">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" /> Todos os projetos
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut }}
              className="mt-8"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
                <span>·</span>
                <span className="text-accent">{project.status}</span>
              </div>
              <h1 className="mt-4 text-[clamp(2.2rem,6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-foreground">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {project.tagline}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-foreground shadow-[0_10px_40px_-12px_var(--accent)]"
                  >
                    Ver demo <ExternalLink className="size-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm text-foreground"
                  >
                    <Github className="size-3.5" /> Código
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
            className="mx-auto mt-14 w-full max-w-6xl px-5 sm:px-8"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-elegant)]">
              <img
                src={project.cover}
                alt={`Capa do projeto ${project.name}`}
                width={1280}
                height={800}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </motion.div>
        </section>

        {/* Content */}
        <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 py-24 sm:px-8 md:grid-cols-[1fr_2fr] md:py-32">
          {/* Meta sidebar */}
          <aside className="md:sticky md:top-28 md:self-start">
            <Reveal>
              <MetaBlock label="Stack">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-border bg-surface/60 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </MetaBlock>
              <MetaBlock label="Categoria">
                <p className="text-sm text-foreground">{project.category}</p>
              </MetaBlock>
              <MetaBlock label="Status">
                <p className="text-sm text-foreground capitalize">{project.status}</p>
              </MetaBlock>
              <MetaBlock label="Visibilidade">
                <p className="text-sm text-foreground capitalize">{project.visibility}</p>
              </MetaBlock>
              <MetaBlock label="Ano">
                <p className="font-mono text-sm text-foreground">{project.year}</p>
              </MetaBlock>
            </Reveal>
          </aside>

          {/* Body */}
          <div className="space-y-20">
            <Block title="Visão geral">
              <p>{project.description}</p>
            </Block>

            <Block title="Problema">
              <p>{project.problem}</p>
            </Block>

            <Block title="Funcionalidades">
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface/40 p-4 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Arquitetura">
              <div className="rounded-2xl border border-border bg-surface/40 p-6 font-mono text-sm leading-relaxed text-muted-foreground">
                {project.architecture}
              </div>
            </Block>

            <Block title="Processo de desenvolvimento">
              <ol className="space-y-3">
                {project.process.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 rounded-xl border border-border bg-surface/40 p-4"
                  >
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block title="Aprendizados">
              <ul className="space-y-3">
                {project.learnings.map((l) => (
                  <li
                    key={l}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 inline-block size-1 shrink-0 rounded-full bg-accent" />
                    {l}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Galeria">
              <div className="grid gap-3 sm:grid-cols-2">
                {project.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightbox(img)}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
                    aria-label={`Abrir imagem ${i + 1} em tela cheia`}
                  >
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full border border-border bg-background/60 text-foreground backdrop-blur opacity-0 transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </Block>

            {/* <Block title="Vídeo">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-surface/40">
                <img
                  src={project.cover}
                  alt=""
                  className="absolute inset-0 size-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    aria-label="Reproduzir vídeo"
                    className="inline-flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_0_40px_-8px_var(--accent)] transition-transform hover:scale-105"
                  >
                    <Play className="size-6 translate-x-0.5" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Espaço reservado para demonstração em vídeo
                </div>
              </div>
            </Block> */}

            <Block title="Links">
              <div className="flex flex-wrap gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm text-foreground transition-colors hover:border-accent/50"
                  >
                    <ExternalLink className="size-3.5" /> Demo ao vivo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm text-foreground transition-colors hover:border-accent/50"
                  >
                    <Github className="size-3.5" /> Repositório
                  </a>
                )}
              </div>
            </Block>
          </div>
        </div>

        {/* Next projects */}
        <section className="border-t border-border bg-surface/30">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Continuar navegando
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {projects
                .filter((p) => p.slug !== project.slug)
                .slice(0, 2)
                .map((p) => (
                  <Link
                    key={p.slug}
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 p-6 transition-all hover:border-accent/40 hover:bg-surface-elevated"
                  >
                    <div>
                      <div className="text-lg font-semibold text-foreground">
                        {p.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {p.tagline}
                      </div>
                    </div>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <Dialog open={!!lightbox} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent className="max-w-5xl border-border bg-background p-0 overflow-hidden">
          {lightbox && (
            <img
              src={lightbox}
              alt=""
              className="w-full object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section>
        <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
          {title}
        </h2>
        <div className="mt-5 text-base leading-relaxed text-muted-foreground">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

function MetaBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 border-l border-border pl-4">
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function ProjectNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            404 · Projeto
          </div>
          <h1 className="mt-3 text-3xl font-semibold text-foreground">
            Projeto não encontrado
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Talvez ainda esteja em construção.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-10 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground"
          >
            Voltar ao portfólio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
