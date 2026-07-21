import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/constants/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="text-sm text-muted-foreground">
          <span className="font-mono text-xs">© {year}</span>{" "}
          <span className="text-foreground">{profile.name}</span> · Feito com atenção
          aos detalhes.
        </div>
        <div className="flex items-center gap-1">
          <a
            href={profile.socials.github}
            aria-label="GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <Github className="size-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Olá Thiago")}`}
            aria-label="Email"
            className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
