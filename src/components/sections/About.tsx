import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { profile } from "@/constants/profile";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-16 md:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Sobre"
          title="Foco, ofício e cuidado com o detalhe."
        />
        <div className="space-y-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>
                {i === 0 ? (
                  <>
                    <span className="text-foreground">{p.split(".")[0]}.</span>
                    {p.slice(p.indexOf(".") + 1)}
                  </>
                ) : (
                  p
                )}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
