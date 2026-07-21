import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, Copy, Check, Github, Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { profile } from "@/constants/profile";

const schema = z.object({
  name: z.string().min(2, "Digite ao menos 2 caracteres."),
  email: z.string().email("Email inválido."),
  message: z.string().min(10, "Conte um pouco mais sobre a ideia."),
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Mensagem recebida", {
      description: `Obrigado, ${values.name.split(" ")[0]}. Retorno em breve.`,
    });
    reset();
  };

  return (
    <Section id="contact">
      <div className="grid gap-14 md:grid-cols-[1.2fr_1fr]">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos construir algo juntos."
          description="Estou aberto a projetos freelance, oportunidades full-time e conversas sobre produto. Responde em até 48h."
        />
        <Reveal className="flex flex-col gap-3">
          <ContactRow
            icon={<Mail className="size-4" />}
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}`}
            copyable
          />
          <ContactRow
            icon={<Github className="size-4" />}
            label="GitHub"
            value="@devSLT"
            href={profile.socials.github}
          />
          <ContactRow
            icon={<Linkedin className="size-4" />}
            label="LinkedIn"
            value="in/thiagooliveira-dev"
            href={profile.socials.linkedin}
          />
        </Reveal>
      </div>

      {/* <Reveal className="mt-14">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-3xl border border-border bg-surface/50 p-6 sm:p-10 backdrop-blur"
          noValidate
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Nome" error={errors.name?.message}>
              <Input
                id="name"
                autoComplete="name"
                placeholder="Como te chamam"
                {...register("name")}
              />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
                {...register("email")}
              />
            </Field>
          </div>
          <div className="mt-6">
            <Field label="Mensagem" error={errors.message?.message}>
              <Textarea
                id="message"
                rows={5}
                placeholder="Conte sobre sua ideia..."
                {...register("message")}
              />
            </Field>
          </div>
          <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-muted-foreground">
              Este formulário é apenas visual — nada é enviado para servidor.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground shadow-[0_0_0_1px_var(--accent),0_10px_40px_-12px_var(--accent)] transition-all hover:shadow-[0_0_0_1px_var(--accent),0_16px_50px_-10px_var(--accent)] disabled:opacity-70"
            >
              {isSubmitting ? "Enviando…" : "Enviar mensagem"}
              <ArrowRight className="size-4" />
            </button>
          </div>
        </form>
      </Reveal> */}
    </Section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  copyable,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success("Copiado para a área de transferência.");
    setTimeout(() => setCopied(false), 1500);
  };
  const inner = (
    <>
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background/40 text-accent">
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[11px] uppercase tracking-widest font-mono text-muted-foreground">
          {label}
        </span>
        <span className="block truncate text-sm text-foreground">{value}</span>
      </span>
    </>
  );

  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-border bg-surface/50 px-4 py-3 transition-colors hover:border-accent/40">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center gap-3"
        >
          {inner}
        </a>
      ) : (
        <div className="flex flex-1 items-center gap-3">{inner}</div>
      )}
      {copyable && (
        <button
          onClick={copy}
          aria-label={`Copiar ${label}`}
          className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      )}
    </div>
  );
}
