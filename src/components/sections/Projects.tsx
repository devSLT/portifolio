import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { projects } from "@/constants/projects";

export function Projects() {
  return (
    <Section id="projects">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Projetos"
          title="Trabalhos selecionados."
          description="Uma amostra de produtos que construí — do design system à infraestrutura. Cada card leva a um estudo de caso completo."
        />
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {projects.length} projetos · 2023 — 2025
          </div>
        </Reveal>
      </div>

      <div className="mt-10 sm:mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
