import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { experiences } from "@/constants/experience";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Experiência"
        title="Experiência Profissional"
        description="Confira minhas experiências profissionais."
      />
      <ol className="mt-10 sm:mt-12 relative border-l border-border pl-8 sm:pl-12">
        {experiences.map((exp, i) => (
          <Reveal as="li" key={exp.company + i} delay={i * 0.05} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[40px] sm:-left-[56px] top-0.5 flex h-4 w-4 items-center justify-center" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-background border border-border" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
              {exp.current && (
                <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping" />
              )}
            </span>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {exp.period}
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
              <span className="text-sm text-muted-foreground">· {exp.company}</span>
            </div>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
              {exp.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {exp.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-border bg-surface/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
