import { GraduationCap, BookOpen, Award } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { education } from "@/constants/education";
import type { Education } from "@/types";

const kindIcon: Record<Education["kind"], typeof GraduationCap> = {
  degree: GraduationCap,
  course: BookOpen,
  certification: Award,
};

const kindLabel: Record<Education["kind"], string> = {
  degree: "Graduação",
  course: "Curso",
  certification: "Certificação",
};

export function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Formação"
        title="Aprendizado contínuo."
        description="Universidade, cursos e certificações que sustentam meu trabalho."
      />
      <ol className="mt-10 sm:mt-12 relative border-l border-border pl-8 sm:pl-12">
        {education.map((ed, i) => {
          const Icon = kindIcon[ed.kind];
          return (
            <Reveal
              as="li"
              key={ed.title + i}
              delay={i * 0.04}
              className="relative pb-12 last:pb-0"
            >
              <span
                className="absolute -left-12 sm:-left-16 top-0.5 inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-accent"
                aria-hidden="true"
              >
                <Icon className="size-3.5" />
              </span>
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {ed.period} · {kindLabel[ed.kind]}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {ed.title}
              </h3>
              <div className="text-sm text-muted-foreground">{ed.institution}</div>
              {ed.description && (
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  {ed.description}
                </p>
              )}
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
