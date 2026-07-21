import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import { profile } from "@/constants/profile";
import { easeOut } from "@/lib/motion";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-24"
    >
      {/* backgrounds */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.35]" />
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-[70vh]"
        style={{ background: "var(--gradient-radial)" }}
      />
      <div className="pointer-events-none absolute inset-0 noise" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-mono text-muted-foreground backdrop-blur"
          >
            <span className="relative inline-flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-accent" />
              <span className="absolute inset-0 rounded-full bg-accent opacity-60 animate-ping" />
            </span>
            Disponível para novos projetos
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.05 }}
            className="mt-6 text-[clamp(2.4rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-foreground"
          >
            {profile.name}
            <span className="block text-muted-foreground">
              <span className="text-gradient-amber">{profile.role}</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <a
              href="#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground shadow-[0_0_0_1px_var(--accent),0_10px_40px_-12px_var(--accent)] transition-all hover:shadow-[0_0_0_1px_var(--accent),0_16px_50px_-10px_var(--accent)]"
            >
              Entrar em contato
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.socials.resume}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface/60 px-5 text-sm text-foreground backdrop-blur transition-colors hover:border-accent/50"
            >
              <Download className="size-4" />
              Currículo
            </a>
            <div className="ml-1 flex items-center gap-1">
              <IconLink href={profile.socials.github} label="GitHub">
                <Github className="size-4" />
              </IconLink>
              <IconLink href={profile.socials.linkedin} label="LinkedIn">
                <Linkedin className="size-4" />
              </IconLink>
              <IconLink
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Olá Thiago")}`}
                label="Email"
              >
                <Mail className="size-4" />
              </IconLink>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8 max-w-lg"
          >
            <Stat value="5+" label="Anos de experiência" />
            <Stat value="30+" label="Projetos entregues" />
            <Stat value="12" label="Times atendidos" />
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: easeOut, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm md:mx-0 md:ml-auto"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-[var(--gradient-amber)] opacity-20 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow-elegant)]">
            <img
              src={avatar}
              alt={`Retrato de ${profile.name}`}
              width={768}
              height={960}
              className="size-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-0 noise opacity-60" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-border bg-background/60 px-4 py-2.5 backdrop-blur-xl">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                  Baseado em
                </div>
                <div className="text-sm text-foreground">{profile.location}</div>
              </div>
              <div className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_var(--color-emerald-400,#4ade80)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-mono text-2xl text-foreground">{value}</dt>
      <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </dd>
    </div>
  );
}

function IconLink({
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
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-surface hover:text-foreground"
    >
      {children}
    </a>
  );
}
