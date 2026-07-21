import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: Props) {
  return (
    <Reveal
      className={
        "max-w-2xl " + (align === "center" ? "mx-auto text-center" : "")
      }
    >
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono">
        <span className="inline-block size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
        {eyebrow}
      </div>
      <h2
        id={id}
        className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
