import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { TechBadge } from "@/components/cards/TechBadge";
import { techCategories } from "@/constants/tech";

export function TechStack() {
  return (
    <Section id="tech">
      <SectionHeading
        eyebrow="Tecnologias"
        title="Stack que uso no dia a dia."
        description="Um recorte honesto das ferramentas com que produzo com fluência hoje — organizadas por camada."
      />
      <div className="mt-10 sm:mt-12 grid gap-10 md:grid-cols-2">
        {techCategories.map((cat, i) => (
          <Reveal key={cat.key} delay={i * 0.04}>
            <div className="rounded-2xl border border-border bg-surface/40 p-6 backdrop-blur">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground">
                  {cat.label}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((it) => (
                  <TechBadge key={it.name} item={it} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
